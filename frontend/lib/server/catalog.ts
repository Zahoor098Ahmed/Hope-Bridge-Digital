import { BUNDLE_PRICE, products as seed, retiredProducts, withBundleSavings, type Product, type ProductDetail, type ProductType } from "@/lib/products";
import { ApiError, getDb } from "./db";
import { makeLinkToken } from "./auth";
import { str } from "./http";

export type CatalogProduct = Product & { active: boolean; downloadUrl?: string; deleted?: boolean };
export const builtInProducts = [...seed, ...retiredProducts];
const retiredIds = new Set(retiredProducts.map((p) => p.id));
type Doc = Partial<Product> & { id: string; active?: boolean; downloadUrl?: string; deleted?: boolean };

const TYPES: ProductType[] = ["eBook", "Printable", "Token Economy", "Bundle"];
const STORES = ["etsy", "gumroad", "payhip", "tpt"] as const;

async function docs(col: string): Promise<Doc[]> {
  const rows = await (await getDb()).collection(col).find({}, { projection: { _id: 0 } }).toArray();
  return rows as unknown as Doc[];
}

/**
 * The shop catalogue = built-in products (with any admin edits) + products added in the admin panel.
 * If the database is unavailable, the built-in products are returned unchanged.
 */
export async function getCatalog(): Promise<CatalogProduct[]> {
  let overrides: Doc[] = [];
  let custom: Doc[] = [];
  try {
    [overrides, custom] = await Promise.all([docs("product_overrides"), docs("products")]);
  } catch {}
  const base = builtInProducts.map((p) => {
    const o = overrides.find((x) => x.id === p.id);
    return o ? ({ ...p, ...stripUndefined(o) } as CatalogProduct) : ({ ...p, active: true } as CatalogProduct);
  });
  const extra = custom.map((c) => ({ ...(c as Product), custom: true, active: c.active !== false }) as CatalogProduct);
  const catalog = [...base, ...extra].map((p) => ({ ...p, price: p.type === "Bundle" ? BUNDLE_PRICE : p.price, active: !retiredIds.has(p.id) && !p.deleted && p.active !== false }));
  return withBundleSavings(catalog, (p) => p.active);
}

const stripUndefined = (o: Doc) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

/** Only the fields visitors may see (no download links). */
export function publicProduct(p: CatalogProduct): Product {
  const { downloadUrl, active, file, deleted, ...rest } = p; // eslint-disable-line @typescript-eslint/no-unused-vars
  return rest;
}

const list = (v: unknown, max: number, len = 160) =>
  Array.isArray(v) ? v.map((x) => str(x, len)).filter(Boolean).slice(0, max) : undefined;

const url = (v: unknown, label: string) => {
  const u = str(v, 500);
  if (u && !/^https?:\/\//.test(u)) throw new ApiError(400, `${label} must start with http:// or https://`);
  return u;
};

/** Validate admin input. `partial` = only touch fields that were sent (edits). */
export function cleanProduct(b: Record<string, unknown>, partial: boolean) {
  const out: Record<string, unknown> = {};
  const has = (k: string) => b[k] !== undefined;
  const need = (k: string) => { if (!partial && !has(k)) throw new ApiError(400, `Missing ${k}.`); return has(k); };

  if (need("title")) { const t = str(b.title, 120); if (!t) throw new ApiError(400, "Title is required."); out.title = t; }
  if (need("price")) {
    const n = Number(b.price);
    if (!Number.isFinite(n) || n < 0 || n > 10000) throw new ApiError(400, "Enter a valid price.");
    out.price = Math.round(n * 100) / 100;
  }
  if (has("type")) { if (!TYPES.includes(b.type as ProductType)) throw new ApiError(400, "Invalid type."); out.type = b.type; }
  else if (!partial) out.type = "Printable";
  if (has("blurb")) out.blurb = str(b.blurb, 300);
  else if (!partial) out.blurb = "";
  if (has("emoji")) out.emoji = str(b.emoji, 8) || "📘"; else if (!partial) out.emoji = "📘";
  if (has("bg")) { const c = str(b.bg, 9); if (c && !/^#[0-9a-fA-F]{3,8}$/.test(c)) throw new ApiError(400, "Colour must look like #fdeeb4."); out.bg = c || "#fdeeb4"; } else if (!partial) out.bg = "#fdeeb4";
  if (has("pages")) out.pages = str(b.pages, 40); else if (!partial) out.pages = "";
  if (has("format")) out.format = str(b.format, 60); else if (!partial) out.format = "PDF";
  if (has("badge")) out.badge = str(b.badge, 24);
  if (has("image")) {
    const img = str(b.image, 500);
    // a link, a file uploaded through the admin panel, or a picture that ships with the website
    if (img && !/^\/(api\/media\/[0-9a-f]{24}|shop\/[a-z0-9-]+\/[a-z0-9-]+\.(jpg|png|webp)(\?v=\d+)?)$/.test(img)) url(img, "The image link");
    out.image = img;
  }
  if (has("images")) {
    const arr = Array.isArray(b.images) ? b.images : [];
    out.images = arr.slice(0, 6).map((u) => str(u, 500)).filter(Boolean).map((u) => {
      if (!/^\/(api\/media\/[0-9a-f]{24}|shop\/[a-z0-9-]+\/[a-z0-9-]+\.(jpg|png|webp))$/.test(u)) url(u, "A gallery image link");
      return u;
    });
  }
  if (has("words")) out.words = list(b.words, 20, 30) ?? [];
  if (has("facts")) out.facts = (Array.isArray(b.facts) ? b.facts : []).slice(0, 4).map((f) => ({ v: str((f as Record<string, unknown>)?.v, 12), l: str((f as Record<string, unknown>)?.l, 24) })).filter((f) => f.v && f.l);
  if (has("featured")) out.featured = !!b.featured;
  if (has("active")) out.active = !!b.active;
  if (has("deleted")) out.deleted = !!b.deleted;
  if (has("downloadUrl")) out.downloadUrl = url(b.downloadUrl, "The download link");
  if (has("file")) {
    const f = b.file as Record<string, unknown> | null;
    if (f === null) out.file = null;
    else if (f && typeof f === "object" && /^[0-9a-f]{24}$/.test(String(f.id))) out.file = { id: String(f.id), name: str(f.name, 120) || "download", size: Number(f.size) || 0, kind: f.kind === "zip" ? "zip" : "pdf", pages: Number.isFinite(Number(f.pages)) && Number(f.pages) > 0 ? Math.min(5000, Math.floor(Number(f.pages))) : null, uploadedAt: typeof f.uploadedAt === "string" ? f.uploadedAt.slice(0, 30) : null };
    else throw new ApiError(400, "Invalid file.");
  }
  if (has("sold") && b.sold && typeof b.sold === "object") {
    const sold: Record<string, string> = {};
    for (const k of STORES) { const u = url((b.sold as Record<string, unknown>)[k], `${k} link`); if (u) sold[k] = u; }
    out.sold = sold;
  } else if (!partial) out.sold = {};
  if (has("details") && b.details && typeof b.details === "object") {
    const d = b.details as Record<string, unknown>;
    const details: ProductDetail = {
      description: str(d.description, 1500),
      includes: list(d.includes, 12) ?? [],
      forWho: list(d.forWho, 8) ?? [],
      previews: (list(d.previews, 4, 24) ?? []).concat(["Cover", "Page 1", "Page 2", "Page 3"]).slice(0, 4),
      faq: Array.isArray(d.faq) ? d.faq.slice(0, 8).map((f) => ({ q: str((f as Record<string, unknown>)?.q, 200), a: str((f as Record<string, unknown>)?.a, 800) })).filter((f) => f.q && f.a) : [],
    };
    out.details = details;
  }
  return out;
}

export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50) || "product";

/** Where a buyer downloads a product: our signed link for an uploaded file, else the external link. */
export function downloadLink(p: CatalogProduct, orderRef: string, origin: string): string | null {
  if (p.file) return `${origin}/api/download?t=${makeLinkToken({ r: orderRef, p: p.id })}`;
  return p.downloadUrl || null;
}
