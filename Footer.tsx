import { ArrowRight, Box } from "lucide-react";

const EXPLORE = [
  { label: "Home", href: "#home" },
  { label: "Digital Products", href: "#digital-products" },
  { label: "Affiliate Finds", href: "#affiliate-finds" },
  { label: "Business Solutions", href: "#business-solutions" },
  { label: "About TALVOREN", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const MARKETPLACE = [
  "Digital products",
  "Affiliate finds",
  "Books & learning",
  "Business solutions",
];

export function Footer() {
  return (
    <footer className="noise relative border-t border-white/10 bg-[#07060c] pb-28 md:pb-0">
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* brand */}
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-b from-accent to-accent-deep shadow-[0_6px_20px_-6px_rgba(124,92,255,0.9)]">
                <Box className="size-4.5 text-white" strokeWidth={2.2} />
              </span>
              <span className="leading-tight">
                <span className="block text-[13px] font-semibold tracking-tight text-white">
                  TALVOREN
                </span>
                <span className="block text-[9.5px] font-medium uppercase tracking-[0.18em] text-white/40">
                  Digital products
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/45">
              Smart Tools. Practical Solutions. Better Growth. Discover original
              digital products, useful resources and carefully selected
              affiliate finds.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {MARKETPLACE.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/50"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* explore */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/35">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm font-medium text-white/55 transition hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* get started */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/35">
              Get started
            </p>
            <a
              href="https://paystack.com/buy/ai-business-in-a-box-medmdr"
              className="btn-primary mt-4 px-5 py-2.5 text-[13px]"
            >
              Get Access
              <ArrowRight className="size-3.5" />
            </a>
            <p className="mt-4 text-xs leading-relaxed text-white/35">
              One-time purchase. Instant digital download. Nothing is
              shipped — everything is yours to keep.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} TALVOREN. All rights reserved.
          </p>
          <p className="max-w-md leading-relaxed">
            TALVOREN offers original digital products and curated affiliate
            finds. Product results depend on your own effort and business.
          </p>
        </div>
      </div>
    </footer>
  );
}
