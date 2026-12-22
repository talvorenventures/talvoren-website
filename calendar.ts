export type DayType = "Reel" | "Post" | "Story" | "Promo" | "Educational";

export interface CalendarDay {
  day: number;
  type: DayType;
  title: string;
  caption: string;
  cta: string;
}

export const DAY_TYPES: Record<DayType, { dot: string; chip: string }> = {
  Reel: {
    dot: "bg-rose-500",
    chip: "border-rose-400/30 bg-rose-500/15 text-rose-300",
  },
  Post: {
    dot: "bg-accent",
    chip: "border-accent/30 bg-accent/15 text-lilac",
  },
  Story: {
    dot: "bg-sky-400",
    chip: "border-sky-400/30 bg-sky-400/15 text-sky-300",
  },
  Promo: {
    dot: "bg-amber-400",
    chip: "border-amber-400/30 bg-amber-400/15 text-amber-300",
  },
  Educational: {
    dot: "bg-emerald-400",
    chip: "border-emerald-400/30 bg-emerald-400/15 text-emerald-300",
  },
};

export const CALENDAR_DAYS: CalendarDay[] = [
  { day: 1, type: "Post", title: "Introduce yourself", caption: "Meet the person behind the brand — tell your story in 3 lines.", cta: "Follow for daily updates" },
  { day: 2, type: "Story", title: "Audience poll", caption: "Run a this-or-that poll between two of your products.", cta: "Vote in the poll" },
  { day: 3, type: "Reel", title: "Behind the scenes", caption: "Show how you pack or prepare an order, start to finish.", cta: "Share this with a friend" },
  { day: 4, type: "Educational", title: "Buying guide", caption: "Share 3 things to check before buying your product type.", cta: "Save this for later" },
  { day: 5, type: "Post", title: "Product spotlight", caption: "Feature your best-seller and the story behind it.", cta: "Shop the link in bio" },
  { day: 6, type: "Promo", title: "Weekend offer", caption: "Launch a small weekend-only offer or free delivery.", cta: "DM 'SALE' to claim" },
  { day: 7, type: "Story", title: "Q&A session", caption: "Invite followers to ask anything about your business.", cta: "Send your questions" },
  { day: 8, type: "Post", title: "Testimonial", caption: "Repost a customer review with a thank-you note.", cta: "Read more reviews" },
  { day: 9, type: "Reel", title: "Before & after", caption: "Show a transformation or result your product delivers.", cta: "Watch till the end" },
  { day: 10, type: "Educational", title: "How-to post", caption: "Teach your audience to use, style or choose your product.", cta: "Save this post" },
  { day: 11, type: "Story", title: "New-drop countdown", caption: "Count down to your next launch or restock.", cta: "Set a reminder" },
  { day: 12, type: "Post", title: "Your why", caption: "Share why you started your business and what drives you.", cta: "Comment where you're from" },
  { day: 13, type: "Reel", title: "5 reasons to follow", caption: "A fun, fast reel about what your page offers.", cta: "Follow for more" },
  { day: 14, type: "Promo", title: "Bundle deal", caption: "Promote a bundle that raises your average order value.", cta: "Shop the bundle" },
  { day: 15, type: "Post", title: "Customer feature", caption: "Repost a customer photo or video using your product.", cta: "Tag us to be featured" },
  { day: 16, type: "Educational", title: "Myth vs. fact", caption: "Bust one common myth about your product or industry.", cta: "Share this with a friend" },
  { day: 17, type: "Story", title: "This or that", caption: "Another quick poll — this time about preferences.", cta: "Vote now" },
  { day: 18, type: "Reel", title: "Pack an order with me", caption: "A relaxing packing video with trending audio.", cta: "Comment your order number" },
  { day: 19, type: "Post", title: "Day in the life", caption: "Show what a normal day running your business looks like.", cta: "Say hi in the comments" },
  { day: 20, type: "Promo", title: "24-hour flash offer", caption: "A short, urgent flash sale or bonus.", cta: "DM 'FLASH' for the link" },
  { day: 21, type: "Educational", title: "Mistakes to avoid", caption: "Share 3 mistakes customers make with your product.", cta: "Save for later" },
  { day: 22, type: "Post", title: "New arrival", caption: "Announce a new product or restock.", cta: "Shop new in" },
  { day: 23, type: "Story", title: "Review screenshot", caption: "Share a happy customer message as a story.", cta: "See the reviews" },
  { day: 24, type: "Reel", title: "Trend adaptation", caption: "Adapt a current trend to your product or niche.", cta: "Follow for weekly content" },
  { day: 25, type: "Post", title: "Community question", caption: "Ask followers what they want to see next.", cta: "Comment your ideas" },
  { day: 26, type: "Educational", title: "How it's made", caption: "Show the process, sourcing or craftsmanship.", cta: "Save this one" },
  { day: 27, type: "Story", title: "Restock poll", caption: "Ask which item to restock first.", cta: "Vote for your favorite" },
  { day: 28, type: "Promo", title: "Referral offer", caption: "Reward customers who bring a friend.", cta: "Tag a friend for 10% off" },
  { day: 29, type: "Post", title: "Weekly best-sellers", caption: "Recap your top sellers of the week.", cta: "Shop the favorites" },
  { day: 30, type: "Reel", title: "Thank you", caption: "A gratitude post for your customers and milestone.", cta: "Share the love" },
];
