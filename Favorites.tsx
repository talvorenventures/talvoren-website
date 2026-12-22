import { Heart, LayoutTemplate, Sparkles, Trash2 } from "lucide-react";
import { getTool } from "../data/tools";
import { useDashboard } from "../DashboardContext";
import { CopyButton, ViewHeader } from "../components/ui";

export function Favorites() {
  const { favorites, removeFavorite, navigate } = useDashboard();

  return (
    <div>
      <ViewHeader
        icon={Heart}
        title="Favorites"
        sub="Everything you've saved — generated results, written content and templates."
        badge={`${favorites.length} ${favorites.length === 1 ? "item" : "items"}`}
      />

      {favorites.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-white/15 px-6 py-16 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-accent/10 text-lilac">
            <Heart className="size-6" strokeWidth={1.6} />
          </span>
          <p className="mt-5 font-display text-xl font-medium text-white">
            Nothing saved yet
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/45">
            Open any AI tool, generate or write your content, and tap{" "}
            <span className="font-semibold text-white/70">Save</span> to keep it
            here. Templates can be saved the same way.
          </p>
          <button
            onClick={() => navigate({ type: "home" })}
            className="btn-primary mt-6 px-6 py-3 text-sm"
          >
            <Sparkles className="size-4" />
            Browse tools
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {favorites.map((f) => {
            const tool = f.kind === "output" && f.toolId ? getTool(f.toolId) : null;
            const Icon =
              f.kind === "output" && tool
                ? tool.icon
                : f.kind === "template"
                  ? LayoutTemplate
                  : Sparkles;
            return (
              <div
                key={f.id}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-start"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-lilac">
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-white">{f.title}</p>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold text-white/45">
                      {f.source}
                    </span>
                    <span className="text-[11px] text-white/30">
                      {new Date(f.createdAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-[13px] leading-relaxed text-white/55">
                    {f.content}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <CopyButton text={f.content} />
                  <button
                    onClick={() => removeFavorite(f.id)}
                    aria-label="Remove from favorites"
                    className="grid size-8 place-items-center rounded-lg border border-white/10 text-white/40 transition hover:border-rose-400/40 hover:bg-rose-400/10 hover:text-rose-300"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
