import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  Download,
  Layers3,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const FEATURES = [
  { icon: Sparkles, label: "240+ AI prompts" },
  { icon: Layers3, label: "Business templates" },
  { icon: CalendarDays, label: "30-day content calendar" },
  { icon: MessageCircle, label: "WhatsApp sales tools" },
  { icon: ShieldCheck, label: "Customer service resources" },
  { icon: BookOpen, label: "Practical AI guides" },
];

export function Products() {
  return (
    <section
      id="products"
      className="noise relative overflow-hidden bg-paper py-24 text-ink sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]" />
        <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-accent/10 blur-[110px]" />
        <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-gold/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Products"
          title={
            <>
              Practical tools for{" "}
              <em className="italic text-accent">ambitious businesses.</em>
            </>
          }
          sub="Digital resources designed to help you create, market and sell with confidence — no technical skills required."
        />

        <Reveal delay={120}>
          <div className="mt-14 grid overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-[0_40px_100px_-48px_rgba(10,9,16,0.35)] lg:grid-cols-[1.05fr_0.95fr]">
            {/* product mockup */}
            <div className="noise relative flex min-h-[380px] items-center justify-center overflow-hidden bg-ink p-8 sm:min-h-[460px] sm:p-12">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black,transparent)]" />
                <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[100px]" />
                <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-gold/10 blur-[90px]" />
              </div>

              <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/55 backdrop-blur sm:left-7 sm:top-7">
                Digital product
              </span>
              <span className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300 backdrop-blur sm:right-7 sm:top-7">
                <Download className="size-3" />
                Instant access
              </span>

              <div className="relative w-full max-w-sm">
                <div className="animate-float">
                  <img
                    src="/images/box.png"
                    alt="AI Business-in-a-Box digital product"
                    width={1024}
                    height={1024}
                    className="mx-auto w-full rounded-3xl ring-1 ring-white/10 [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_78%)]"
                  />
                </div>

                <div className="absolute -bottom-2 left-0 rounded-2xl border border-white/10 bg-ink-2/90 px-4 py-3 shadow-2xl backdrop-blur sm:-left-5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/40">
                    Inside the box
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    240+ AI prompts
                  </p>
                </div>

                <div className="absolute -right-1 bottom-10 rounded-2xl border border-white/10 bg-ink-2/90 px-4 py-3 shadow-2xl backdrop-blur sm:-right-5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/40">
                    Ready to use
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    30 days of content
                  </p>
                </div>
              </div>
            </div>

            {/* product details */}
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <span className="w-fit rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                Featured product
              </span>

              <h3 className="mt-4 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                AI Business-in-a-Box
              </h3>

              <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-1">
                <span className="font-display text-4xl font-medium leading-none text-accent">
                  ₦3,500
                </span>
                <span className="pb-0.5 text-xs font-medium text-ink/45">
                  one-time payment
                </span>
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-ink/60">
                A beginner-friendly digital toolkit containing 240+ AI prompts,
                business templates, a 30-day content calendar, WhatsApp sales
                tools, customer service resources and practical AI guides.
              </p>

              <ul className="mt-6 grid gap-x-4 gap-y-3 sm:grid-cols-2">
                {FEATURES.map((f) => (
                  <li
                    key={f.label}
                    className="flex items-center gap-2 text-[12.5px] font-medium text-ink/65"
                  >
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {f.label}
                  </li>
                ))}
              </ul>

              <a
                href="https://paystack.com/buy/ai-business-in-a-box-medmdr"
                className="btn-primary mt-8 w-full px-7 py-4 text-base sm:w-auto"
              >
                Buy Now
                <ArrowRight className="size-4.5" />
              </a>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-ink/45">
                  <Download className="size-3.5 text-accent" />
                  Instant access
                </span>
                <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-ink/45">
                  <ShieldCheck className="size-3.5 text-accent" />
                  Secure Paystack checkout
                </span>
                <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-ink/45">
                  <Check className="size-3.5 text-accent" />
                  Yours to keep
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
