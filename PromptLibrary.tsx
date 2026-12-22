import { useEffect, useMemo, useState } from "react";
import { Library, Search } from "lucide-react";
import { cn } from "../../utils/cn";
import { PROMPTS, PROMPT_CATEGORIES } from "../data/prompts";
import { CopyButton, ViewHeader } from "../components/ui";

export function PromptLibrary({ initialCategory }: { initialCategory?: string }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState(initialCategory ?? "All");

  useEffect(() => {
    setCat(initialCategory ?? "All");
  }, [initialCategory]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROMPTS.filter(
      (p) =>
        (cat === "All" || p.category === cat) &&
        (p.title + " " + p.text).toLowerCase().includes(q)
    );
  }, [query, cat]);

  return (
    <div>
      <ViewHeader
        icon={Library}
        title="Prompt Library"
        sub="A sample of the 200+ copy-paste prompts included in the toolkit."
        badge={`${list.length} shown`}
      />

      {/* search + filters */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 transition focus-within:border-accent/50 sm:max-w-sm">
          <Search className="size-4 shrink-0 text-white/35" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search prompts…"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {["All", ...PROMPT_CATEGORIES].map((c) => (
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

      {/* prompts */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((p) => (
          <div
            key={p.id}
            className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.05]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-lilac">
                {p.category}
              </span>
              <CopyButton text={p.text} />
            </div>
            <p className="mt-3 text-sm font-semibold text-white">{p.title}</p>
            <p className="mt-2 flex-1 text-[13px] leading-relaxed text-white/50">{p.text}</p>
          </div>
        ))}
      </div>

      {list.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-white/15 p-10 text-center">
          <p className="text-sm font-medium text-white/50">
            No prompts match your search.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setCat("All");
            }}
            className="mt-3 text-xs font-semibold text-accent underline underline-offset-2"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
