import { useState, type ComponentType, type ReactNode } from "react";
import {
  Check,
  CheckCheck,
  Clapperboard,
  Copy,
  LayoutTemplate,
  MessageCircle,
  MoreVertical,
  Phone,
  Search,
  Send,
  Sparkles,
  Star,
  Table2,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { cn } from "../utils/cn";

/* ---------------------------------- shell ---------------------------------- */

function MockCard({
  icon: Icon,
  name,
  badge,
  children,
  className,
}: {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  name: string;
  badge: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-full flex-col rounded-3xl border border-ink/10 bg-white p-4 shadow-[0_2px_24px_-10px_rgba(10,9,16,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_32px_64px_-28px_rgba(10,9,16,0.28)] sm:p-5",
        className
      )}
    >
      <div className="flex items-center gap-2.5 px-1 pb-4">
        <span className="grid size-8 place-items-center rounded-lg bg-accent/10 text-accent">
          <Icon className="size-4" strokeWidth={2} />
        </span>
        <p className="text-[13px] font-semibold text-ink">{name}</p>
        <span className="ml-auto rounded-full bg-ink/5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">
          {badge}
        </span>
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
}

/* ------------------------------ prompt library ----------------------------- */

const SAMPLE_PROMPT =
  "Act as a social media copywriter for small businesses. Write 5 Instagram captions for a 24-hour flash sale on my [product]. Keep them short, exciting and urgent — include a clear call-to-action and 3 relevant hashtags.";

const CATEGORIES = [
  { name: "Content ideas", count: 48, active: false },
  { name: "Captions", count: 42, active: false },
  { name: "Marketing", count: 36, active: false },
  { name: "Sales", count: 34, active: true },
  { name: "Customer service", count: 24, active: false },
  { name: "Business planning", count: 20, active: false },
];

function PromptLibraryMock() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE_PROMPT);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = SAMPLE_PROMPT;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white text-left">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-ink/8 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#FF5F57]" />
        <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="size-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-2 flex items-center gap-1.5 rounded-md bg-ink/5 px-2.5 py-1 text-[10px] font-medium text-ink/50">
          <Sparkles className="size-3 text-accent" />
          AI Prompt Library
        </span>
        <span className="ml-auto rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">
          200+ prompts
        </span>
      </div>

      <div className="grid sm:grid-cols-[150px_1fr]">
        {/* sidebar */}
        <div className="hidden flex-col gap-1 border-r border-ink/8 p-3 sm:flex">
          {CATEGORIES.map((c) => (
            <span
              key={c.name}
              className={cn(
                "flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[11px]",
                c.active
                  ? "bg-accent/10 font-semibold text-accent"
                  : "font-medium text-ink/50"
              )}
            >
              {c.name}
              <span className="text-[9.5px] font-semibold text-ink/30">
                {c.count}
              </span>
            </span>
          ))}
        </div>

        {/* main */}
        <div className="space-y-2.5 p-3 sm:p-4">
          <div className="flex items-center gap-2 rounded-lg border border-ink/10 px-3 py-2 text-[11px] text-ink/40">
            <Search className="size-3.5" />
            Search prompts…
            <span className="ml-auto rounded border border-ink/10 px-1.5 py-0.5 text-[9px] font-semibold">
              ⌘K
            </span>
          </div>

          <div className="flex items-center gap-2.5 rounded-lg border border-ink/10 px-3 py-2.5">
            <span className="line-clamp-1 text-[11px] font-medium text-ink/70">
              Write a 7-day Instagram content plan for a small fashion brand
            </span>
            <Copy className="ml-auto size-3.5 shrink-0 text-ink/30" />
          </div>

          {/* expanded prompt */}
          <div className="rounded-xl border border-accent/40 bg-accent/[0.05] p-3.5">
            <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-accent">
              <Sparkles className="size-3" />
              Prompt · Sales
            </div>
            <p className="mt-2 text-[11.5px] leading-relaxed text-ink/75">
              "{SAMPLE_PROMPT}"
            </p>
            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={handleCopy}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[10.5px] font-semibold text-white transition-colors duration-300",
                  copied ? "bg-emerald-500" : "bg-ink hover:bg-accent"
                )}
              >
                {copied ? (
                  <Check className="size-3" strokeWidth={3} />
                ) : (
                  <Copy className="size-3" />
                )}
                {copied ? "Copied!" : "Copy prompt"}
              </button>
              <span className="rounded-lg border border-ink/10 px-3 py-1.5 text-[10.5px] font-medium text-ink/50">
                Customize
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-lg border border-ink/10 px-3 py-2.5">
            <span className="line-clamp-1 text-[11px] font-medium text-ink/70">
              Create 5 hooks for a TikTok video about our new menu
            </span>
            <Copy className="ml-auto size-3.5 shrink-0 text-ink/30" />
          </div>

          <p className="flex items-center gap-1.5 pt-1 text-[10px] font-medium text-ink/35">
            <Sparkles className="size-3 text-accent" />
            Works with ChatGPT, Claude &amp; Gemini — free accounts included
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- whatsapp --------------------------------- */

function WhatsAppMock() {
  const incoming =
    "w-fit max-w-[85%] rounded-xl rounded-tl-sm bg-white px-2.5 py-1.5 text-[10.5px] leading-snug text-ink/75 shadow-sm";
  const outgoing =
    "ml-auto w-fit max-w-[85%] rounded-xl rounded-tr-sm bg-[#D9FDD3] px-2.5 py-1.5 text-[10.5px] leading-snug text-ink/80 shadow-sm";

  return (
    <div className="mx-auto w-full max-w-[300px] text-left">
      <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
        {/* header */}
        <div className="flex items-center gap-2.5 border-b border-ink/8 px-3 py-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-deep text-[11px] font-bold text-white">
            M
          </span>
          <div className="leading-tight">
            <p className="text-[11.5px] font-semibold text-ink">
              Maya's Fashion Store
            </p>
            <p className="flex items-center gap-1 text-[9.5px] text-emerald-500">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              online
            </p>
          </div>
          <Phone className="ml-auto size-3.5 text-ink/30" />
          <MoreVertical className="size-3.5 text-ink/30" />
        </div>

        {/* chat */}
        <div className="space-y-2 bg-[#EFE7DC] px-3 py-3">
          <div className={incoming}>
            Hi! Is this still available?
            <span className="mt-0.5 block text-right text-[8px] text-ink/35">
              10:24
            </span>
          </div>
          <div className={outgoing}>
            Hi Sarah! Yes — it's still available in sizes M to XL. Would you
            like me to reserve one for you?
            <span className="mt-0.5 flex items-center justify-end gap-1 text-[8px] text-ink/35">
              10:26 <CheckCheck className="size-3 text-sky-500" />
            </span>
          </div>
          <div className={incoming}>
            How much is delivery?
            <span className="mt-0.5 block text-right text-[8px] text-ink/35">
              10:27
            </span>
          </div>
          <div className={outgoing}>
            Delivery is $3 in town — free on orders over $50. Want me to send
            the payment link?
            <span className="mt-0.5 flex items-center justify-end gap-1 text-[8px] text-ink/35">
              10:28 <CheckCheck className="size-3 text-sky-500" />
            </span>
          </div>
        </div>

        {/* input */}
        <div className="flex items-center gap-2 border-t border-ink/8 bg-white px-3 py-2.5">
          <span className="flex-1 rounded-full bg-ink/5 px-3 py-1.5 text-[10px] text-ink/35">
            Type a message
          </span>
          <span className="grid size-7 place-items-center rounded-full bg-wa">
            <Send className="size-3 text-white" />
          </span>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] leading-relaxed text-ink/40">
        Scripts from the WhatsApp Sales Kit — copy, paste, personalize.
      </p>
    </div>
  );
}

/* -------------------------------- calendar --------------------------------- */

const WEEK = [
  { day: 8, type: "post" },
  { day: 9, type: "reel" },
  { day: 10, type: "promo" },
  { day: 11, type: "post" },
  { day: 12, type: "reel", active: true },
  { day: 13, type: "promo" },
  { day: 14, type: "post" },
];

const TYPE_COLOR: Record<string, string> = {
  reel: "bg-rose-500",
  promo: "bg-amber-500",
  post: "bg-accent",
};

function CalendarMock() {
  return (
    <div className="text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-[12px] font-semibold text-ink">Week 2 · June</p>
        <div className="flex items-center gap-3 text-[9px] font-medium text-ink/40">
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-rose-500" /> Reel
          </span>
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-amber-500" /> Promo
          </span>
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-accent" /> Post
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span
            key={i}
            className="text-center text-[8.5px] font-bold uppercase tracking-wider text-ink/30"
          >
            {d}
          </span>
        ))}
        {WEEK.map((d) => (
          <div
            key={d.day}
            className={cn(
              "rounded-lg border py-1.5 text-center",
              d.active
                ? "border-accent/50 bg-accent/10 ring-2 ring-accent/30"
                : "border-ink/8"
            )}
          >
            <span
              className={cn(
                "block text-[10px] font-semibold",
                d.active ? "text-accent" : "text-ink/60"
              )}
            >
              {d.day}
            </span>
            <span
              className={cn(
                "mx-auto mt-1 block size-1.5 rounded-full",
                TYPE_COLOR[d.type]
              )}
            />
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-ink/10 bg-cream/70 p-3">
        <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-accent">
          <Clapperboard className="size-3" />
          Day 12 · Reel
        </div>
        <p className="mt-1.5 text-[11.5px] font-semibold leading-snug text-ink">
          Before vs. after — same product, new energy
        </p>
        <p className="mt-1 text-[10.5px] leading-relaxed text-ink/50">
          "Watch till the end for the big reveal. This one's for everyone who
          said 'I'll buy it next time'."
        </p>
        <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-[9px] font-semibold text-white">
          CTA: Shop the link in bio
        </span>
      </div>
    </div>
  );
}

/* --------------------------------- canva ----------------------------------- */

function CanvaMock() {
  return (
    <div className="grid grid-cols-2 gap-2.5 text-left">
      <div className="relative flex aspect-[4/5] flex-col rounded-xl bg-gradient-to-br from-violet-500 to-indigo-700 p-2.5 text-white">
        <span className="absolute right-1.5 top-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-ink/60">
          Editable
        </span>
        <p className="text-[12px] font-black leading-tight">
          SUMMER
          <br />
          SALE
        </p>
        <p className="mt-1 text-[8px] font-medium opacity-80">up to 50% off</p>
        <span className="mt-auto w-fit rounded-full bg-white/20 px-2 py-0.5 text-[7.5px] font-semibold">
          Shop now
        </span>
      </div>

      <div className="flex aspect-[4/5] flex-col rounded-xl bg-gradient-to-br from-amber-100 to-amber-300 p-2.5 text-amber-900">
        <p className="text-[12px] font-black leading-tight">NEW IN</p>
        <p className="mt-1 text-[8px] font-medium opacity-80">
          fresh finds every friday
        </p>
        <span className="mt-auto grid size-8 place-items-center rounded-full bg-amber-400/60">
          <Star className="size-3.5 fill-amber-900 text-amber-900" />
        </span>
      </div>

      <div className="flex aspect-[4/5] flex-col rounded-xl bg-ink p-2.5 text-white">
        <p className="text-[11px] font-black leading-tight">
          CUSTOMER
          <br />
          LOVE
        </p>
        <div className="mt-1.5 flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-2.5 fill-gold text-gold" />
          ))}
        </div>
        <p className="mt-1 text-[7.5px] font-medium text-white/50">
          — real reviews
        </p>
        <span className="mt-auto w-fit rounded-full bg-white/10 px-2 py-0.5 text-[7.5px] font-semibold">
          Share yours
        </span>
      </div>

      <div className="flex aspect-[4/5] flex-col rounded-xl bg-gradient-to-br from-emerald-100 to-teal-200 p-2.5 text-emerald-900">
        <p className="text-[10.5px] font-black leading-tight">
          HOW TO
          <br />
          STYLE IT
        </p>
        <p className="mt-1 text-[8px] font-medium opacity-80">3 easy ways</p>
        <div className="mt-auto flex gap-1">
          {["1", "2", "3"].map((n) => (
            <span
              key={n}
              className="grid size-4 place-items-center rounded-full bg-emerald-900/15 text-[7.5px] font-bold"
            >
              {n}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- tracker ---------------------------------- */

function TrackerMock() {
  const rows = [
    { day: "Mon", item: "Online order · tote bag", amount: "+$58", pos: true },
    { day: "Tue", item: "Restock supplies", amount: "−$42", pos: false },
    { day: "Wed", item: "Instagram sale", amount: "+$36", pos: true },
    { day: "Thu", item: "Delivery fees", amount: "−$8", pos: false },
    { day: "Fri", item: "Bundle order", amount: "+$75", pos: true },
  ];

  return (
    <div className="text-left">
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Sales", value: "$2,140", cls: "text-ink" },
          { label: "Expenses", value: "$610", cls: "text-rose-500" },
          { label: "Profit", value: "$1,530", cls: "text-emerald-600" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-ink/8 bg-cream/70 p-2"
          >
            <p className="text-[8.5px] font-bold uppercase tracking-wider text-ink/40">
              {s.label}
            </p>
            <p className={cn("mt-0.5 text-[13px] font-bold", s.cls)}>
              {s.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 overflow-hidden rounded-xl border border-ink/10">
        {rows.map((r) => (
          <div
            key={r.day + r.item}
            className="flex items-center justify-between border-b border-ink/6 px-2.5 py-1.5 last:border-b-0"
          >
            <p className="text-[10px] text-ink/55">
              <span className="font-semibold text-ink/75">{r.day}</span>{" "}
              · {r.item}
            </p>
            <p
              className={cn(
                "text-[10.5px] font-bold",
                r.pos ? "text-emerald-600" : "text-rose-500"
              )}
            >
              {r.amount}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3">
        <div className="flex h-14 items-end gap-1.5">
          {[30, 50, 40, 65, 100, 55, 75].map((h, i) => (
            <span
              key={i}
              className={cn(
                "w-full rounded-sm",
                i === 4 ? "bg-gold" : "bg-accent/60"
              )}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <p className="mt-1.5 text-[9px] font-medium text-ink/35">
          This week's sales · auto-calculated
        </p>
      </div>
    </div>
  );
}

/* --------------------------------- section --------------------------------- */

export function ProductDemo() {
  return (
    <section className="noise relative bg-cream py-24 text-ink sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Product preview"
          title={
            <>
              Take a look <em className="italic text-accent">inside the box.</em>
            </>
          }
          sub="Real previews of what you'll use every day — no stock photos, no fluff. That button below actually works."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <Reveal className="h-full lg:col-span-2">
            <MockCard
              icon={Sparkles}
              name="AI Prompt Library"
              badge="Preview"
              className="h-full"
            >
              <PromptLibraryMock />
            </MockCard>
          </Reveal>

          <Reveal delay={100} className="h-full">
            <MockCard icon={MessageCircle} name="WhatsApp Sales Kit" badge="Preview" className="h-full">
              <WhatsAppMock />
            </MockCard>
          </Reveal>

          <Reveal delay={150} className="h-full">
            <MockCard icon={Clapperboard} name="30-Day Content Calendar" badge="Preview" className="h-full">
              <CalendarMock />
            </MockCard>
          </Reveal>

          <Reveal delay={200} className="h-full">
            <MockCard icon={LayoutTemplate} name="Canva Templates" badge="Preview" className="h-full">
              <CanvaMock />
            </MockCard>
          </Reveal>

          <Reveal delay={250} className="h-full">
            <MockCard icon={Table2} name="Money Tracker" badge="Preview" className="h-full">
              <TrackerMock />
            </MockCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
