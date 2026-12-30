import Image from "next/image";
import { siteImages } from "@/lib/content";
import { siteConfig } from "@/lib/seo";
import { Button } from "@/components/Button";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[min(82svh,46rem)] items-end overflow-hidden text-white"
    >
      <Image
        src={siteImages.rooftopSolarCrew.src}
        alt={siteImages.rooftopSolarCrew.alt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(0,26,16,0.92)_0%,rgba(0,26,16,0.6)_55%,rgba(0,26,16,0.3)_100%)]"
      />
      <div className="safe-px w-full">
        <div className="animate-fade mx-auto max-w-6xl pt-28 pb-14 sm:pb-20">
          <h1
            id="hero-heading"
            className="font-display max-w-3xl text-[clamp(2.6rem,7.5vw,5rem)] leading-[1.02] font-bold tracking-tight text-balance"
          >
            Power that stays on.
          </h1>
          <p className="mt-5 max-w-xl text-[clamp(1.05rem,2.4vw,1.3rem)] text-white/85">
            Solar, backup and electrical engineering for homes and businesses in
            Kenya.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" variant="sun">
              Get a quote
            </Button>
            <Button
              href={`https://wa.me/${siteConfig.whatsapp}`}
              variant="inverse"
            >
              WhatsApp us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
