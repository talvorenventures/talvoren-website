import { useState, type ComponentType } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { cn } from "../../utils/cn";
import { CATEGORIES, type Tool } from "../data/tools";
import { useDashboard } from "../DashboardContext";

export function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return fallbackCopy(text);
}

function fallbackCopy(text: string): Promise<void> {
  return new Promise((resolve) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    resolve();
  });
}

interface IconType {
  className?: string;
  strokeWidth?: number;
}

export function ViewHeader({
  icon: Icon,
  title,
  sub,
  badge,
}: {
  icon: ComponentType<IconType>;
  title: string;
  sub?: string;
  badge?: string;
}) {
  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-accent/25 bg-accent/10 text-lilac">
        <Icon className="size-5.5" strokeWidth={1.8} />
      </span>
      <div className="min-w-0">
        <h1 className="font-display text-2xl font-medium tracking-tight text-white sm:text-3xl">
          {title}
        </h1>
        {sub && <p className="mt-1 max-w-xl text-sm leading-relaxed text-white/50 sm:text-[15px]">{sub}</p>}
      </div>
      {badge && (
        <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold text-white/50 sm:ml-auto">
          {badge}
        </span>
      )}
    </div>
  );
}

export function ToolCard({ tool }: { tool: Tool }) {
  const { navigate } = useDashboard();
  const Icon = tool.icon;
  return (
    <button
      onClick={() => navigate({ type: "tool", toolId: tool.id })}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-white/[0.05] hover:shadow-[0_20px_50px_-20px_rgba(124,92,255,0.45)]"
    >
      <div className="flex items-start justify-between">
        <span className="grid size-11 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-lilac transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
          <Icon className="size-5" strokeWidth={1.8} />
        </span>
        <ArrowUpRight className="size-4 text-white/20 transition-colors duration-300 group-hover:text-accent" />
      </div>
      <p className="mt-4 text-[15px] font-semibold tracking-tight text-white">{tool.name}</p>
      <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-white/50">{tool.tagline}</p>
      <span className="mt-4 w-fit rounded-full border border-white/10 px-2.5 py-1 text-[10.5px] font-medium text-white/45">
        {CATEGORIES[tool.category].label}
      </span>
    </button>
  );
}

export function CopyButton({
  text,
  label = "Copy",
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handle = async () => {
    await copyText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      onClick={handle}
      className={cn(
        "flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/70 transition hover:bg-white/10 hover:text-white",
        copied && "border-emerald-400/30 text-emerald-300",
        className
      )}
    >
      {copied ? (
        <Check className="size-3.5" strokeWidth={3} />
      ) : (
        <Copy className="size-3.5" />
      )}
      {copied ? "Copied" : label}
    </button>
  );
}
