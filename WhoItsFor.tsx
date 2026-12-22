import {
  Briefcase,
  Building2,
  Mic,
  ShoppingCart,
  Shirt,
  Sparkles,
  SprayCan,
  Store,
  UtensilsCrossed,
  Video,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const CATEGORIES = [
  {
    icon: Shirt,
    name: "Fashion vendors",
    line: "Drop after drop, always something to post.",
  },
  {
    icon: SprayCan,
    name: "Beauty businesses",
    line: "Fill your booking calendar with content that converts.",
  },
  {
    icon: UtensilsCrossed,
    name: "Restaurants",
    line: "Turn today's specials into tonight's full tables.",
  },
  {
    icon: Building2,
    name: "Real-estate agents",
    line: "Listings, open houses and follow-ups that convert.",
  },
  {
    icon: Video,
    name: "Creators",
    line: "Feed your channels without burning out.",
  },
  {
    icon: Mic,
    name: "Coaches",
    line: "Attract clients with content that builds trust.",
  },
  {
    icon: Briefcase,
    name: "Freelancers",
    line: "Market your services while you do the work.",
  },
  {
    icon: ShoppingCart,
    name: "Online stores",
    line: "From product launch to repeat purchase.",
  },
  {
    icon: Store,
    name: "Small businesses",
    line: "Look professional on every platform you use.",
  },
];

export function WhoItsFor() {
  return (
    <section id="who-its-for" className="noise relative bg-paper py-24 text-ink sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Who it's for"
          title={
            <>
              Made for businesses that{" "}
              <em className="italic text-accent">market themselves</em> every
              day.
            </>
          }
          sub="The prompts and templates adapt to your products, your voice and your customers — whatever you sell."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 70} className="h-full">
              <div className="group flex h-full items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_50px_-24px_rgba(10,9,16,0.25)]">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <c.icon className="size-5" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-[15px] font-semibold tracking-tight">
                    {c.name}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/55">
                    {c.line}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mx-auto mt-12 flex max-w-2xl flex-col items-center gap-3 rounded-2xl border border-ink/10 bg-cream px-6 py-5 text-center sm:flex-row sm:text-left">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
              <Sparkles className="size-4.5" strokeWidth={2} />
            </span>
            <p className="text-sm leading-relaxed text-ink/65">
              <span className="font-semibold text-ink">Not on the list?</span>{" "}
              If you sell a product or service and want more customers, the
              prompts and templates flex to fit your business.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
