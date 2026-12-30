import { Button } from "@/components/Button";
import { siteConfig } from "@/lib/seo";

export function CtaBand({
  title = "Send us your power bill.",
  line = "We'll size the right system for you.",
}: {
  title?: string;
  line?: string;
}) {
  return (
    <section
      className="safe-px section-y bg-accent-deep text-white"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="cta-heading" className="h-section">
            {title}
          </h2>
          <p className="mt-3 text-lg text-white/75">{line}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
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
    </section>
  );
}
