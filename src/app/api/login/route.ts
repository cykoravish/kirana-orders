import { handleError } from "@/lib/api-response";
import { pool } from "@/lib/db";
import { createSession, setSessionCookie } from "@/lib/session";
import bcrypt from "bcryptjs";
import z from "zod";

const loginSchema = z.object({
  email: z
    .string("Email is required")
    .trim()
    .toLowerCase()
    .pipe(z.email("Invalid email")),
  password: z.string("Password is required").min(1, "Password is required"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = loginSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          error: "Invalid input",
          fields: z.flattenError(result.error).fieldErrors,
        },
        { status: 400 },
      );
    }

    const { email, password } = result.data;

    const found = await pool.query(
      "SELECT id, name, slug, password_hash FROM shops WHERE email = $1",
      [email],
    );
    const shop = found.rows[0];

    // Same reply for both cases, so it does not tell which one was wrong
    if (!shop || !(await bcrypt.compare(password, shop.password_hash))) {
      return Response.json(
        { error: "Wrong email or password" },
        { status: 401 },
      );
    }

    const token = await createSession(shop.id, req.headers.get("user-agent"));
    await setSessionCookie(token);

    return Response.json({ name: shop.name, slug: shop.slug });
  } catch (error) {
    return handleError(error);
  }
}
