export interface DigitalCategory {
  id: string;
  label: string;
  description: string;
}

export interface DigitalProduct {
  id: string;
  name: string;
  creator: string;
  description: string;
  longDescription?: string;
  price: string;
  image: string;
  imageAlt: string;
  categories: string[];
  badge: string;
  features: string[];
  checkoutUrl?: string;
  layout: "box" | "book";
  coverTheme?: "dark" | "light";
  meta?: string;
}

export interface AffiliateCategory {
  id: string;
  label: string;
  description: string;
}

export interface AffiliateProduct {
  id: string;
  name: string;
  creator: string;
  description: string;
  price: string;
  image: string;
  imageAlt: string;
  category: string;
  network: string;
  url: string;
  badge: string;
  coverTheme?: "dark" | "light";
}

export const DIGITAL_CATEGORIES: DigitalCategory[] = [
  {
    id: "ai-tools",
    label: "AI Tools & Resources",
    description: "Practical AI prompts, toolkits and training for everyday business.",
  },
  {
    id: "business-toolkits",
    label: "Business Templates & Toolkits",
    description: "Ready-to-use systems for content, sales, marketing and operations.",
  },
  {
    id: "ebooks",
    label: "E-books & Learning",
    description: "Focused reads and educational resources for continuous growth.",
  },
  {
    id: "personal-development",
    label: "Personal Development",
    description: "Resources for better habits, discipline and personal effectiveness.",
  },
  {
    id: "women",
    label: "Women's Digital Products",
    description: "A dedicated space for products created for women.",
  },
  {
    id: "men",
    label: "Men's Digital Products",
    description: "A dedicated space for products created for men.",
  },
  {
    id: "children",
    label: "Children's Education",
    description: "Fun, age-appropriate learning and activity resources.",
  },
  {
    id: "lifestyle",
    label: "Lifestyle & Productivity",
    description: "Useful digital resources for work, life and everything in between.",
  },
];

export const DIGITAL_PRODUCTS: DigitalProduct[] = [
  {
    id: "ai-business-in-a-box",
    name: "AI Business-in-a-Box",
    creator: "TALVOREN",
    description:
      "A beginner-friendly digital toolkit containing 240+ AI prompts, business templates, a 30-day content calendar, WhatsApp sales tools, customer service resources and practical AI guides.",
    price: "₦3,500",
    image: "/images/box.png",
    imageAlt: "AI Business-in-a-Box — the complete digital toolkit for small businesses",
    categories: ["ai-tools", "business-toolkits"],
    badge: "Bestseller toolkit",
    features: [
      "240+ AI prompts",
      "30-day content calendar",
      "WhatsApp sales tools",
      "Canva templates",
      "AI mini training",
    ],
    checkoutUrl: "https://paystack.com/buy/ai-business-in-a-box-medmdr",
    layout: "box",
    meta: "Instant digital access",
  },
  {
    id: "the-power-of-self-discipline",
    name: "The Power of Self-Discipline",
    creator: "Raymond Blake",
    description:
      "A personal development book about building discipline, consistency and better habits.",
    price: "₦2,500",
    image: "/images/books/self-discipline-cover.jpg",
    imageAlt:
      "Illustrated cover of The Power of Self-Discipline by Raymond Blake, showing a mountain staircase toward a golden sunrise",
    categories: ["personal-development", "ebooks"],
    badge: "Personal development",
    features: ["Discipline", "Consistency", "Better habits"],
    checkoutUrl: "https://paystack.com/buy/the-power-of-self-discipline-ucikjr",
    layout: "book",
    coverTheme: "dark",
    meta: "E-book",
  },
  {
    id: "ultimate-brain-games-kids",
    name: "The Ultimate Brain Games & Activity Book for Kids",
    creator: "Raymond Blake",
    description:
      "100+ fun mazes, riddles, word searches, drawing challenges and puzzles for ages 6–8.",
    price: "₦2,000",
    image: "/images/books/kids-activity-cover.jpg",
    imageAlt:
      "Colorful illustrated cover of The Ultimate Brain Games & Activity Book for Kids by Raymond Blake",
    categories: ["children", "ebooks"],
    badge: "Ages 6–8",
    features: ["100+ activities", "Mazes & riddles", "Word searches", "Drawing challenges"],
    layout: "book",
    coverTheme: "light",
    meta: "Children's activity book",
    checkoutUrl: "https://paystack.com/buy/the-ultimate-brain-games--activity-book-for-kids-urkjtk",
  },
];

export const AFFILIATE_CATEGORIES: AffiliateCategory[] = [
  {
    id: "technology",
    label: "Technology & Electronics",
    description: "Useful gadgets, devices and everyday tech.",
  },
  {
    id: "home-living",
    label: "Home & Living",
    description: "Practical finds for a more comfortable home.",
  },
  {
    id: "fashion",
    label: "Fashion & Accessories",
    description: "Style, accessories and everyday wear.",
  },
  {
    id: "beauty",
    label: "Beauty & Personal Care",
    description: "Self-care and personal care essentials.",
  },
  {
    id: "business-office",
    label: "Business & Office Equipment",
    description: "Tools and equipment for better work.",
  },
  {
    id: "lifestyle",
    label: "Lifestyle & Everyday Products",
    description: "Useful products for daily life.",
  },
  {
    id: "training-education",
    label: "Training & Education",
    description: "Courses and programmes that build practical skills.",
  },
  {
    id: "other",
    label: "Other Useful Products",
    description: "A growing collection of carefully selected finds.",
  },
];

export const AFFILIATE_PRODUCTS: AffiliateProduct[] = [
  {
    id: "affiliate-marketing-for-beginners",
    name: "Affiliate Marketing for Beginners",
    creator: "Clement Udoh",
    description: "A beginner-friendly affiliate marketing training programme.",
    price: "₦10,000",
    image: "/images/affiliate/amb-cover.jpg",
    imageAlt:
      "Digital cover artwork for Affiliate Marketing for Beginners by Clement Udoh",
    category: "training-education",
    network: "Selar",
    url: "https://selar.com/p/6p5847?affiliate=7yuukuf",
    badge: "Affiliate training",
    coverTheme: "dark",
  },
];

export const BRAND = {
  name: "TALVOREN",
  tagline: "Smart Tools. Practical Solutions. Better Growth.",
  positioning:
    "TALVOREN is a digital-commerce and solutions brand offering original digital products, useful resources, business solutions and carefully selected affiliate products.",
};
