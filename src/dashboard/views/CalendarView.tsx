import { useState } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
import { cn } from "../../utils/cn";
import { CALENDAR_DAYS, DAY_TYPES, type CalendarDay, type DayType } from "../data/calendar";
import { useDashboard } from "../DashboardContext";
import { CopyButton, ViewHeader } from "../components/ui";

export function CalendarView() {
  const { navigate } = useDashboard();
  const [selected, setSelected] = useState<CalendarDay>(CALENDAR_DAYS[0]);

  const legend: DayType[] = ["Reel", "Post", "Story", "Promo", "Educational"];

  return (
    <div>
      <ViewHeader
        icon={CalendarDays}
        title="30-Day Content Calendar"
        sub="A full month of daily content ideas — tap any day to see the caption and CTA."
        badge="30 days"
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_330px] lg:items-start">
        {/* grid */}
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {legend.map((t) => (
              <span key={t} className="flex items-center gap-1.5 text-[11px] font-medium text-white/45">
                <span className={cn("size-1.5 rounded-full", DAY_TYPES[t].dot)} />
                {t}
              </span>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1.5 sm:gap-2">
            {CALENDAR_DAYS.map((d) => {
              const active = selected.day === d.day;
              return (
                <button
                  key={d.day}
                  onClick={() => setSelected(d)}
                  className={cn(
                    "rounded-xl border p-2 text-left transition-all duration-200 sm:p-2.5",
                    active
                      ? "border-accent/60 bg-accent/10 shadow-[0_8px_30px_-10px_rgba(124,92,255,0.5)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                  )}
                >
                  <p
                    className={cn(
                      "text-[9px] font-bold uppercase tracking-wider",
                      active ? "text-accent" : "text-white/30"
                    )}
                  >
                    Day {d.day}
                  </p>
                  <p className="mt-1 hidden text-[11px] font-medium leading-snug text-white/70 line-clamp-2 sm:block">
                    {d.title}
                  </p>
                  <span className={cn("mt-1.5 block size-1.5 rounded-full", DAY_TYPES[d.type].dot)} />
                </button>
              );
            })}
          </div>
        </div>

        {/* selected day */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:sticky lg:top-24">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider",
                DAY_TYPES[selected.type].chip
              )}
            >
              {selected.type}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/35">
              Day {selected.day} of 30
            </span>
          </div>

          <h2 className="mt-3 font-display text-xl font-medium tracking-tight text-white">
            {selected.title}
          </h2>

          <p className="mt-4 text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/40">
            Caption idea
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-white/70">
            "{selected.caption}"
          </p>

          <p className="mt-4 text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/40">
            Call to action
          </p>
          <span className="mt-1.5 inline-flex rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-white">
            {selected.cta}
          </span>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <CopyButton text={`Day ${selected.day} — ${selected.title}\n\nCaption: ${selected.caption}\nCTA: ${selected.cta}`} label="Copy day" />
            <button
              onClick={() =>
                navigate({
                  type: "tool",
                  toolId: "social-post",
                  prefill: {
                    details: `Content idea from my 30-day calendar (Day ${selected.day}): ${selected.title}. Caption angle: ${selected.caption}. CTA: ${selected.cta}.`,
                  },
                })
              }
              className="flex items-center gap-1.5 rounded-lg bg-accent/20 px-3.5 py-2 text-xs font-semibold text-lilac transition hover:bg-accent/30"
            >
              Use this idea
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
