import {
  ArrowUpRight,
  CalendarDays,
  Library,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { CATEGORIES, TOOLS, type CategoryId } from "../data/tools";
import { useDashboard } from "../DashboardContext";
import { ToolCard, ViewHeader } from "../components/ui";

function RelatedCard({
  icon: Icon,
  title,
  desc,
  onClick,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-white/[0.05]"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-lilac transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
        <Icon className="size-5" strokeWidth={1.8} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold text-white">{title}</span>
        <span className="mt-0.5 block text-[12.5px] text-white/45">{desc}</span>
      </span>
      <ArrowUpRight className="size-4 shrink-0 text-white/20 transition-colors group-hover:text-accent" />
    </button>
  );
}

export function CategoryView({ id }: { id: CategoryId }) {
  const { navigate } = useDashboard();
  const cat = CATEGORIES[id] ?? CATEGORIES.content;
  const tools = id === "ai-tools" ? TOOLS : TOOLS.filter((t) => t.category === id);

  return (
    <div>
      <ViewHeader
        icon={cat.icon}
        title={cat.label}
        sub={cat.description}
        badge={`${tools.length} ${tools.length === 1 ? "tool" : "tools"}`}
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tools.map((t) => (
          <ToolCard key={t.id} tool={t} />
        ))}
      </div>

      {/* related shortcuts */}
      {(id === "content" || id === "messages" || id === "marketing") && (
        <>
          <h2 className="mt-10 font-display text-xl font-medium tracking-tight text-white">
            You might also need
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {id === "content" && (
              <RelatedCard
                icon={CalendarDays}
                title="30-Day Content Calendar"
                desc="Prefer a ready-made plan? Start with 30 days of ideas."
                onClick={() => navigate({ type: "calendar" })}
              />
            )}
            {id === "messages" && (
              <RelatedCard
                icon={Library}
                title="Customer service prompts"
                desc="More reply templates in the Prompt Library."
                onClick={() => navigate({ type: "library", category: "Customer service" })}
              />
            )}
            {id === "marketing" && (
              <RelatedCard
                icon={Library}
                title="Sales prompts"
                desc="Follow-up, objection-handling and description prompts."
                onClick={() => navigate({ type: "library", category: "Sales" })}
              />
            )}
            <RelatedCard
              icon={TrendingUp}
              title="Prompt Library"
              desc="Browse all 200+ prompts by category."
              onClick={() => navigate({ type: "library" })}
            />
          </div>
        </>
      )}
    </div>
  );
}
