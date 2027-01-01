import { pool } from "@/lib/db";
import bcrypt from "bcryptjs";
import { DatabaseError } from "pg";

export async function POST(req: Request) {
  try {
    const { name, phone, email, password } = await req.json();
    if (!name || !phone || !email || !password) {
      return Response.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }
    const passwordHash = await bcrypt.hash(password, 10);

    const baseSlug =
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "shop";

    const slugQuery = "SELECT slug FROM shops WHERE slug = $1";
    let slug = baseSlug;
    let counter = 2;
    let existingSlug = await pool.query(slugQuery, [slug]);

    while (existingSlug.rows.length > 0) {
      slug = `${baseSlug}-${counter}`;
      counter++;
      existingSlug = await pool.query(slugQuery, [slug]);
    }

    await pool.query(
      "INSERT INTO shops (name, phone, email, password_hash, slug) VALUES ($1, $2, $3, $4, $5)",
      [name, phone, email, passwordHash, slug],
    );

    return Response.json({ name, slug }, { status: 201 });
  } catch (error) {
    if (
      error instanceof DatabaseError &&
      error.constraint === "shops_email_key"
    ) {
      return Response.json(
        { error: "Email already registered" },
        { status: 409 },
      );
    }
    console.error(error);
    return Response.json({ error: "something went wrong" }, { status: 500 });
  }
}
