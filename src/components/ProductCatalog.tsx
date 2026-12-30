"use client";

import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { ProductCard } from "@/components/ProductCard";
import { fetchProducts, STORE_URL, type StoreProduct } from "@/lib/store";

const PAGE_SIZE = 24;

const sorts = [
  { id: "name", label: "Name: A to Z" },
  { id: "price_asc", label: "Price: low to high" },
  { id: "price_desc", label: "Price: high to low" },
  { id: "newest", label: "Newest first" },
] as const;

const field =
  "border-border bg-white text-ink min-h-11 w-full rounded-lg border px-3 text-sm";

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/* Filters live in the URL, so a filtered view can be shared or bookmarked. */
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

function setParams(changes: Record<string, string>) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(changes)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  window.history.replaceState({}, "", url);
  window.dispatchEvent(new Event("popstate"));
}

type Category = { slug: string; name: string; count: number };

function Filters({
  categories,
  active,
  min,
  max,
  bounds,
}: {
  categories: Category[];
  active: string;
  min: string;
  max: string;
  bounds: [number, number] | null;
}) {
  function applyPrice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setParams({
      min: String(data.get("min") ?? ""),
      max: String(data.get("max") ?? ""),
    });
  }

  return (
    <div className="space-y-6">
      <nav aria-label="Categories">
        <h2 className="text-muted mb-2 px-1 text-xs font-bold tracking-wider uppercase">
          Categories
        </h2>
        <ul className="space-y-0.5">
          {[{ slug: "", name: "All products", count: 0 }, ...categories].map(
            (category) => (
              <li key={category.slug}>
                <button
                  type="button"
                  aria-current={active === category.slug ? "page" : undefined}
                  className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 text-left text-sm ${
                    active === category.slug
                      ? "bg-accent font-semibold text-white"
                      : "text-ink hover:bg-bg-muted"
                  }`}
                  onClick={() => setParams({ category: category.slug })}
                >
                  <span className="truncate">{category.name}</span>
                  {category.count ? (
                    <span className="text-xs opacity-70">{category.count}</span>
                  ) : null}
                </button>
              </li>
            ),
          )}
        </ul>
      </nav>

      <form key={`${min}-${max}`} onSubmit={applyPrice}>
        <h2 className="text-muted mb-2 px-1 text-xs font-bold tracking-wider uppercase">
          Price
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              ["min", "Lowest price", min, bounds?.[0]],
              ["max", "Highest price", max, bounds?.[1]],
            ] as const
          ).map(([name, label, value, hint]) => (
            <label key={name} className="text-muted text-xs font-semibold">
              {label}
              <input
                name={name}
                type="number"
                inputMode="numeric"
                min={0}
                defaultValue={value}
                placeholder={hint?.toString()}
                className={`${field} mt-1 font-normal`}
              />
            </label>
          ))}
        </div>
        <button
          type="submit"
          className="border-border-strong bg-bg text-ink hover:bg-bg-muted mt-2 min-h-11 w-full rounded-lg border text-sm font-semibold"
        >
          Apply (KES)
        </button>
      </form>
    </div>
  );
}

export function ProductCatalog() {
  const [products, setProducts] = useState<StoreProduct[] | null>(null);
  const [newest, setNewest] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const [page, setPage] = useState({ key: "", size: PAGE_SIZE });
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const params = new URLSearchParams(search);
  const category = params.get("category") ?? "";
  const query = params.get("q") ?? "";
  const min = params.get("min") ?? "";
  const max = params.get("max") ?? "";
  const inStock = params.get("stock") === "1";
  const sort = params.get("sort") ?? "name";

  useEffect(() => {
    const controller = new AbortController();
    fetchProducts("name", controller.signal)
      .then(setProducts)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  // "Newest" order is only known to the store, so ask it when needed.
  useEffect(() => {
    if (sort !== "newest") return;
    const controller = new AbortController();
    fetchProducts("newest", controller.signal)
      .then((list) => setNewest(list.map((product) => product.id)))
      .catch(() => {});
    return () => controller.abort();
  }, [sort]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const product of products ?? []) {
      if (!product.category) continue;
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
    }
    return [...counts]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, count]) => ({ slug: slugify(name), name, count }));
  }, [products]);

  const bounds = useMemo((): [number, number] | null => {
    const prices = (products ?? []).flatMap((p) => p.price ?? []);
    return prices.length ? [Math.min(...prices), Math.max(...prices)] : null;
  }, [products]);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const list = (products ?? []).filter((p) => {
      const text = `${p.name} ${p.category} ${p.brand ?? ""}`.toLowerCase();
      return (
        (!category || slugify(p.category) === category) &&
        words.every((word) => text.includes(word)) &&
        (!inStock || p.stockQuantity > 0) &&
        (!min || (p.price !== undefined && p.price >= Number(min))) &&
        (!max || (p.price !== undefined && p.price <= Number(max)))
      );
    });
    if (sort === "price_asc")
      list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sort === "price_desc")
      list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (sort === "newest")
      list.sort((a, b) => newest.indexOf(a.id) - newest.indexOf(b.id));
    return list;
  }, [products, newest, category, query, inStock, min, max, sort]);

  // A changed filter starts again from the first page.
  const size = page.key === search ? page.size : PAGE_SIZE;
  const shown = results.slice(0, size);
  const heading =
    categories.find((item) => item.slug === category)?.name ?? "All products";
  const chips: { label: string; clear: Record<string, string> }[] = [];
  if (category) chips.push({ label: heading, clear: { category: "" } });
  if (query) chips.push({ label: `“${query}”`, clear: { q: "" } });
  if (min) chips.push({ label: `From KES ${min}`, clear: { min: "" } });
  if (max) chips.push({ label: `Up to KES ${max}`, clear: { max: "" } });

  const filters = (
    <Filters
      categories={categories}
      active={category}
      min={min}
      max={max}
      bounds={bounds}
    />
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <label className="sr-only" htmlFor="shop-category">
          Category
        </label>
        <select
          id="shop-category"
          className={`${field} !w-36 shrink-0 font-semibold sm:!w-52`}
          value={category}
          onChange={(event) => setParams({ category: event.target.value })}
        >
          <option value="">Categories</option>
          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name} ({item.count})
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor="shop-search">
          Search products
        </label>
        <input
          id="shop-search"
          type="search"
          className={field}
          placeholder="Search products"
          value={query}
          onChange={(event) => setParams({ q: event.target.value })}
        />
      </div>

      <div className="space-y-4 min-[1000px]:flex min-[1000px]:items-start min-[1000px]:gap-6 min-[1000px]:space-y-0">
        <details className="border-border rounded-xl border bg-white min-[1000px]:hidden">
          <summary className="text-ink flex min-h-11 cursor-pointer items-center px-4 text-sm font-semibold">
            Filters
          </summary>
          <div className="border-border border-t p-3">{filters}</div>
        </details>
        <aside className="border-border sticky top-28 hidden w-56 shrink-0 rounded-xl border bg-white p-3 min-[1000px]:block lg:w-60">
          {filters}
        </aside>

        <div className="min-w-0 flex-1 space-y-4">
          <h1
            id="shop-title"
            className="font-display text-ink text-2xl font-bold"
          >
            {heading}
          </h1>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p role="status" className="text-muted text-sm">
              {products
                ? `${results.length} ${results.length === 1 ? "product" : "products"}`
                : ""}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="text-ink flex min-h-11 items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="accent-accent h-5 w-5"
                  checked={inStock}
                  onChange={(event) =>
                    setParams({ stock: event.target.checked ? "1" : "" })
                  }
                />
                In stock only
              </label>
              <label className="sr-only" htmlFor="shop-sort">
                Sort by
              </label>
              <select
                id="shop-sort"
                className={`${field} sm:w-56`}
                value={sort}
                onChange={(event) => setParams({ sort: event.target.value })}
              >
                {sorts.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {chips.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              {chips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  className="border-border text-ink min-h-9 rounded-full border bg-white px-3 text-sm"
                  aria-label={`Remove filter ${chip.label}`}
                  onClick={() => setParams(chip.clear)}
                >
                  {chip.label} <span aria-hidden="true">×</span>
                </button>
              ))}
              <button
                type="button"
                className="text-accent min-h-9 px-2 text-sm font-semibold underline underline-offset-4"
                onClick={() =>
                  setParams({ category: "", q: "", min: "", max: "" })
                }
              >
                Clear all
              </button>
            </div>
          ) : null}

          {failed ? (
            <p
              role="alert"
              className="border-border rounded-xl border bg-white p-6"
            >
              We couldn&apos;t load the products.{" "}
              <a
                className="text-accent font-semibold underline underline-offset-4"
                href={STORE_URL}
              >
                Open the online store
              </a>
            </p>
          ) : !products ? (
            <p
              role="status"
              className="border-border rounded-xl border bg-white p-6"
            >
              Loading products…
            </p>
          ) : results.length === 0 ? (
            <p className="border-border rounded-xl border bg-white p-6">
              No products match these filters.
            </p>
          ) : (
            <>
              <ul
                aria-label="Products"
                className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4"
              >
                {shown.map((product) => (
                  <li key={product.id}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
              <div className="pt-4 text-center">
                <p className="text-muted text-sm">
                  Showing {shown.length} of {results.length}
                </p>
                {shown.length < results.length ? (
                  <button
                    type="button"
                    className="border-border-strong text-ink hover:bg-bg-muted mt-2 min-h-11 rounded-lg border bg-white px-5 text-sm font-semibold"
                    onClick={() =>
                      setPage({ key: search, size: size + PAGE_SIZE })
                    }
                  >
                    Show more products
                  </button>
                ) : null}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
