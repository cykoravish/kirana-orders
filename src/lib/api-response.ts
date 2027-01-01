import { DatabaseError } from "pg";

export function handleError(error: unknown) {
  if (error instanceof SyntaxError) {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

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
  return Response.json({ error: "Something went wrong" }, { status: 500 });
}
