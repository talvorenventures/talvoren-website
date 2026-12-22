import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCheck,
  Copy,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Reveal } from "./Reveal";

const AUDIENCES = [
  "AI tools & resources",
  "Business toolkits",
  "E-books & learning",
  "Personal development",
  "Women's digital products",
  "Men's digital products",
  "Children's education",
  "Lifestyle & productivity",
  "Affiliate finds",
];

const TRUST = [
  "Original digital products",
  "Curated affiliate finds",
  "Secure checkout",
];

const MARKETPLACE_LINE = [
  "AI tools",
  "E-books",
  "Business toolkits",
  "Affiliate finds",
  "Learning resources",
];

export function Hero() {
  return (
    <section id="home" className="noise relative overflow-hidden bg-ink pt-32 sm:pt-40">
      {/* background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-48 left-1/2 h-[560px] w-[920px] -translate-x-1/2 rounded-full bg-accent/25 blur-[140px]" />
        <div className="absolute right-[6%] top-56 h-56 w-56 rounded-full bg-gold/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[12px] font-medium text-white/70 backdrop-blur">
              <Sparkles className="size-3.5 text-gold" />
              TALVOREN · Digital products &amp; solutions
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-[2.9rem] font-medium leading-[1.04] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Smart Tools. Practical Solutions.{" "}
              <em className="text-gradient italic">Better Growth.</em>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
              Discover original digital products, useful resources, business
              solutions and carefully selected affiliate finds — all under one
              trusted brand.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#digital-products"
                className="btn-primary w-full px-7 py-3.5 text-[15px] sm:w-auto"
              >
                Explore Digital Products
                <ArrowRight className="size-4" />
              </a>
              <a
                href="https://paystack.com/buy/ai-business-in-a-box-medmdr"
                className="btn-ghost-dark w-full px-7 py-3.5 text-[15px] sm:w-auto"
              >
                Get AI Business-in-a-Box
                <ArrowRight className="size-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {TRUST.map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-1.5 text-xs font-medium text-white/45"
                >
                  <Check className="size-3.5 text-gold" strokeWidth={3} />
                  {t}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={400}>
            <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.14em] text-white/30">
              Explore {MARKETPLACE_LINE.join(" · ")} &amp; more
            </p>
          </Reveal>
        </div>

        {/* product visual */}
        <div className="relative mx-auto mt-14 max-w-xl pb-24 sm:mt-20 sm:pb-28">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[120px]" />

          <Reveal delay={220} className="relative">
            <div className="animate-float">
              <img
                src="/images/box.png"
                alt="AI Business-in-a-Box — the complete digital toolkit for small businesses"
                width={1024}
                height={1024}
                className="mx-auto w-full max-w-md rounded-[2rem] ring-1 ring-white/10 [mask-image:radial-gradient(ellipse_at_center,black_58%,transparent_74%)]"
              />
            </div>
          </Reveal>

          {/* satellite: WhatsApp */}
          <div
            className="absolute -left-2 top-10 hidden animate-float sm:block lg:-left-16"
            style={{ animationDelay: "0.9s" }}
          >
            <div className="w-56 rounded-2xl border border-white/10 bg-ink-2/90 p-3.5 text-left shadow-2xl backdrop-blur">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-full bg-wa/15">
                  <MessageCircle className="size-4 text-wa" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-white">
                    WhatsApp Sales Kit
                  </p>
                  <p className="text-[9.5px] text-white/40">
                    Reply script · ready to send
                  </p>
                </div>
              </div>
              <div className="mt-2.5 rounded-xl rounded-tl-sm bg-white/10 p-2.5 text-[10.5px] leading-snug text-white/75">
                "Hi Sarah! Yes — it's available in sizes M–XL. Want me to
                reserve one for you?"
                <span className="mt-1 flex items-center justify-end gap-1 text-[8px] text-white/35">
                  10:26 <CheckCheck className="size-3 text-sky-400" />
                </span>
              </div>
            </div>
          </div>

          {/* satellite: prompt */}
          <div
            className="absolute -right-2 top-2 hidden animate-float sm:block lg:-right-14"
            style={{ animationDelay: "1.7s" }}
          >
            <div className="w-52 rounded-2xl border border-white/10 bg-ink-2/90 p-3.5 text-left shadow-2xl backdrop-blur">
              <div className="flex items-center gap-2">
                <Sparkles className="size-3.5 text-lilac" />
                <p className="text-[11px] font-semibold text-white">
                  AI Prompt Library
                </p>
              </div>
              <p className="mt-2 text-[10.5px] leading-snug text-white/60">
                "Write 5 Instagram captions for our 24-hour flash sale…"
              </p>
              <div className="mt-2.5 flex gap-1.5">
                <span className="flex items-center gap-1 rounded-md bg-accent/25 px-2 py-1 text-[9px] font-semibold text-lilac">
                  <Copy className="size-2.5" /> Copy prompt
                </span>
                <span className="rounded-md border border-white/10 px-2 py-1 text-[9px] font-medium text-white/50">
                  Edit
                </span>
              </div>
            </div>
          </div>

          {/* satellite: calendar */}
          <div
            className="absolute -left-4 bottom-16 hidden animate-float sm:block lg:-left-20"
            style={{ animationDelay: "2.4s" }}
          >
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-2/90 p-3.5 text-left shadow-2xl backdrop-blur">
              <span className="grid size-9 place-items-center rounded-xl bg-gold/15">
                <CalendarDays className="size-4.5 text-gold" />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-white">
                  Day 12 · Content Calendar
                </p>
                <p className="text-[9.5px] text-white/45">
                  Reel idea + caption ready
                </p>
              </div>
            </div>
          </div>

          {/* satellite: sales */}
          <div
            className="absolute -right-3 bottom-6 hidden animate-float sm:block lg:-right-16"
            style={{ animationDelay: "3.1s" }}
          >
            <div className="rounded-2xl border border-white/10 bg-ink-2/90 p-3.5 text-left shadow-2xl backdrop-blur">
              <p className="text-[9.5px] font-medium uppercase tracking-[0.14em] text-white/40">
                This week
              </p>
              <div className="mt-2 flex items-end gap-1.5">
                {[10, 16, 12, 20, 26].map((h, i) => (
                  <span
                    key={i}
                    className={`w-2.5 rounded-sm ${i === 4 ? "bg-gold" : "bg-accent/70"}`}
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
              <p className="mt-2 text-[11px] font-semibold text-white">
                +18 sales{" "}
                <span className="font-medium text-emerald-400">tracked</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* audience marquee */}
      <div className="relative border-y border-white/10 bg-ink-2/60 py-5">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max shrink-0 animate-marquee items-center gap-8 pr-8">
            {[...AUDIENCES, ...AUDIENCES].map((a, i) => (
              <span
                key={i}
                className="flex items-center gap-8 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.22em] text-white/35"
              >
                {a}
                <span className="size-1.5 rotate-45 bg-accent/50" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
