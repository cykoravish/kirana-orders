import { handleError } from "@/lib/api-response";
import { getCurrentShop } from "@/lib/session";

export async function GET() {
  try {
    const shop = await getCurrentShop();

    if (!shop) {
      return Response.json({ error: "Please log in" }, { status: 401 });
    }

    return Response.json({ name: shop.name, slug: shop.slug });
  } catch (error) {
    return handleError(error);
  }
}
