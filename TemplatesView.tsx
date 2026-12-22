import { useMemo, useState } from "react";
import { Check, Heart, LayoutTemplate, Star, X } from "lucide-react";
import { cn } from "../../utils/cn";
import { TEMPLATES, TEMPLATE_CATEGORIES, type TemplateDef } from "../data/templates";
import { useDashboard } from "../DashboardContext";
import { ViewHeader } from "../components/ui";

function TemplateDesign({
  t,
  className,
}: {
  t: TemplateDef;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex aspect-[4/5] flex-col overflow-hidden rounded-xl p-4 sm:p-5",
        t.dark ? "text-ink" : "text-white",
        `bg-gradient-to-br ${t.gradient}`,
        className
      )}
    >
      {t.badge && (
        <span
          className={cn(
            "absolute right-3 top-3 rounded-full px-2.5 py-1 text-[8px] font-bold uppercase tracking-wide",
            t.dark ? "bg-ink/15" : "bg-white/25"
          )}
        >
          {t.badge}
        </span>
      )}
      <p className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-70">
        {t.kicker}
      </p>
      <p className="mt-1.5 text-xl font-black leading-tight sm:text-2xl">
        {t.headline}
      </p>
      <p className="mt-1.5 text-[10px] font-medium opacity-75 sm:text-[11px]">
        {t.subline}
      </p>
      <div className="mt-auto flex items-center gap-1">
        <Star className={cn("size-3", t.dark ? "fill-ink/40 text-ink/40" : "fill-white/50 text-white/50")} />
        <Star className={cn("size-3", t.dark ? "fill-ink/40 text-ink/40" : "fill-white/50 text-white/50")} />
        <Star className={cn("size-3", t.dark ? "fill-ink/40 text-ink/40" : "fill-white/50 text-white/50")} />
      </div>
    </div>
  );
}

export function TemplatesView() {
  const { saveItem, favorites } = useDashboard();
  const [cat, setCat] = useState("All");
  const [preview, setPreview] = useState<TemplateDef | null>(null);

  const list = useMemo(
    () => (cat === "All" ? TEMPLATES : TEMPLATES.filter((t) => t.category === cat)),
    [cat]
  );

  const isFavorite = (t: TemplateDef) =>
    favorites.some((f) => f.kind === "template" && f.title === t.name);

  return (
    <div>
      <ViewHeader
        icon={LayoutTemplate}
        title="Templates"
        sub="Editable social-media design templates — preview the styles, save your favorites."
        badge={`${list.length} templates`}
      />

      <div className="mt-6 flex flex-wrap gap-2">
        {["All", ...TEMPLATE_CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
              cat === c
                ? "border-accent/50 bg-accent/15 text-lilac"
                : "border-white/10 bg-white/[0.03] text-white/50 hover:bg-white/5 hover:text-white"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
        {list.map((t) => (
          <div
            key={t.id}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
          >
            <div className="relative p-2.5">
              <TemplateDesign t={t} />
              <button
                onClick={() => setPreview(t)}
                className="absolute inset-2.5 grid place-items-center rounded-xl bg-ink/65 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100"
              >
                <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink">
                  Preview
                </span>
              </button>
            </div>
            <div className="flex items-center gap-2 p-3.5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-white">{t.name}</p>
                <p className="text-[11px] text-white/40">{t.category}</p>
              </div>
              <button
                onClick={() =>
                  saveItem({
                    kind: "template",
                    title: t.name,
                    source: `Template · ${t.category}`,
                    content: t.desc,
                  })
                }
                aria-label="Save template"
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-lg border transition",
                  isFavorite(t)
                    ? "border-accent/50 bg-accent/20 text-lilac"
                    : "border-white/10 text-white/40 hover:bg-white/5 hover:text-white"
                )}
              >
                <Heart className={cn("size-4", isFavorite(t) && "fill-current")} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* preview modal */}
      {preview && (
        <div className="fixed inset-0 z-[80] grid place-items-center p-4">
          <div
            className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
            onClick={() => setPreview(null)}
          />
          <div className="noise relative w-full max-w-sm rounded-3xl border border-white/10 bg-ink-2 p-6 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)]">
            <button
              onClick={() => setPreview(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 grid size-8 place-items-center rounded-lg border border-white/10 bg-ink/60 text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" />
            </button>

            <TemplateDesign t={preview} />

            <h3 className="mt-5 font-display text-xl font-medium text-white">
              {preview.name}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-white/50">{preview.desc}</p>

            <div className="mt-5 flex items-center gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/50">
                {preview.category}
              </span>
              <button
                onClick={() =>
                  saveItem({
                    kind: "template",
                    title: preview.name,
                    source: `Template · ${preview.category}`,
                    content: preview.desc,
                  })
                }
                className={cn(
                  "ml-auto flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition",
                  isFavorite(preview)
                    ? "bg-emerald-400/15 text-emerald-300"
                    : "bg-accent/20 text-lilac hover:bg-accent/30"
                )}
              >
                {isFavorite(preview) ? (
                  <Check className="size-3.5" strokeWidth={3} />
                ) : (
                  <Heart className="size-3.5" />
                )}
                {isFavorite(preview) ? "Saved" : "Save to favorites"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
