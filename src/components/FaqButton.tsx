"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Floating shortcut to the FAQs on larger screens. Phones use the bottom bar. */
export function FaqButton() {
  if (usePathname() === "/faqs") return null;

  return (
    <Link
      href="/faqs"
      className="bg-sun text-accent-deep font-display fixed right-5 bottom-5 z-30 hidden min-h-12 items-center gap-2 rounded-full px-5 text-sm font-bold shadow-lg hover:bg-[#ffb13b] sm:inline-flex print:hidden"
    >
      <span
        aria-hidden="true"
        className="bg-accent-deep text-sun inline-flex h-5 w-5 items-center justify-center rounded-full text-xs"
      >
        ?
      </span>
      FAQs
    </Link>
  );
}
