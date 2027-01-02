import { handleError } from "@/lib/api-response";
import { pool } from "@/lib/db";
import { createSession, setSessionCookie } from "@/lib/session";
import bcrypt from "bcryptjs";
import z from "zod";

const MAX_SLUG_ATTEMPTS = 5;

const signupSchema = z.object({
  name: z
    .string("Name is required")
    .trim()
    .min(1, "Name is required")
    .max(100, "Name is too long"),
  phone: z
    .string("Phone number is required")
    .trim()
    .regex(/^[6-9]\d{9}$/, "Invalid phone number"),
  email: z
    .string("Email is required")
    .trim()
    .toLowerCase()
    .max(254, "Email is too long")
    .pipe(z.email("Invalid email")),
  password: z
    .string("Password is required")
    .min(8, "Password must be at least 8 characters")
    // bcrypt ignores everything after 72 bytes
    .refine((value) => Buffer.byteLength(value) <= 72, "Password is too long"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = signupSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          error: "Invalid input",
          fields: z.flattenError(result.error).fieldErrors,
        },
        { status: 400 },
      );
    }

    const { name, phone, email, password } = result.data;
    const passwordHash = await bcrypt.hash(password, 10);

    const baseSlug =
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "shop";

    const slugQuery = "SELECT slug FROM shops WHERE slug = $1";
    let slug = baseSlug;
    let counter = 2;

    for (let attempt = 1; attempt <= MAX_SLUG_ATTEMPTS; attempt++) {
      let existingSlug = await pool.query(slugQuery, [slug]);

      while (existingSlug.rows.length > 0) {
        slug = `${baseSlug}-${counter}`;
        counter++;
        existingSlug = await pool.query(slugQuery, [slug]);
      }

      // Another sign-up can take the slug after the check above.
      // Then no row is inserted and we try again with the next slug.
      const inserted = await pool.query(
        `INSERT INTO shops (name, phone, email, password_hash, slug)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (slug) DO NOTHING
         RETURNING id, slug`,
        [name, phone, email, passwordHash, slug],
      );

      if (inserted.rows.length > 0) {
        const token = await createSession(
          inserted.rows[0].id,
          req.headers.get("user-agent"),
        );
        await setSessionCookie(token);

        return Response.json({ name, slug }, { status: 201 });
      }
    }

    throw new Error(`No free slug found for "${baseSlug}"`);
  } catch (error) {
    return handleError(error);
  }
}
