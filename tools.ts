import type { LucideIcon } from "lucide-react";
import {
  BadgePercent,
  Bot,
  CalendarDays,
  Clapperboard,
  Lightbulb,
  Mail,
  Megaphone,
  MessageCircle,
  Palette,
  PenLine,
  Reply,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";

export type CategoryId = "content" | "marketing" | "messages" | "ai-tools";

export interface ToolField {
  id: string;
  label: string;
  type: "text" | "textarea" | "select";
  placeholder?: string;
  options?: string[];
  optional?: boolean;
  rows?: number;
}

export interface Tool {
  id: string;
  name: string;
  tagline: string;
  icon: LucideIcon;
  category: CategoryId;
  fields: ToolField[];
  promptTemplate: string;
  outputHint: string;
}

export const CATEGORIES: Record<
  CategoryId,
  { id: CategoryId; label: string; icon: LucideIcon; description: string }
> = {
  content: {
    id: "content",
    label: "Content",
    icon: Palette,
    description:
      "Plan, write and script your social content — posts, captions, videos and full calendars.",
  },
  marketing: {
    id: "marketing",
    label: "Marketing & Sales",
    icon: TrendingUp,
    description:
      "Offers, sales copy, emails and ideas that turn attention into revenue.",
  },
  messages: {
    id: "messages",
    label: "Customer Messages",
    icon: MessageCircle,
    description:
      "Reply to customers quickly, professionally, and in a way that gently sells.",
  },
  "ai-tools": {
    id: "ai-tools",
    label: "AI Tools",
    icon: Bot,
    description:
      "The complete AI toolbox — every generator in one place, plus your business assistant.",
  },
};

const TONES = ["Friendly", "Professional", "Playful", "Bold", "Luxury", "Urgent"];

const PLATFORMS = [
  "Instagram Post",
  "Instagram Story",
  "TikTok",
  "Facebook",
  "WhatsApp Status",
  "X (Twitter)",
  "LinkedIn",
];

export const TOOLS: Tool[] = [
  {
    id: "social-post",
    name: "Social Media Post Generator",
    tagline: "Complete posts for any platform, ready to publish.",
    icon: Megaphone,
    category: "content",
    outputHint:
      "Fill in the form and press Generate — your ready-to-publish post will appear here.",
    fields: [
      { id: "business", label: "Business name", type: "text", placeholder: "e.g. Maya's Fashion Store" },
      { id: "product", label: "Product / service", type: "text", placeholder: "What do you sell?" },
      { id: "audience", label: "Target audience", type: "text", placeholder: "e.g. Women 20–35 who love streetwear" },
      { id: "platform", label: "Platform", type: "select", options: PLATFORMS },
      { id: "goal", label: "Goal", type: "select", options: ["Brand awareness", "Engagement", "Sales & conversions", "Website traffic", "More followers"] },
      { id: "tone", label: "Tone", type: "select", options: TONES },
      { id: "details", label: "Extra details", type: "textarea", optional: true, rows: 3, placeholder: "Launch date, offer, season, anything else…" },
    ],
    promptTemplate:
      "Act as a social media expert for small businesses. Write a high-performing {platform} post for {business}, which sells {product}. The target audience is: {audience}. The main goal of the post is: {goal}. Write in a {tone} tone. Include a scroll-stopping first line, a short punchy body, and a clear call-to-action. Additional details: {details}",
  },
  {
    id: "caption",
    name: "Caption Generator",
    tagline: "Scroll-stopping captions with CTAs and hashtags.",
    icon: PenLine,
    category: "content",
    outputHint:
      "Five caption options in your tone, with your call-to-action and hashtags, will appear here.",
    fields: [
      { id: "business", label: "Business name", type: "text", placeholder: "e.g. Glow Skin Studio" },
      { id: "topic", label: "What's the post about?", type: "text", placeholder: "e.g. New summer dress just arrived" },
      { id: "platform", label: "Platform", type: "select", options: ["Instagram", "TikTok", "Facebook", "X (Twitter)"] },
      { id: "tone", label: "Tone", type: "select", options: TONES },
      { id: "hashtags", label: "Hashtags", type: "select", options: ["3 hashtags", "5 hashtags", "No hashtags"] },
      { id: "cta", label: "Call to action", type: "text", placeholder: "e.g. Shop the link in bio" },
    ],
    promptTemplate:
      "Act as a social media caption expert. Write 5 caption options for {business}. The post is about: {topic}. Platform: {platform}. Tone: {tone}. Each caption should hook the reader in the first line, stay under 100 words, and end with this call-to-action: {cta}. Include {hashtags}.",
  },
  {
    id: "reel-script",
    name: "Instagram & TikTok Script Generator",
    tagline: "Hooks, scenes and CTAs for short-form video.",
    icon: Clapperboard,
    category: "content",
    outputHint:
      "A complete scene-by-scene script with hook, voiceover and CTA will appear here.",
    fields: [
      { id: "business", label: "Business name", type: "text", placeholder: "e.g. Crumbs Bakery" },
      { id: "topic", label: "What's the video about?", type: "text", placeholder: "e.g. Packing a custom birthday cake order" },
      { id: "platform", label: "Platform", type: "select", options: ["Instagram Reels", "TikTok", "Both"] },
      { id: "length", label: "Length", type: "select", options: ["15 seconds", "30 seconds", "60 seconds"] },
      { id: "goal", label: "Goal", type: "select", options: ["Views & reach", "Saves & shares", "Sales"] },
      { id: "tone", label: "Tone", type: "select", options: TONES },
    ],
    promptTemplate:
      "Act as a short-form video scriptwriter. Write a {length} {platform} script for {business}. The video is about: {topic}. The main goal is: {goal}. Tone: {tone}. Structure the script with a 3-second hook, scene-by-scene visuals with voiceover lines, suggestions for on-screen text, and a strong call-to-action at the end.",
  },
  {
    id: "content-planner",
    name: "30-Day Content Planner",
    tagline: "A full month of post ideas, day by day.",
    icon: CalendarDays,
    category: "content",
    outputHint:
      "A full 30-day plan with topics, content types and CTAs will appear here.",
    fields: [
      { id: "business", label: "Business name", type: "text", placeholder: "e.g. Fit Fuel Kitchen" },
      { id: "niche", label: "Your niche or industry", type: "text", placeholder: "e.g. Beauty & skincare" },
      { id: "audience", label: "Target audience", type: "text", placeholder: "e.g. Busy professionals who meal-prep" },
      { id: "platforms", label: "Platforms", type: "select", options: ["Instagram", "TikTok", "Facebook", "A mix of platforms"] },
      { id: "focus", label: "Content focus", type: "textarea", rows: 3, placeholder: "e.g. New collection launch, building trust, education…" },
    ],
    promptTemplate:
      "Act as a content strategist for small businesses. Create a 30-day content calendar for {business}, a business in the {niche} space, targeting {audience}, posting on {platforms}. Content focus: {focus}. For each day include: the day number, the content type (post, reel, story, educational or promo), the topic, a one-line caption idea, and a call-to-action. Mix entertaining, educational and selling content.",
  },
  {
    id: "offer",
    name: "Marketing Offer Generator",
    tagline: "Promotions and offers that bring customers in.",
    icon: BadgePercent,
    category: "marketing",
    outputHint:
      "Three offer ideas with ready-to-post promotional messages will appear here.",
    fields: [
      { id: "business", label: "Business name", type: "text", placeholder: "e.g. Nova Nails" },
      { id: "product", label: "Product / service", type: "text", placeholder: "What does the offer apply to?" },
      { id: "offerType", label: "Offer type", type: "select", options: ["Discount", "Bundle deal", "Buy one get one", "Free shipping", "Limited-time offer", "Loyalty reward"] },
      { id: "audience", label: "Target audience", type: "text", placeholder: "Who is the offer for?" },
      { id: "tone", label: "Tone", type: "select", options: TONES },
    ],
    promptTemplate:
      "Act as a marketing strategist for small businesses. Create 3 {offerType} ideas for {business}, which sells {product} to {audience}. For each idea include: a catchy offer name, exactly what the customer gets, why it works for this audience, and a ready-to-post promotional message written in a {tone} tone.",
  },
  {
    id: "sales-copy",
    name: "Sales Copy Generator",
    tagline: "Product descriptions and sales pages that convert.",
    icon: ShoppingBag,
    category: "marketing",
    outputHint:
      "Persuasive sales copy built around your key benefit will appear here.",
    fields: [
      { id: "business", label: "Business name", type: "text", placeholder: "e.g. Urban Soles" },
      { id: "product", label: "Product / service", type: "text", placeholder: "What are you selling?" },
      { id: "benefit", label: "Key benefit or problem it solves", type: "textarea", rows: 3, placeholder: "e.g. Keeps food warm for 6 hours — perfect for long work days" },
      { id: "audience", label: "Target audience", type: "text", placeholder: "Who is this for?" },
      { id: "format", label: "Format", type: "select", options: ["Product description", "Landing page section", "Ad copy", "WhatsApp broadcast"] },
      { id: "tone", label: "Tone", type: "select", options: TONES },
    ],
    promptTemplate:
      "Act as a direct-response copywriter for small businesses. Write {format} for {product} from {business}. The key benefit is: {benefit}. Target audience: {audience}. Tone: {tone}. Focus on benefits over features, address the biggest objection the audience might have, and end with a clear call-to-action.",
  },
  {
    id: "customer-reply",
    name: "Customer Reply Generator",
    tagline: "Professional replies for any customer situation.",
    icon: Reply,
    category: "messages",
    outputHint:
      "A warm, professional reply you can copy and send will appear here.",
    fields: [
      { id: "business", label: "Business name", type: "text", placeholder: "e.g. Maya's Fashion Store" },
      { id: "message", label: "What did the customer say?", type: "textarea", rows: 4, placeholder: "Paste the customer's message here…" },
      { id: "goal", label: "Reply goal", type: "select", options: ["Answer a question", "Handle an objection", "Follow up on an order", "Win back an inactive customer", "Confirm a booking"] },
      { id: "platform", label: "Platform", type: "select", options: ["WhatsApp", "Instagram DM", "Facebook Messenger", "Email"] },
      { id: "tone", label: "Tone", type: "select", options: TONES },
    ],
    promptTemplate:
      "Act as a customer service expert for small businesses. Write a reply from {business} to this customer message on {platform}: \"{message}\". The goal of the reply: {goal}. Tone: {tone}. Keep it short and warm, answer clearly, and end with a next step that moves the customer toward buying.",
  },
  {
    id: "business-idea",
    name: "Business Idea Generator",
    tagline: "Fresh business ideas based on your skills.",
    icon: Lightbulb,
    category: "marketing",
    outputHint:
      "Five tailored business ideas with your first steps will appear here.",
    fields: [
      { id: "skills", label: "Your skills & interests", type: "textarea", rows: 3, placeholder: "e.g. Baking, graphic design, fashion, teaching…" },
      { id: "budget", label: "Start-up budget", type: "select", options: ["Under $100", "$100 – $500", "$500 – $2,000", "$2,000+"] },
      { id: "time", label: "Time available", type: "select", options: ["A few hours a week", "Evenings & weekends", "Full-time"] },
      { id: "goal", label: "Main goal", type: "select", options: ["Side income", "Full-time business", "Passive income"] },
    ],
    promptTemplate:
      "Act as a startup advisor for first-time entrepreneurs. Suggest 5 business ideas based on these skills and interests: {skills}. Start-up budget: {budget}. Time available: {time}. Main goal: {goal}. For each idea include: a name, what the business is, who the customer is, how it makes money, and the first 3 steps to start.",
  },
  {
    id: "email",
    name: "Marketing Email Generator",
    tagline: "Emails your customers actually open.",
    icon: Mail,
    category: "marketing",
    outputHint:
      "A complete email with subject lines, body and CTA will appear here.",
    fields: [
      { id: "business", label: "Business name", type: "text", placeholder: "e.g. Bloom & Co." },
      { id: "purpose", label: "Email purpose", type: "select", options: ["Welcome email", "Promotion", "Product launch", "Follow-up", "Monthly newsletter"] },
      { id: "offer", label: "Product or offer to feature", type: "text", placeholder: "e.g. 20% off all dresses this weekend" },
      { id: "audience", label: "Target audience", type: "text", placeholder: "Who receives this email?" },
      { id: "tone", label: "Tone", type: "select", options: TONES },
    ],
    promptTemplate:
      "Act as an email marketing expert for small businesses. Write a {purpose} for {business}. The email should feature this offer: {offer}. Audience: {audience}. Tone: {tone}. Include 3 subject line options, a preview text, a short skimmable body with one clear call-to-action button, and a P.S. line.",
  },
  {
    id: "assistant",
    name: "AI Business Assistant",
    tagline: "Ask anything about growing your business.",
    icon: Bot,
    category: "ai-tools",
    outputHint:
      "Clear, actionable advice for your question will appear here.",
    fields: [
      { id: "question", label: "What do you need help with?", type: "textarea", rows: 4, placeholder: "e.g. How do I get more customers with a small budget?" },
      { id: "business", label: "Your business name", type: "text", optional: true, placeholder: "e.g. Maya's Fashion Store" },
      { id: "type", label: "Your business type", type: "text", placeholder: "e.g. Online clothing store" },
    ],
    promptTemplate:
      "Act as a practical small-business consultant. My business: {business} ({type}). My question: {question}. Give clear, actionable advice in simple language, with specific steps I can take this week using free or low-cost tools.",
  },
];

export function getTool(id: string): Tool {
  return TOOLS.find((t) => t.id === id) ?? TOOLS[0];
}
