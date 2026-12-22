import { useEffect, useState } from "react";
import { ArrowRight, Box, Menu, X } from "lucide-react";
import { cn } from "../utils/cn";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Digital Products", href: "#digital-products" },
  { label: "Affiliate Finds", href: "#affiliate-finds" },
  { label: "Business Solutions", href: "#business-solutions" },
  { label: "About TALVOREN", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          "mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-5",
          scrolled || open
            ? "border-white/10 bg-ink/85 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        )}
      >
        <a
          href="#home"
          className="group flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-accent to-accent-deep shadow-[0_6px_20px_-6px_rgba(124,92,255,0.9)] transition-transform duration-300 group-hover:scale-105">
            <Box className="size-4.5 text-white" strokeWidth={2.2} />
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold tracking-tight text-white">
              TALVOREN
            </span>
            <span className="block text-[9.5px] font-medium uppercase tracking-[0.18em] text-white/40">
              Digital products
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-[13px] font-medium text-white/60 transition hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://paystack.com/buy/ai-business-in-a-box-medmdr"
            className="btn-primary hidden px-5 py-2.5 text-[13px] sm:inline-flex"
          >
            Get Access
            <ArrowRight className="size-3.5" />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border transition-all duration-300 lg:hidden",
          open
            ? "max-h-[420px] border-white/10 bg-ink/95 opacity-100 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
            : "max-h-0 border-transparent opacity-0"
        )}
      >
        <nav className="flex flex-col p-3">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://paystack.com/buy/ai-business-in-a-box-medmdr"
            className="btn-primary mt-2 px-5 py-3.5 text-sm"
          >
            Get Access
            <ArrowRight className="size-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}
