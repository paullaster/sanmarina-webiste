import { FaqButton } from "@/components/FaqButton";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import type { ReactNode } from "react";

export function SiteShell({
  children,
  mainLabel = "SM Engineering Limited main content",
}: {
  children: ReactNode;
  mainLabel?: string;
}) {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        className="flex-1"
        tabIndex={-1}
        aria-label={mainLabel}
      >
        {children}
      </main>
      <SiteFooter />
      <FaqButton />
      <MobileStickyCta />
    </>
  );
}
