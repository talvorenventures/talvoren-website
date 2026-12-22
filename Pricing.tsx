import {
  ArrowRight,
  Check,
  Download,
  Infinity as InfinityIcon,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const INCLUDED = [
  "AI prompt library — 200+ prompts",
  "30-day content calendar",
  "Social media caption pack",
  "WhatsApp sales scripts",
  "Reels & TikTok script pack",
  "Canva content templates",
  "Business money tracker",
  "AI mini training for beginners",
];

const ASSURANCES = [
  { icon: Download, text: "Instant download after checkout" },
  { icon: ShieldCheck, text: "Secure checkout" },
  { icon: InfinityIcon, text: "One payment — yours forever" },
];

const COMPAT = [
  "ChatGPT",
  "Claude",
  "Gemini",
  "Canva",
  "WhatsApp Business",
  "Instagram",
  "TikTok",
];

export function Pricing() {
  return (
    <section id="get-access" className="noise relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-accent/15 blur-[150px]" />
        <div className="absolute bottom-10 left-[8%] h-56 w-56 rounded-full bg-gold/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="dark"
          eyebrow="Get access"
          title={
            <>
              One box. One payment.{" "}
              <em className="italic text-lilac">Everything included.</em>
            </>
          }
          sub="Get the complete toolkit once — and use it every day, forever. No subscriptions, no upsells."
        />

        <Reveal delay={150}>
          <div className="noise relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] shadow-[0_48px_140px_-48px_rgba(124,92,255,0.4)]">
            <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
              {/* visual */}
              <div className="relative flex items-center justify-center overflow-hidden border-b border-white/10 p-10 sm:p-12 lg:border-b-0 lg:border-r">
                <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black,transparent)]" />
                <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[100px]" />
                <div className="relative">
                  <span className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/30 bg-ink-2/90 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur">
                    Complete digital toolkit
                  </span>
                  <div className="animate-float">
                    <img
                      src="/images/box.png"
                      alt="AI Business-in-a-Box — the digital product"
                      width={1024}
                      height={1024}
                      className="w-full max-w-[300px] rounded-3xl ring-1 ring-white/10 [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_76%)]"
                    />
                  </div>
                  <span className="absolute -bottom-3 right-0 rounded-full border border-white/10 bg-ink-2/90 px-3 py-1.5 text-[10px] font-semibold text-white/60 backdrop-blur">
                    8 tools included
                  </span>
                </div>
              </div>

              {/* offer */}
              <div className="relative p-8 sm:p-10 lg:p-12">
                <h3 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                  AI Business-in-a-Box
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-white/55">
                  The complete AI-powered toolkit for content, marketing and
                  sales — everything you need to create, attract and sell.
                </p>

                <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2">
                  <span className="font-display text-5xl font-medium leading-none">
                    ₦3,500
                  </span>
                  <div className="pb-0.5">
                    <p className="text-sm font-medium text-white/60">
                      one-time payment
                    </p>
                    <p className="text-xs text-white/35">
                      No subscriptions. No hidden fees.
                    </p>
                  </div>
                  <span className="mb-0.5 ml-auto rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    Yours to keep
                  </span>
                </div>

                <div className="my-7 h-px bg-white/10" />

                <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/40">
                  Everything included
                </p>
                <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {INCLUDED.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-white/75"
                    >
                      <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full bg-accent/20">
                        <Check className="size-2.5 text-lilac" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href="https://paystack.com/buy/ai-business-in-a-box-medmdr"
                  className="btn-primary mt-8 w-full px-8 py-4 text-base"
                >
                  Get Instant Access
                  <ArrowRight className="size-4.5" />
                </a>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                  {ASSURANCES.map((a) => (
                    <span
                      key={a.text}
                      className="flex items-center gap-1.5 text-[11.5px] font-medium text-white/45"
                    >
                      <a.icon className="size-3.5 text-gold" />
                      {a.text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={250}>
          <div className="mt-10 flex flex-col items-center gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/35">
              Works with the tools you already use
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {COMPAT.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[12px] font-medium text-white/60"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
