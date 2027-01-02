import { handleError } from "@/lib/api-response";
import { deleteSession } from "@/lib/session";

export async function POST() {
  try {
    await deleteSession();

    return new Response(null, { status: 204 });
  } catch (error) {
    return handleError(error);
  }
}
