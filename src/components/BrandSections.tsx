import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  GraduationCap,
  Mail,
  Megaphone,
  MessageSquare,
  Send,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { BRAND } from "../data/marketplace";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const SOLUTIONS = [
  {
    icon: Bot,
    title: "AI & Automation Systems",
    desc: "Practical ways to use AI for content, customer service and everyday business tasks.",
  },
  {
    icon: Megaphone,
    title: "Content & Marketing Systems",
    desc: "Repeatable content calendars, prompts and templates for consistent marketing.",
  },
  {
    icon: Workflow,
    title: "Sales & Customer Journey",
    desc: "Clear messages, follow-up tools and sales resources that support the path to purchase.",
  },
  {
    icon: GraduationCap,
    title: "Learning & Development",
    desc: "Beginner-friendly guides and training that help you build skills at your own pace.",
  },
];

export function BusinessSolutions() {
  return (
    <section
      id="business-solutions"
      className="noise relative overflow-hidden bg-cream py-24 text-ink sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_60%_60%_at_50%_35%,black,transparent)]" />
        <div className="absolute -left-24 top-20 h-64 w-64 rounded-full bg-accent/10 blur-[110px]" />
        <div className="absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-gold/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Business Solutions"
          title={
            <>
              Practical support for your{" "}
              <em className="italic text-accent">next stage of growth.</em>
            </>
          }
          sub="TALVOREN brings together useful systems, resources and expert-led partner products to help you move from idea to action."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((solution, index) => (
            <Reveal key={solution.title} delay={index * 70} className="h-full">
              <div className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_50px_-24px_rgba(10,9,16,0.25)]">
                <span className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <solution.icon className="size-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-[16px] font-semibold leading-snug tracking-tight">
                  {solution.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/55">
                  {solution.desc}
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent"
                >
                  Discuss your needs
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const VALUES = [
  {
    icon: Sparkles,
    title: "Original by design",
    desc: "Useful digital products created around real business and learning needs.",
  },
  {
    icon: ShieldCheck,
    title: "Curated with care",
    desc: "Affiliate finds selected for relevance, usefulness and clear partner information.",
  },
  {
    icon: Workflow,
    title: "Built for better growth",
    desc: "Resources that turn knowledge into practical action — without unnecessary complexity.",
  },
];

export function AboutTalvoren() {
  return (
    <section
      id="about"
      className="noise relative overflow-hidden bg-ink py-24 text-white sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]" />
        <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-accent/20 blur-[140px]" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-accent/20 via-ink-2 to-ink-2 p-8 sm:p-12">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/25 blur-[100px]" />
              <div className="relative">
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-lilac">
                  The parent brand
                </span>
                <p className="mt-5 font-display text-5xl font-medium tracking-tight text-white sm:text-6xl">
                  TALVOREN
                </p>
                <p className="mt-5 max-w-sm font-display text-xl italic leading-relaxed text-lilac">
                  {BRAND.tagline}
                </p>
                <div className="mt-8 h-px w-24 bg-gradient-to-r from-gold to-transparent" />
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              tone="dark"
              align="left"
              eyebrow="About TALVOREN"
              title={
                <>
                  One brand. Many ways to{" "}
                  <em className="italic text-lilac">learn, build and grow.</em>
                </>
              }
              sub={BRAND.positioning}
            />
            <Reveal delay={180}>
              <a
                href="#digital-products"
                className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-lilac"
              >
                Explore the marketplace
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {VALUES.map((value, index) => (
            <Reveal key={value.title} delay={index * 80}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <value.icon className="size-5 text-gold" strokeWidth={1.8} />
                <h3 className="mt-4 text-base font-semibold text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">
                  {value.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

interface Enquiry {
  name: string;
  email: string;
  interest: string;
  message: string;
  createdAt: number;
}

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [savedLocally, setSavedLocally] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const enquiry: Enquiry = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      interest: String(data.get("interest") ?? ""),
      message: String(data.get("message") ?? ""),
      createdAt: Date.now(),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem("talvoren-enquiries") ?? "[]"
      ) as Enquiry[];
      localStorage.setItem(
        "talvoren-enquiries",
        JSON.stringify([...existing, enquiry])
      );
      setSavedLocally(true);
    } catch {
      setSavedLocally(false);
    }

    setSubmitted(true);
    form.reset();
  };

  return (
    <section
      id="contact"
      className="noise relative overflow-hidden bg-paper py-24 text-ink sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]" />
        <div className="absolute -right-24 top-16 h-72 w-72 rounded-full bg-accent/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Contact"
              title={
                <>
                  Let's build something{" "}
                  <em className="italic text-accent">useful together.</em>
                </>
              }
              sub="Ask about a product, explore a business solution or discuss an affiliate partnership."
            />

            <Reveal delay={180}>
              <div className="mt-8 space-y-3">
                <div className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                    <Mail className="size-4.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">Product enquiries</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink/50">
                      For existing orders, use the support details on your
                      Paystack receipt.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                    <MessageSquare className="size-4.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">Partnerships</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink/50">
                      Affiliate partners and businesses can use the enquiry form.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-[0_30px_80px_-40px_rgba(10,9,16,0.3)] sm:p-8">
              {submitted ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="grid size-14 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                    <Check className="size-6" strokeWidth={2.5} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-medium text-ink">
                    Thank you for reaching out
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/55">
                    {savedLocally
                      ? "Your enquiry has been saved on this device. This preview form is ready to connect to TALVOREN's email or CRM so messages can be delivered."
                      : "Your enquiry form is ready. This preview is not connected to an inbox yet, so no message was sent."}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full border border-ink/15 px-5 py-2.5 text-xs font-semibold text-ink/60 transition hover:bg-ink hover:text-white"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-ink/60">
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        required
                        placeholder="Full name"
                        className="w-full rounded-xl border border-ink/10 bg-paper px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-ink/30 focus:border-accent focus:ring-2 focus:ring-accent/15"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-ink/60">
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-ink/10 bg-paper px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-ink/30 focus:border-accent focus:ring-2 focus:ring-accent/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-interest" className="mb-1.5 block text-xs font-semibold text-ink/60">
                      I'm interested in
                    </label>
                    <select
                      id="contact-interest"
                      name="interest"
                      className="w-full rounded-xl border border-ink/10 bg-paper px-3.5 py-3 text-sm text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15"
                    >
                      <option>General enquiry</option>
                      <option>Digital product</option>
                      <option>Business solution</option>
                      <option>Affiliate partnership</option>
                      <option>Product support</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-ink/60">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us how we can help…"
                      className="w-full resize-none rounded-xl border border-ink/10 bg-paper px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-ink/30 focus:border-accent focus:ring-2 focus:ring-accent/15"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full px-6 py-3.5 text-sm"
                  >
                    Send enquiry
                    <Send className="size-4" />
                  </button>

                  <p className="text-center text-[10.5px] leading-relaxed text-ink/35">
                    Preview form: enquiries are saved on this device until an
                    email or CRM endpoint is connected.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
