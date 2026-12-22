export interface PromptDef {
  id: string;
  title: string;
  category: string;
  text: string;
}

export const PROMPT_CATEGORIES = [
  "Content",
  "Captions",
  "Marketing",
  "Sales",
  "Customer service",
  "Business planning",
];

export const PROMPTS: PromptDef[] = [
  {
    id: "p1",
    title: "7-day content plan",
    category: "Content",
    text: "Create a 7-day content plan for my [business type]. For each day, give me the content type (post, reel, story or promo), the topic, and a one-line caption idea. My audience is [audience].",
  },
  {
    id: "p2",
    title: "Behind-the-scenes reel",
    category: "Content",
    text: "Write a 30-second Instagram Reels script showing behind the scenes of my [business type]. Include a 3-second hook, scene-by-scene shots, voiceover lines and a call-to-action.",
  },
  {
    id: "p3",
    title: "Educational post ideas",
    category: "Content",
    text: "Give me 10 educational post ideas about [topic] for my [business type] audience. Each idea should teach one useful thing and position me as an expert.",
  },
  {
    id: "p4",
    title: "Product launch captions",
    category: "Captions",
    text: "Write 5 Instagram captions to launch my new [product]. Tone: exciting and confident. Each caption should have a strong first line, a short benefit, and a call-to-action with 3 hashtags.",
  },
  {
    id: "p5",
    title: "Engagement captions",
    category: "Captions",
    text: "Write 5 caption ideas designed to get comments and shares for my [business type]. Include a question or opinion prompt in each one.",
  },
  {
    id: "p6",
    title: "Promotional captions",
    category: "Captions",
    text: "Write 5 captions for a [discount]% off promotion on [product], running for [time]. Make them feel urgent but not pushy. Include a clear call-to-action.",
  },
  {
    id: "p7",
    title: "Promotional offer ideas",
    category: "Marketing",
    text: "Suggest 5 promotional offer ideas for my [business type] that sells [product] to [audience]. For each: the offer, why it works, and a ready-to-post message.",
  },
  {
    id: "p8",
    title: "Seasonal campaign",
    category: "Marketing",
    text: "Create a 2-week marketing campaign for [season/event] for my [business type]. Include content ideas, offer ideas and a simple posting schedule.",
  },
  {
    id: "p9",
    title: "Collab pitch",
    category: "Marketing",
    text: "Write a short, friendly pitch to send to an influencer or brand for a collaboration with my [business type]. Keep it under 100 words.",
  },
  {
    id: "p10",
    title: "WhatsApp follow-up",
    category: "Sales",
    text: "Write a friendly WhatsApp follow-up message to a customer who asked about [product] three days ago but didn't buy. Give them a helpful reason to order today without being pushy.",
  },
  {
    id: "p11",
    title: "Objection handling",
    category: "Sales",
    text: "A customer says [price] is too expensive for [product]. Write 3 short, respectful replies that reframe the value and guide them to buy.",
  },
  {
    id: "p12",
    title: "Product description",
    category: "Sales",
    text: "Write a persuasive product description for [product]. Highlight the benefits for [audience], answer the top objection, and end with a call-to-action.",
  },
  {
    id: "p13",
    title: "Late delivery apology",
    category: "Customer service",
    text: "Write a polite, professional reply to a customer whose [product] order arrived late. Apologize sincerely, explain briefly, and offer a goodwill solution.",
  },
  {
    id: "p14",
    title: "Refund request reply",
    category: "Customer service",
    text: "Write a calm, professional reply to a customer requesting a refund for [product]. Acknowledge their frustration, explain the policy simply, and offer the best resolution.",
  },
  {
    id: "p15",
    title: "Order confirmation",
    category: "Customer service",
    text: "Write a warm order confirmation message for [product] with delivery in [time]. Include what happens next and how to contact me with questions.",
  },
  {
    id: "p16",
    title: "Monthly goals",
    category: "Business planning",
    text: "Act as a business coach. Help me set 3 realistic goals for my [business type] this month: one for sales, one for marketing, one for operations. Make them specific and measurable.",
  },
  {
    id: "p17",
    title: "Pricing check",
    category: "Business planning",
    text: "Act as a pricing strategist. Review my pricing: I sell [product] for [price] to [audience]. Suggest 3 ways to improve profitability without losing customers.",
  },
  {
    id: "p18",
    title: "Weekly review",
    category: "Business planning",
    text: "Act as a business coach. Ask me 5 questions to review my week in business — one for sales, one for marketing, one for customers, one for operations, and one for me. Wait for my answers after each question.",
  },
];
