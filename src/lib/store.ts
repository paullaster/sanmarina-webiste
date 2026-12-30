/** The online store (shop.smsolar.co.ke) that feeds /shop and handles checkout. */
export const STORE_URL = (
  process.env.NEXT_PUBLIC_QSELL_API_URL || "https://shop.smsolar.co.ke"
).replace(/\/$/, "");

export type StoreProduct = {
  id: string;
  name: string;
  description: string;
  category: string;
  brand?: string;
  price?: number;
  compareAtPrice?: number;
  imageUrl: string;
  additionalImages?: string[];
  specifications?: { key: string; value: string }[];
  stockQuantity: number;
  baseUnitName: string;
  slug: string;
};

export function formatPrice(price: number | undefined): string {
  if (price === undefined || !Number.isFinite(price)) return "Price on request";
  return `KES ${price.toLocaleString("en-KE", { maximumFractionDigits: 2 })}`;
}

export function checkoutUrl(items: { id: string; quantity: number }[]) {
  const handoff = items.map(({ id, quantity }) => ({ id, quantity }));
  return `${STORE_URL}/checkout?handoff=${encodeURIComponent(JSON.stringify(handoff))}`;
}

/** Every product in one list, so filters and category counts are exact. */
export async function fetchProducts(
  sort: "name" | "newest",
  signal: AbortSignal,
): Promise<StoreProduct[]> {
  const all: StoreProduct[] = [];
  let cursor: string | null = null;
  do {
    const url = new URL(`${STORE_URL}/api/store/products`);
    url.searchParams.set("sort", sort);
    if (cursor) url.searchParams.set("cursor", cursor);
    const response = await fetch(url, {
      signal,
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error("catalogue-unavailable");
    const payload = (await response.json()) as {
      products?: StoreProduct[];
      pagination?: { nextCursor: string | null };
    };
    if (!Array.isArray(payload.products)) throw new Error("catalogue-invalid");
    all.push(...payload.products);
    cursor = payload.pagination?.nextCursor ?? null;
  } while (cursor);
  return all;
}
