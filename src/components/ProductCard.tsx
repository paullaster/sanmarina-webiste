"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { checkoutUrl, formatPrice, type StoreProduct } from "@/lib/store";

const action =
  "flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-semibold transition-colors";
const outline = `${action} border-border-strong bg-bg text-ink hover:bg-bg-muted border`;
const solid = `${action} bg-accent hover:bg-accent-deep text-white`;
const off = `${action} bg-bg-muted text-muted cursor-not-allowed opacity-60`;

/** Cloudinary can resize on the fly; other hosts are used as they are. */
function sized(url: string) {
  return url.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_600/");
}

function plainText(markdown: string) {
  return markdown.replace(/[#*_`>]+/g, " ").replace(/\s+/g, " ");
}

function Icon({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

export function ProductCard({ product }: { product: StoreProduct }) {
  const { items, addToCart } = useCart();
  const inCart = items.find((item) => item.id === product.id)?.quantity;
  const available = product.stockQuantity > 0;
  const href = `/shop/product?slug=${encodeURIComponent(product.slug)}`;
  const saving =
    product.price !== undefined && product.compareAtPrice !== undefined
      ? product.compareAtPrice - product.price
      : 0;

  return (
    <article className="group border-border hover:border-border-strong relative flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition-shadow hover:shadow-lg">
      <div className="border-border relative aspect-square overflow-hidden border-b bg-white">
        {product.imageUrl ? (
          // Product pictures come from the store at run time.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt=""
            className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
            loading="lazy"
            referrerPolicy="no-referrer"
            src={sized(product.imageUrl)}
          />
        ) : (
          <span className="bg-bg-muted text-muted absolute inset-0 flex items-center justify-center text-sm">
            No photo yet
          </span>
        )}
        <span className="border-border text-ink absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md border bg-white/90 px-2.5 py-1 text-xs font-medium">
          {available ? (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
            />
          ) : null}
          {available ? "In stock" : "Sold out"}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex-1 space-y-1">
          <p className="text-muted text-xs">{product.category}</p>
          <h2 className="text-ink line-clamp-2 text-sm leading-snug font-bold">
            <Link href={href} className="after:absolute after:inset-0">
              {product.name}
            </Link>
          </h2>
          <p className="text-muted line-clamp-2 text-sm leading-relaxed">
            {plainText(product.description)}
          </p>
        </div>

        <div className="border-border space-y-3 border-t pt-3">
          <p className="flex flex-wrap items-baseline gap-x-2 font-mono">
            <span className="text-ink font-bold">
              {formatPrice(product.price)}
              {product.baseUnitName === "Metre" ? (
                <span className="text-muted font-normal"> / M</span>
              ) : null}
            </span>
            {saving > 0 ? (
              <>
                <s className="text-muted text-sm">
                  <span className="sr-only">Was </span>
                  {formatPrice(product.compareAtPrice)}
                </s>
                <span className="text-accent w-full font-sans text-xs font-semibold">
                  Save {formatPrice(saving)}
                </span>
              </>
            ) : null}
          </p>

          <div className="relative z-10 grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={!available}
              className={available ? outline : off}
              aria-label={`Add ${product.name} to cart`}
              onClick={() =>
                addToCart({
                  id: product.id,
                  name: product.name,
                  slug: product.slug,
                  ...(product.price === undefined
                    ? {}
                    : { price: product.price }),
                  imageUrl: product.imageUrl,
                  baseUnitName: product.baseUnitName,
                })
              }
            >
              <Icon d="M3 3h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 7H6M10 20h.01M18 20h.01" />
              {inCart ? `Add (${inCart})` : "Add"}
            </button>
            {available ? (
              <a
                className={solid}
                href={checkoutUrl([{ id: product.id, quantity: 1 }])}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                Buy now
              </a>
            ) : (
              <span className={off}>Buy now</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
