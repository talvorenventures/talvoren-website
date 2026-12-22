export interface TemplateDef {
  id: string;
  name: string;
  category: string;
  desc: string;
  kicker: string;
  headline: string;
  subline: string;
  badge?: string;
  gradient: string;
  dark?: boolean;
}

export const TEMPLATE_CATEGORIES = [
  "Promotions",
  "Products",
  "Social proof",
  "Educational",
  "Announcements",
];

export const TEMPLATES: TemplateDef[] = [
  {
    id: "t1",
    name: "Flash Sale Announcement",
    category: "Promotions",
    desc: "A bold promo layout for 24-hour offers and limited-time discounts.",
    kicker: "Limited time",
    headline: "FLASH SALE",
    subline: "24 hours only — up to 50% off",
    badge: "Shop now",
    gradient: "from-violet-500 to-indigo-700",
  },
  {
    id: "t2",
    name: "New Arrivals",
    category: "Products",
    desc: "Announce fresh stock with a warm, product-forward layout.",
    kicker: "Just landed",
    headline: "NEW IN",
    subline: "fresh finds every friday",
    gradient: "from-amber-100 to-amber-300",
    dark: true,
  },
  {
    id: "t3",
    name: "Customer Review",
    category: "Social proof",
    desc: "Turn a great review into a striking social proof post.",
    kicker: "Real reviews",
    headline: "CUSTOMER LOVE",
    subline: "what customers are saying",
    badge: "5 stars",
    gradient: "from-ink-3 to-ink",
  },
  {
    id: "t4",
    name: "How-To Guide",
    category: "Educational",
    desc: "Teach something useful with a clean, save-worthy layout.",
    kicker: "Tutorial",
    headline: "HOW TO STYLE IT",
    subline: "3 easy ways, 1 minute",
    gradient: "from-emerald-100 to-teal-200",
    dark: true,
  },
  {
    id: "t5",
    name: "Giveaway Post",
    category: "Promotions",
    desc: "Run a giveaway that gets tags, shares and new followers.",
    kicker: "Giveaway",
    headline: "TAG & WIN",
    subline: "tag a friend to enter",
    badge: "Enter now",
    gradient: "from-rose-400 to-pink-600",
  },
  {
    id: "t6",
    name: "Testimonial",
    category: "Social proof",
    desc: "Feature a customer quote with an elegant, trustworthy feel.",
    kicker: "5-star review",
    headline: "THE BEST QUALITY",
    subline: "— verified customer",
    gradient: "from-indigo-400 to-violet-600",
  },
  {
    id: "t7",
    name: "Grand Opening",
    category: "Announcements",
    desc: "Announce a launch or opening with maximum excitement.",
    kicker: "We're open",
    headline: "GRAND OPENING",
    subline: "join us this saturday",
    gradient: "from-fuchsia-500 to-purple-700",
  },
  {
    id: "t8",
    name: "Menu Special",
    category: "Products",
    desc: "Highlight today's special for restaurants and cafés.",
    kicker: "Today only",
    headline: "CHEF'S SPECIAL",
    subline: "ask when you order",
    gradient: "from-orange-300 to-rose-400",
    dark: true,
  },
  {
    id: "t9",
    name: "Style Tips",
    category: "Educational",
    desc: "Share quick tips your audience will want to save.",
    kicker: "Style guide",
    headline: "3 EASY TIPS",
    subline: "look great every day",
    gradient: "from-sky-200 to-cyan-300",
    dark: true,
  },
  {
    id: "t10",
    name: "Thank You Milestone",
    category: "Announcements",
    desc: "Celebrate a milestone and thank your customers.",
    kicker: "Milestone",
    headline: "THANK YOU",
    subline: "10,000 orders and counting",
    gradient: "from-amber-400 to-yellow-600",
  },
];
