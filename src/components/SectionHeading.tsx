import type { ReactNode } from "react";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  tone?: "dark" | "light";
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  tone = "light",
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <Reveal>
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em]",
            tone === "dark"
              ? "border-white/10 bg-white/5 text-lilac"
              : "border-ink/10 bg-white text-accent"
          )}
        >
          <span className="size-1.5 rounded-full bg-gold" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={80}>
        <h2
          className={cn(
            "mt-5 font-display text-3xl font-medium leading-[1.12] tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]",
            tone === "dark" ? "text-white" : "text-ink"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={160}>
          <p
            className={cn(
              "mt-4 text-base leading-relaxed sm:text-lg",
              tone === "dark" ? "text-white/55" : "text-ink/55"
            )}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}
