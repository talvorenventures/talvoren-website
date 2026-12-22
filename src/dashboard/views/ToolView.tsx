import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Bookmark,
  Check,
  Copy,
  FileText,
  Loader2,
  PenLine,
  PlugZap,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { cn } from "../../utils/cn";
import { CATEGORIES, getTool, type ToolField } from "../data/tools";
import { AINotConnectedError, buildPrompt, generateContent } from "../lib/ai";
import { useDashboard } from "../DashboardContext";
import { copyText } from "../components/ui";

type Mode = "idle" | "generating" | "notice" | "edit" | "view";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-ink/60 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-accent/60 focus:ring-2 focus:ring-accent/20";

function Field({
  field,
  value,
  onChange,
}: {
  field: ToolField;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className={field.type === "textarea" ? "sm:col-span-2" : undefined}>
      <label className="mb-1.5 block text-xs font-medium text-white/55">
        {field.label}
        {field.optional && (
          <span className="ml-1.5 font-normal text-white/30">(optional)</span>
        )}
      </label>

      {field.type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          rows={field.rows ?? 3}
          className={cn(inputClass, "resize-none")}
        />
      ) : field.type === "select" ? (
        <div className="relative">
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={cn(inputClass, "appearance-none pr-9")}
          >
            {(field.options ?? []).map((o) => (
              <option key={o} value={o} className="bg-ink-2 text-white">
                {o}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-white/35"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          className={inputClass}
        />
      )}
    </div>
  );
}

function StatusBadge({ mode }: { mode: Mode }) {
  if (mode === "generating")
    return (
      <span className="flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-lilac">
        <Loader2 className="size-3 animate-spin" />
        Working
      </span>
    );
  if (mode === "notice")
    return (
      <span className="flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
        <span className="size-1.5 animate-pulse rounded-full bg-amber-400" />
        AI not connected
      </span>
    );
  if (mode === "edit")
    return (
      <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-sky-300">
        Editing
      </span>
    );
  if (mode === "view")
    return (
      <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
        <Check className="size-3" strokeWidth={3} />
        Ready
      </span>
    );
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/40">
      Empty
    </span>
  );
}

export function ToolView({
  toolId,
  prefill,
}: {
  toolId: string;
  prefill?: Record<string, string>;
}) {
  const { navigate, saveItem, setAiModalOpen } = useDashboard();
  const tool = getTool(toolId);
  const [values, setValues] = useState<Record<string, string>>({});
  const [mode, setMode] = useState<Mode>("idle");
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const defaults: Record<string, string> = {};
    for (const f of tool.fields) {
      if (f.type === "select" && f.options?.length) defaults[f.id] = f.options[0];
    }
    setValues({ ...defaults, ...(prefill ?? {}) });
    setMode("idle");
    setResult("");
    setSaved(false);
  }, [toolId, prefill, tool.fields]);

  const prompt = useMemo(() => buildPrompt(tool, values), [tool, values]);

  const handleGenerate = async () => {
    setMode("generating");
    try {
      const res = await generateContent({ tool, fields: values, prompt });
      setResult(res.text);
      setMode("view");
    } catch (err) {
      // AI is not connected in this build — fall back to the assembled
      // prompt so the user can run it manually in any AI tool.
      if (!(err instanceof AINotConnectedError)) {
        // A connected provider failed — surface the assembled prompt anyway.
        void err;
      }
      setResult(prompt);
      setMode("notice");
    }
  };

  const handleCopy = async () => {
    await copyText(result);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleSave = () => {
    if (!result.trim()) return;
    saveItem({
      kind: "output",
      title: `${tool.name} — result`,
      source: CATEGORIES[tool.category].label,
      content: result,
      toolId: tool.id,
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  const Icon = tool.icon;
  const hasResult = mode === "notice" || mode === "edit" || mode === "view";

  return (
    <div>
      {/* back */}
      <button
        onClick={() => navigate({ type: "category", id: tool.category })}
        className="flex items-center gap-1.5 text-sm font-medium text-white/50 transition hover:text-white"
      >
        <ArrowLeft className="size-4" />
        {CATEGORIES[tool.category].label}
      </button>

      {/* tool header */}
      <div className="mt-5 flex flex-col gap-5 rounded-3xl border border-white/10 bg-gradient-to-br from-accent/12 to-transparent p-6 sm:flex-row sm:items-center">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-accent/30 bg-accent/15 text-lilac">
          <Icon className="size-6" strokeWidth={1.7} />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-2xl font-medium tracking-tight text-white">
              {tool.name}
            </h1>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10.5px] font-medium text-white/45">
              {CATEGORIES[tool.category].label}
            </span>
          </div>
          <p className="mt-1 text-sm text-white/50 sm:text-[15px]">{tool.tagline}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        {/* form */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-white">Tell us what you need</h2>
          <p className="mt-1 text-xs leading-relaxed text-white/40">
            The more specific your details, the better the result.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {tool.fields.map((f) => (
              <Field
                key={f.id}
                field={f}
                value={values[f.id] ?? ""}
                onChange={(v) => setValues((prev) => ({ ...prev, [f.id]: v }))}
              />
            ))}
          </div>

          <button
            onClick={handleGenerate}
            disabled={mode === "generating"}
            className="btn-primary mt-6 w-full px-6 py-3.5 text-sm disabled:cursor-not-allowed disabled:opacity-60"
          >
            {mode === "generating" ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Sparkles className="size-4" />
            )}
            {mode === "generating" ? "Generating…" : "Generate"}
          </button>
        </div>

        {/* output */}
        <div className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] lg:sticky lg:top-24">
          <div className="flex items-center gap-2.5 border-b border-white/10 px-5 py-4">
            <FileText className="size-4 text-lilac" />
            <p className="text-sm font-semibold text-white">Output</p>
            <span className="ml-auto">
              <StatusBadge mode={mode} />
            </span>
          </div>

          <div className="min-h-[280px] flex-1 p-5">
            {mode === "idle" && (
              <div className="flex h-full min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed border-white/15 p-6 text-center">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent/10 text-lilac">
                  <Icon className="size-5" strokeWidth={1.7} />
                </span>
                <p className="mt-4 text-sm font-medium text-white/60">
                  Your result will appear here
                </p>
                <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-white/35">
                  {tool.outputHint}
                </p>
              </div>
            )}

            {mode === "notice" && (
              <div>
                <div className="rounded-xl border border-amber-400/25 bg-amber-400/10 p-4">
                  <div className="flex items-start gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-amber-400/15">
                      <PlugZap className="size-4.5 text-amber-300" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-amber-200">
                        AI generation isn't connected yet
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-amber-200/70">
                        This is a preview build — the interface is ready for an
                        AI API. Meanwhile, your prompt is assembled below: copy
                        it into ChatGPT, Claude or Gemini, then paste the result
                        back here and save it.
                      </p>
                      <button
                        onClick={() => setAiModalOpen(true)}
                        className="mt-2 text-xs font-semibold text-amber-300 underline underline-offset-2 hover:text-amber-200"
                      >
                        How to connect
                      </button>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/40">
                  Your prompt
                </p>
                <div className="mt-2 rounded-xl border border-white/10 bg-ink/70 p-4 text-[13px] leading-relaxed text-white/75">
                  <span className="whitespace-pre-wrap">{prompt}</span>
                </div>
              </div>
            )}

            {mode === "edit" && (
              <div>
                <p className="mb-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/40">
                  Write or paste your content
                </p>
                <textarea
                  value={result}
                  onChange={(e) => setResult(e.target.value)}
                  rows={12}
                  placeholder="Write here, or paste the result from your AI tool…"
                  className={cn(inputClass, "min-h-[240px] resize-none leading-relaxed")}
                />
                <p className="mt-2 text-[11px] text-white/35">
                  Your edits are kept when you copy or save.
                </p>
              </div>
            )}

            {mode === "view" && (
              <div className="whitespace-pre-wrap text-sm leading-relaxed text-white/80">
                {result}
              </div>
            )}
          </div>

          {hasResult && (
            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-5 py-4">
              <button
                onClick={handleCopy}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white/70 transition hover:bg-white/10 hover:text-white",
                  copied && "border-emerald-400/30 text-emerald-300"
                )}
              >
                {copied ? <Check className="size-3.5" strokeWidth={3} /> : <Copy className="size-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>

              <button
                onClick={handleGenerate}
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <RefreshCw className="size-3.5" />
                Regenerate
              </button>

              <button
                onClick={() => setMode(mode === "edit" ? "view" : "edit")}
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <PenLine className="size-3.5" />
                {mode === "edit" ? "Done editing" : "Edit"}
              </button>

              <button
                onClick={handleSave}
                className={cn(
                  "ml-auto flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition",
                  saved
                    ? "bg-emerald-400/15 text-emerald-300"
                    : "bg-accent/20 text-lilac hover:bg-accent/30"
                )}
              >
                {saved ? <Check className="size-3.5" strokeWidth={3} /> : <Bookmark className="size-3.5" />}
                {saved ? "Saved" : "Save"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
