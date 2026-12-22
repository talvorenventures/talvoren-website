import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Box,
  CalendarDays,
  ChevronDown,
  Heart,
  Home,
  LayoutTemplate,
  Library,
  Menu,
  MessageCircle,
  Palette,
  PlugZap,
  Search,
  TrendingUp,
  X,
} from "lucide-react";
import { cn } from "../utils/cn";
import { DashboardProvider, useDashboard, type ViewSpec } from "./DashboardContext";
import { CATEGORIES, TOOLS, getTool } from "./data/tools";
import { Home as HomeView } from "./views/Home";
import { ToolView } from "./views/ToolView";
import { CategoryView } from "./views/CategoryView";
import { PromptLibrary } from "./views/PromptLibrary";
import { CalendarView } from "./views/CalendarView";
import { TemplatesView } from "./views/TemplatesView";
import { Favorites } from "./views/Favorites";

/* ------------------------------ navigation data ----------------------------- */

const NAV: {
  group: string;
  items: { label: string; icon: typeof Home; view: ViewSpec }[];
}[] = [
  {
    group: "Workspace",
    items: [{ label: "Dashboard", icon: Home, view: { type: "home" } }],
  },
  {
    group: "Create",
    items: [
      { label: "Content", icon: Palette, view: { type: "category", id: "content" } },
      { label: "Marketing & Sales", icon: TrendingUp, view: { type: "category", id: "marketing" } },
      { label: "Customer Messages", icon: MessageCircle, view: { type: "category", id: "messages" } },
      { label: "AI Tools", icon: Bot, view: { type: "category", id: "ai-tools" } },
    ],
  },
  {
    group: "Library",
    items: [
      { label: "Templates", icon: LayoutTemplate, view: { type: "templates" } },
      { label: "Prompt Library", icon: Library, view: { type: "library" } },
      { label: "30-Day Content Calendar", icon: CalendarDays, view: { type: "calendar" } },
    ],
  },
  {
    group: "Saved",
    items: [{ label: "Favorites", icon: Heart, view: { type: "favorites" } }],
  },
];

function isActive(view: ViewSpec, target: ViewSpec): boolean {
  if (view.type === "tool") {
    const tool = getTool(view.toolId);
    if (target.type === "category") return target.id === tool.category;
    return false;
  }
  if (view.type !== target.type) return false;
  if (view.type === "category" && target.type === "category") return view.id === target.id;
  return true;
}

/* --------------------------------- header ----------------------------------- */

function HeaderSearch() {
  const { navigate } = useDashboard();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const results = TOOLS.filter((t) =>
    (t.name + " " + t.tagline + " " + CATEGORIES[t.category].label)
      .toLowerCase()
      .includes(q.trim().toLowerCase())
  ).slice(0, 6);

  const quick: { label: string; icon: typeof Library; view: ViewSpec }[] = [
    { label: "Prompt Library", icon: Library, view: { type: "library" } },
    { label: "30-Day Content Calendar", icon: CalendarDays, view: { type: "calendar" } },
    { label: "Templates", icon: LayoutTemplate, view: { type: "templates" } },
    { label: "Favorites", icon: Heart, view: { type: "favorites" } },
  ];

  const go = (view: ViewSpec) => {
    navigate(view);
    setOpen(false);
    setQ("");
  };

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 transition focus-within:border-accent/50 focus-within:bg-white/[0.08] sm:px-4">
        <Search className="size-4 shrink-0 text-white/35" />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 150)}
          placeholder="Search tools…"
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
        />
        {q && (
          <button onClick={() => setQ("")} aria-label="Clear search">
            <X className="size-3.5 text-white/30 hover:text-white/70" />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-ink-2 py-1.5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8)]">
          {q.trim() && results.length > 0
            ? results.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    onClick={() => go({ type: "tool", toolId: t.id })}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-white/5"
                  >
                    <span className="grid size-8 place-items-center rounded-lg bg-accent/10 text-lilac">
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-white">{t.name}</span>
                      <span className="block text-[11px] text-white/40">
                        {CATEGORIES[t.category].label}
                      </span>
                    </span>
                    <ArrowRight className="ml-auto size-3.5 shrink-0 text-white/25" />
                  </button>
                );
              })
            : q.trim()
              ? (
                  <p className="px-4 py-3 text-sm text-white/40">No tools match "{q}"</p>
                )
              : (
                  quick.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        onClick={() => go(item.view)}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-white/5"
                      >
                        <span className="grid size-8 place-items-center rounded-lg bg-white/5 text-white/60">
                          <Icon className="size-4" />
                        </span>
                        <span className="text-sm font-medium text-white/80">{item.label}</span>
                        <ArrowRight className="ml-auto size-3.5 shrink-0 text-white/25" />
                      </button>
                    );
                  })
                )}
        </div>
      )}
    </div>
  );
}

function ProfileMenu({ onExit }: { onExit: () => void }) {
  const { navigate, setAiModalOpen } = useDashboard();
  const [open, setOpen] = useState(false);

  const item =
    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/5 hover:text-white";

  return (
    <div className="relative shrink-0">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Account menu"
        className={cn(
          "flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-2 transition hover:bg-white/10",
          open && "bg-white/10"
        )}
      >
        <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-deep text-[11px] font-bold text-white">
          M
        </span>
        <ChevronDown
          className={cn("size-3.5 text-white/50 transition-transform duration-300", open && "rotate-180")}
        />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-white/10 bg-ink-2 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-3 border-b border-white/10 p-4">
              <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-deep text-xs font-bold text-white">
                M
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Business Owner</p>
                <p className="text-[11px] text-white/40">Lifetime plan</p>
              </div>
            </div>
            <div className="p-1.5">
              <button
                onClick={() => {
                  setOpen(false);
                  setAiModalOpen(true);
                }}
                className={item}
              >
                <PlugZap className="size-4 text-amber-300" />
                AI connection status
              </button>
              <button
                onClick={() => {
                  setOpen(false);
                  navigate({ type: "favorites" });
                }}
                className={item}
              >
                <Heart className="size-4 text-lilac" />
                My favorites
              </button>
              <button
                onClick={() => {
                  setOpen(false);
                  onExit();
                }}
                className={item}
              >
                <ArrowLeft className="size-4 text-white/50" />
                Back to website
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function DashHeader({
  onMenu,
  onExit,
}: {
  onMenu: () => void;
  onExit: () => void;
}) {
  const { navigate, setAiModalOpen } = useDashboard();

  return (
    <header className="fixed inset-x-0 top-0 z-[60] border-b border-white/10 bg-ink/85 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-2 px-3 sm:gap-3 sm:px-6">
        <button
          onClick={onMenu}
          aria-label="Open menu"
          className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 text-white/70 transition hover:bg-white/5 lg:hidden"
        >
          <Menu className="size-5" />
        </button>

        <button
          onClick={() => navigate({ type: "home" })}
          className="flex shrink-0 items-center gap-2.5"
          title="Dashboard"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-b from-accent to-accent-deep shadow-[0_6px_20px_-6px_rgba(124,92,255,0.9)]">
            <Box className="size-4.5 text-white" strokeWidth={2.2} />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-[13px] font-semibold tracking-tight text-white">
              TALVOREN
            </span>
            <span className="block text-[9.5px] font-medium uppercase tracking-[0.18em] text-white/40">
              Workspace
            </span>
          </span>
        </button>

        <div className="mx-1 w-full min-w-0 max-w-sm sm:mx-auto">
          <HeaderSearch />
        </div>

        <button
          onClick={() => setAiModalOpen(true)}
          className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1.5 text-[11px] font-semibold text-amber-300 transition hover:bg-amber-400/20 sm:px-3"
          title="AI generation status"
        >
          <span className="size-1.5 animate-pulse rounded-full bg-amber-400" />
          <span className="hidden md:inline">AI not connected</span>
          <PlugZap className="size-3.5 md:hidden" />
        </button>

        <ProfileMenu onExit={onExit} />
      </div>
    </header>
  );
}

/* --------------------------------- sidebar ---------------------------------- */

function SidebarNav({ onNavigate }: { onNavigate: () => void }) {
  const { view, navigate } = useDashboard();

  return (
    <nav className="space-y-6 p-4">
      {NAV.map((group) => (
        <div key={group.group}>
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/30">
            {group.group}
          </p>
          <div className="space-y-1">
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = isActive(view, item.view);
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    navigate(item.view);
                    onNavigate();
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                    active
                      ? "bg-accent/15 text-lilac"
                      : "text-white/55 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Icon className="size-4.5 shrink-0" strokeWidth={1.8} />
                  <span className="truncate">{item.label}</span>
                  {active && <span className="ml-auto size-1.5 shrink-0 rounded-full bg-accent" />}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function Sidebar({
  open,
  onClose,
  onExit,
}: {
  open: boolean;
  onClose: () => void;
  onExit: () => void;
}) {
  return (
    <>
      {/* desktop */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 overflow-y-auto border-r border-white/10 bg-ink-2/60 pt-20 lg:block">
        <SidebarNav onNavigate={() => undefined} />
        <div className="px-4 pb-6">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs font-semibold text-white">AI Business-in-a-Box</p>
            <p className="mt-1 text-[11px] leading-relaxed text-white/40">
              Lifetime access · 100% digital
            </p>
            <button
              onClick={onExit}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-[11px] font-semibold text-white/70 transition hover:bg-white/5 hover:text-white"
            >
              <ArrowLeft className="size-3.5" />
              Back to website
            </button>
          </div>
        </div>
      </aside>

      {/* mobile drawer */}
      <div className={cn("fixed inset-0 z-[55] lg:hidden", !open && "pointer-events-none")}>
        <div
          onClick={onClose}
          className={cn(
            "absolute inset-0 bg-ink/70 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0"
          )}
        />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 w-72 overflow-y-auto border-r border-white/10 bg-ink-2 transition-transform duration-300",
            open ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex items-center justify-between px-5 pb-2 pt-5">
            <span className="text-sm font-semibold text-white">Menu</span>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="grid size-9 place-items-center rounded-lg border border-white/10 text-white/70 transition hover:bg-white/5"
            >
              <X className="size-5" />
            </button>
          </div>
          <SidebarNav onNavigate={onClose} />
          <div className="px-4 pb-8">
            <button
              onClick={onExit}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 px-3 py-2.5 text-xs font-semibold text-white/70 transition hover:bg-white/5 hover:text-white"
            >
              <ArrowLeft className="size-3.5" />
              Back to website
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}

/* ------------------------------- ai status modal ----------------------------- */

function AIModal() {
  const { aiModalOpen, setAiModalOpen } = useDashboard();
  if (!aiModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center p-4">
      <div
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
        onClick={() => setAiModalOpen(false)}
      />
      <div className="noise relative w-full max-w-md rounded-3xl border border-white/10 bg-ink-2 p-6 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)] sm:p-8">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-amber-400/25 bg-amber-400/15">
            <PlugZap className="size-5 text-amber-300" />
          </span>
          <div>
            <p className="font-semibold text-white">AI generation status</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-amber-300">
              <span className="size-1.5 animate-pulse rounded-full bg-amber-400" />
              Not connected
            </p>
          </div>
          <button
            onClick={() => setAiModalOpen(false)}
            aria-label="Close"
            className="ml-auto grid size-8 place-items-center rounded-lg border border-white/10 text-white/50 transition hover:bg-white/5 hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-white/60">
          This workspace is a preview build. The complete interface is ready —
          connect an AI provider (OpenAI, Anthropic, Gemini or any compatible
          API) in{" "}
          <code className="rounded-md bg-white/10 px-1.5 py-0.5 text-[12px] text-lilac">
            src/dashboard/lib/ai.ts
          </code>{" "}
          to switch on one-click generation for every tool.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-white/60">
          Until then, every tool still builds your prompt from the form — copy
          it into ChatGPT, Claude or Gemini, then paste the result back and
          save it to your favorites.
        </p>

        <button
          onClick={() => setAiModalOpen(false)}
          className="btn-primary mt-6 w-full py-3 text-sm"
        >
          Got it
        </button>
      </div>
    </div>
  );
}

/* --------------------------------- shell ------------------------------------ */

function DashboardShell({ onExit }: { onExit: () => void }) {
  const { view, toast } = useDashboard();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="noise min-h-screen bg-ink text-white">
      <DashHeader onMenu={() => setDrawerOpen((v) => !v)} onExit={onExit} />
      <Sidebar open={drawerOpen} onClose={() => setDrawerOpen(false)} onExit={onExit} />

      <main className="pt-16 lg:pl-64">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
          {view.type === "home" && <HomeView />}
          {view.type === "tool" && <ToolView toolId={view.toolId} prefill={view.prefill} />}
          {view.type === "category" && <CategoryView id={view.id} />}
          {view.type === "library" && <PromptLibrary initialCategory={view.category} />}
          {view.type === "calendar" && <CalendarView />}
          {view.type === "templates" && <TemplatesView />}
          {view.type === "favorites" && <Favorites />}
        </div>
      </main>

      {/* toast */}
      <div
        className={cn(
          "fixed bottom-5 right-5 z-[70] flex items-center gap-2 rounded-full border border-white/10 bg-ink-2 px-4 py-3 text-sm font-medium text-white shadow-[0_16px_50px_-12px_rgba(0,0,0,0.8)] transition-all duration-300",
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <span className="grid size-5 place-items-center rounded-full bg-emerald-400/20">
          <svg
            viewBox="0 0 24 24"
            className="size-3 text-emerald-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        {toast ?? ""}
      </div>

      <AIModal />
    </div>
  );
}

export function Dashboard({ onExit }: { onExit: () => void }) {
  return (
    <DashboardProvider>
      <DashboardShell onExit={onExit} />
    </DashboardProvider>
  );
}
