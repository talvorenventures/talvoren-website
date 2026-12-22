import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { cn } from "../utils/cn";

const FAQS = [
  {
    q: "What is AI Business-in-a-Box?",
    a: "It's a complete digital toolkit for small businesses: 200+ AI prompts, a 30-day content calendar, a social media caption pack, WhatsApp sales scripts, Reels & TikTok scripts, editable Canva templates, a money tracker spreadsheet and a short AI training. Together, they give you ready-made answers for the marketing tasks you do every day.",
  },
  {
    q: "Do I need AI experience?",
    a: "Not at all. The AI Mini Training walks you through the basics step by step, and every prompt is written so you can simply copy, paste and customize it in tools like ChatGPT, Claude or Gemini — free accounts work fine.",
  },
  {
    q: "Can beginners use it?",
    a: "Absolutely. Everything is designed for non-technical users. If you can use WhatsApp and Instagram, you can use this toolkit. No coding, no design skills, no complicated setup.",
  },
  {
    q: "What businesses can use it?",
    a: "Any business that markets itself online: fashion vendors, beauty businesses, restaurants, real-estate agents, creators, coaches, freelancers, online stores and small businesses of every kind. The materials adapt to your product, your niche and your voice.",
  },
  {
    q: "Are the templates editable?",
    a: "Yes. The Canva templates open directly in Canva (a free account works) where you can change colors, text, fonts and images. Captions, prompts and scripts are written to be personalized with your business details in seconds.",
  },
  {
    q: "How do I access the product?",
    a: "AI Business-in-a-Box is 100% digital. Right after checkout you'll be able to download everything instantly, organized into clear folders for each tool — ready to use on your phone, tablet or computer.",
  },
  {
    q: "Is this a physical product?",
    a: "No — nothing is shipped. It's a digital download, which is why you get it instantly and why it costs a fraction of a course or an agency.",
  },
  {
    q: "Can I use the materials for my business?",
    a: "Yes. Your purchase includes a license to use every prompt, script and template in your own business and on your own channels. The only thing you can't do is resell or redistribute the materials themselves.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="noise relative bg-paper py-24 text-ink sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title={
                <>
                  Questions,{" "}
                  <em className="italic text-accent">answered.</em>
                </>
              }
              sub="Everything you might be wondering before you get the toolkit."
            />
            <Reveal delay={220}>
              <a
                href="https://paystack.com/buy/ai-business-in-a-box-medmdr"
                className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent"
              >
                Get the toolkit
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>

          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 50}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-white transition-colors duration-300",
                    open === i ? "border-accent/40" : "border-ink/10"
                  )}
                >
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    aria-expanded={open === i}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6"
                  >
                    <span className="text-[15px] font-semibold tracking-tight">
                      {f.q}
                    </span>
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                        open === i
                          ? "rotate-180 border-accent bg-accent text-white"
                          : "border-ink/15 text-ink/50"
                      )}
                    >
                      <ChevronDown className="size-4" />
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      open === i
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-ink/60 sm:px-6">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
