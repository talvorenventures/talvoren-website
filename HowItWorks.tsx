import { ArrowRight, Download, Info, LayoutGrid, Wand2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const STEPS = [
  {
    n: "01",
    icon: Download,
    title: "Get the toolkit",
    desc: "Checkout takes less than a minute. Download everything instantly — no shipping, no waiting, no subscriptions.",
  },
  {
    n: "02",
    icon: LayoutGrid,
    title: "Choose the tool you need",
    desc: "Need a caption? Open the Caption Pack. A customer question? Grab a WhatsApp script. Out of ideas? The Content Calendar has today covered.",
  },
  {
    n: "03",
    icon: Wand2,
    title: "Customize it and use it",
    desc: "Add your business name, products and voice. Paste a prompt into your AI tool, tweak a template — and publish with confidence.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="noise relative bg-paper py-24 text-ink sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From confusion to content in{" "}
              <em className="italic text-accent">three steps.</em>
            </>
          }
          sub="No courses to study, no software to install. Start using it the same day you get it."
        />

        <div className="relative mt-14 grid gap-5 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 110} className="h-full">
              <div className="relative h-full rounded-3xl border border-ink/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-28px_rgba(10,9,16,0.25)] sm:p-8">
                {i < STEPS.length - 1 && (
                  <span className="absolute -right-[26px] top-1/2 z-10 hidden size-9 -translate-y-1/2 place-items-center rounded-full border border-ink/10 bg-white text-accent shadow-sm lg:grid">
                    <ArrowRight className="size-4" />
                  </span>
                )}
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-ink text-white">
                    <s.icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="font-display text-4xl italic font-light text-ink/15">
                    {s.n}
                  </span>
                </div>
                <p className="mt-6 text-[10.5px] font-bold uppercase tracking-[0.2em] text-accent">
                  Step {i + 1}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/55">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-3 rounded-2xl border border-ink/10 bg-white px-6 py-5 text-center sm:flex-row sm:text-left">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
              <Info className="size-4.5" strokeWidth={2} />
            </span>
            <p className="text-sm leading-relaxed text-ink/65">
              <span className="font-semibold text-ink">No tech skills needed</span>{" "}
              — if you can copy and paste, you're qualified.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
