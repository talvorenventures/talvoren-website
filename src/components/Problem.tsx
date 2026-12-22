import {
  Bot,
  CalendarCheck,
  CalendarX,
  Clock,
  MessageSquareCheck,
  MessagesSquare,
  PenLine,
  Sparkles,
  Timer,
  Users,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const PAINS = [
  {
    icon: CalendarX,
    quote: "I don't know what to post.",
    sub: "Staring at a blank screen, waiting for ideas that never come.",
  },
  {
    icon: PenLine,
    quote: "I struggle to write captions.",
    sub: "You know your product is great — the words just won't cooperate.",
  },
  {
    icon: MessagesSquare,
    quote: "I don't know what to say to customers.",
    sub: "Enquiries come in, then stall because the right reply doesn't.",
  },
  {
    icon: Clock,
    quote: "Creating content takes too much time.",
    sub: "Three hours for one post — and tomorrow it starts all over again.",
  },
  {
    icon: Bot,
    quote: "I don't know how to use AI properly.",
    sub: "You know AI can help. You just don't know where to start.",
  },
  {
    icon: Users,
    quote: "I struggle to turn followers into customers.",
    sub: "Likes feel good. Sales pay bills. The gap between them is the problem.",
  },
];

const FIXES = [
  {
    icon: CalendarCheck,
    text: "Know exactly what to post — every single day",
  },
  {
    icon: MessageSquareCheck,
    text: "Reply to customers like a pro — every time",
  },
  { icon: Timer, text: "Create content in minutes, not hours" },
  { icon: Sparkles, text: "Use AI with confidence, even as a total beginner" },
];

export function Problem() {
  return (
    <section className="noise relative bg-paper py-24 text-ink sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The daily struggle"
          title={
            <>
              You started a business —{" "}
              <em className="italic text-accent">not a content agency.</em>
            </>
          }
          sub="Yet every week, the same roadblocks quietly eat the time you should spend selling and growing."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {PAINS.map((p, i) => (
            <Reveal key={p.quote} delay={(i % 3) * 80} className="h-full">
              <div className="group h-full rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_50px_-24px_rgba(10,9,16,0.25)]">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <p.icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="font-display text-3xl italic leading-none text-ink/10">
                    &ldquo;
                  </span>
                </div>
                <p className="mt-5 text-[15px] font-semibold leading-snug">
                  "{p.quote}"
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/55">{p.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* solution panel */}
        <Reveal delay={120}>
          <div className="noise relative mt-16 overflow-hidden rounded-[2rem] bg-ink text-white">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_70%_80%_at_20%_50%,black,transparent)]" />
              <div className="absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-accent/25 blur-[110px]" />
              <div className="absolute -right-20 -top-24 h-56 w-56 rounded-full bg-gold/15 blur-[90px]" />
            </div>
            <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:items-center lg:p-16">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-lilac">
                  <span className="size-1.5 rounded-full bg-gold" />
                  The fix
                </span>
                <h3 className="mt-5 font-display text-3xl font-medium leading-[1.15] text-balance sm:text-4xl">
                  It's not a lack of effort.{" "}
                  <em className="italic text-lilac">It's a lack of a system.</em>
                </h3>
                <p className="mt-4 leading-relaxed text-white/55">
                  AI Business-in-a-Box replaces the daily guesswork with
                  ready-to-use solutions — so the answers are already there
                  before the questions come up.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-6">
                <div className="divide-y divide-white/10">
                  {FIXES.map((f) => (
                    <div
                      key={f.text}
                      className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-lilac">
                        <f.icon className="size-5" strokeWidth={1.8} />
                      </span>
                      <p className="text-sm font-medium leading-snug text-white/85">
                        {f.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
