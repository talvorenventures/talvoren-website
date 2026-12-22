import {
  ArrowUpRight,
  CalendarDays,
  Hand,
  Heart,
  LayoutTemplate,
  Library,
  Sparkles,
} from "lucide-react";
import { useDashboard } from "../DashboardContext";
import { TOOLS } from "../data/tools";
import { ToolCard } from "../components/ui";

function Stat({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof Sparkles;
  value: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-lilac">
        <Icon className="size-4.5" strokeWidth={1.8} />
      </span>
      <div className="min-w-0">
        <p className="text-lg font-semibold leading-tight text-white">{value}</p>
        <p className="truncate text-[11.5px] font-medium text-white/45">{label}</p>
      </div>
    </div>
  );
}

function QuickCard({
  icon: Icon,
  title,
  desc,
  onClick,
}: {
  icon: typeof Library;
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
        <span className="mt-0.5 block truncate text-[12.5px] text-white/45">{desc}</span>
      </span>
      <ArrowUpRight className="size-4 shrink-0 text-white/20 transition-colors group-hover:text-accent" />
    </button>
  );
}

export function Home() {
  const { navigate, favorites } = useDashboard();

  return (
    <div>
      {/* greeting */}
      <div className="noise relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-accent/20 via-ink-2 to-ink-2 p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/25 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-accent/30 bg-accent/15">
            <Hand className="size-7 text-lilac" strokeWidth={1.6} />
          </span>
          <div>
            <h1 className="font-display text-2xl font-medium tracking-tight text-white sm:text-3xl">
              Welcome to AI Business-in-a-Box
            </h1>
            <p className="mt-1 text-white/55 sm:text-lg">What would you like to create today?</p>
          </div>
          <span className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/45 sm:ml-auto sm:block">
            Preview build
          </span>
        </div>
      </div>

      {/* stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={Sparkles} value="10" label="AI tools" />
        <Stat icon={Library} value="200+" label="Prompts in the library" />
        <Stat icon={CalendarDays} value="30" label="Days of content planned" />
        <Stat icon={Heart} value={String(favorites.length)} label="Saved items" />
      </div>

      {/* quick access */}
      <h2 className="mt-10 font-display text-xl font-medium tracking-tight text-white">
        Quick access
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <QuickCard
          icon={Library}
          title="Prompt Library"
          desc="Browse ready-to-use AI prompts"
          onClick={() => navigate({ type: "library" })}
        />
        <QuickCard
          icon={CalendarDays}
          title="30-Day Content Calendar"
          desc="A month of daily content ideas"
          onClick={() => navigate({ type: "calendar" })}
        />
        <QuickCard
          icon={LayoutTemplate}
          title="Templates"
          desc="Social media design templates"
          onClick={() => navigate({ type: "templates" })}
        />
      </div>

      {/* all tools */}
      <div className="mt-10 flex items-end justify-between gap-4">
        <h2 className="font-display text-xl font-medium tracking-tight text-white">
          All tools
        </h2>
        <span className="text-xs font-medium text-white/40">{TOOLS.length} tools</span>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {TOOLS.map((t) => (
          <ToolCard key={t.id} tool={t} />
        ))}
      </div>
    </div>
  );
}
