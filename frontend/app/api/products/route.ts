import { getCatalog, publicProduct } from "@/lib/server/catalog";
import { handler, ok } from "@/lib/server/http";

export const dynamic = "force-dynamic";
/** The live public catalogue (built-in + admin-added products, without download links). */
export const GET = handler(async () => {
  const cat = await getCatalog();
  return ok({ products: cat.filter((p) => p.active).map(publicProduct) });
});
