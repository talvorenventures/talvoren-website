import type { Tool } from "../data/tools";

/**
 * AI service layer.
 *
 * The dashboard UI is complete and ready — this module is the single place
 * where an AI provider gets connected. Until then, every tool honestly
 * reports that generation is not connected, while still assembling the
 * user's prompt so it can be copied into any AI tool manually.
 */

export class AINotConnectedError extends Error {
  constructor() {
    super("No AI provider is connected yet.");
    this.name = "AINotConnectedError";
  }
}

export interface AIRequest {
  tool: Tool;
  fields: Record<string, string>;
  prompt: string;
}

export interface AIResponse {
  text: string;
}

/** Whether an AI provider is wired up in this build. */
export const AI_CONNECTED = false;

/** Assemble the final prompt from a tool's template + the user's form values. */
export function buildPrompt(tool: Tool, fields: Record<string, string>): string {
  let prompt = tool.promptTemplate;
  for (const field of tool.fields) {
    const value = fields[field.id]?.trim();
    prompt = prompt.split(`{${field.id}}`).join(value ? value : `[${field.label}]`);
  }
  return prompt;
}

export async function generateContent(request: AIRequest): Promise<AIResponse> {
  if (!AI_CONNECTED) {
    throw new AINotConnectedError();
  }

  void request; // used by connected providers below

  // ── Connect your AI provider here ──────────────────────────────────
  // Example (OpenAI-compatible endpoint):
  //
  // const res = await fetch("https://api.openai.com/v1/chat/completions", {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //     Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
  //   },
  //   body: JSON.stringify({
  //     model: "gpt-4o-mini",
  //     messages: [
  //       {
  //         role: "system",
  //         content:
  //           "You are an expert small-business marketing assistant. Write clear, ready-to-use content.",
  //       },
  //       { role: "user", content: request.prompt },
  //     ],
  //   }),
  // });
  // if (!res.ok) throw new Error("AI request failed");
  // const data = await res.json();
  // return { text: data.choices[0].message.content };
  //
  // ─────────────────────────────────────────────────────────────────────

  throw new Error("AI provider not implemented.");
}
