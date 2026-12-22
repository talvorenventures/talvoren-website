import {
  CalendarDays,
  Clapperboard,
  GraduationCap,
  LayoutTemplate,
  MessageCircle,
  PenLine,
  Sparkles,
  Table2,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const TOOLS = [
  {
    icon: Sparkles,
    title: "AI Prompt Library",
    desc: "200+ practical AI prompts for content creation, marketing, sales, customer service and business planning. Copy, paste, get answers.",
    tag: "200+ prompts",
  },
  {
    icon: CalendarDays,
    title: "30-Day Content Calendar",
    desc: "A full month of daily content ideas with captions, post concepts and calls-to-action. Never stare at a blank screen again.",
    tag: "30 days planned",
  },
  {
    icon: PenLine,
    title: "Social Media Caption Pack",
    desc: "Ready-to-customize captions for promotions, products, launches, testimonials, educational posts and engagement.",
    tag: "Copy & customize",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Sales Kit",
    desc: "Customer replies, follow-up messages, product-selling scripts, objection-handling messages and promotional messages.",
    tag: "Copy, paste, send",
  },
  {
    icon: Clapperboard,
    title: "Reels & TikTok Script Pack",
    desc: "Short-form video hooks, scripts, CTAs and content ideas that stop the scroll and keep viewers watching.",
    tag: "Hooks that stop the scroll",
  },
  {
    icon: LayoutTemplate,
    title: "Canva Content Templates",
    desc: "Editable social-media templates for promotions, products, announcements and educational content. On-brand in minutes.",
    tag: "Editable in Canva",
  },
  {
    icon: Table2,
    title: "Business Money Tracker",
    desc: "A simple downloadable spreadsheet for tracking sales, expenses, profit and business performance. Know your numbers.",
    tag: "Downloadable spreadsheet",
  },
  {
    icon: GraduationCap,
    title: "AI Mini Training",
    desc: "Simple step-by-step lessons that show beginners how to use AI to create content and run parts of their business.",
    tag: "Beginner lessons",
  },
];

const FACTS = [
  "8 ready-to-use tools",
  "200+ AI prompts",
  "30 days of content planned",
  "100% digital & downloadable",
];

export function WhatsInside() {
  return (
    <section id="whats-inside" className="noise relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/12 blur-[140px]" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-gold/8 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="dark"
          eyebrow="What's inside"
          title={
            <>
              Eight tools. One box.{" "}
              <em className="italic text-lilac">Everything handled.</em>
            </>
          }
          sub="Every part of your daily marketing — from the first idea to the final sale — has a ready-made tool waiting."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {TOOLS.map((t, i) => (
            <Reveal key={t.title} delay={(i % 4) * 70} className="h-full">
              <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:bg-white/[0.05] hover:shadow-[0_24px_60px_-24px_rgba(124,92,255,0.5)]">
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-lilac transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <t.icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="font-display text-sm italic text-white/25">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-[17px] font-semibold tracking-tight text-white">
                  {t.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/50">
                  {t.desc}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-gold/10 px-2.5 py-1 text-[10.5px] font-semibold text-gold">
                  <span className="size-1 rounded-full bg-gold" />
                  {t.tag}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
            {FACTS.map((f) => (
              <span
                key={f}
                className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[12px] font-medium text-white/55"
              >
                {f}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
