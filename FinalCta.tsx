import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section className="noise relative overflow-hidden bg-ink py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[130px]" />
        <div className="absolute right-[15%] top-[18%] h-48 w-48 rounded-full bg-gold/12 blur-[90px]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[12px] font-medium text-white/70">
            <Sparkles className="size-3.5 text-gold" />
            Ready when you are
          </span>
        </Reveal>

        <Reveal delay={90}>
          <h2 className="mt-6 font-display text-4xl font-medium leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Find Your Next{" "}
            <em className="text-gradient italic">Smart Tool</em> at TALVOREN.
          </h2>
        </Reveal>

        <Reveal delay={170}>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            Explore original digital products, practical resources, business
            solutions and carefully selected affiliate finds — all in one
            trusted marketplace.
          </p>
        </Reveal>

        <Reveal delay={250}>
          <div className="mt-9 flex flex-col items-center gap-4">
            <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
              <a
                href="#digital-products"
                className="btn-primary w-full px-8 py-4 text-base sm:w-auto"
              >
                Explore Digital Products
                <ArrowRight className="size-4.5" />
              </a>
              <a
                href="https://paystack.com/buy/ai-business-in-a-box-medmdr"
                className="btn-ghost-dark w-full px-8 py-4 text-base sm:w-auto"
              >
                Get AI Business-in-a-Box
                <ArrowRight className="size-4.5" />
              </a>
            </div>
            <p className="text-xs font-medium text-white/40">
              Smart Tools. Practical Solutions. Better Growth.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
