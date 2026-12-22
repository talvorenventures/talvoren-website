import { useMemo, useState, type ComponentType } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Coffee,
  Gem,
  Glasses,
  Heart,
  Laptop,
  Leaf,
  MonitorSmartphone,
  PackageSearch,
  Shapes,
  Shirt,
  Store,
} from "lucide-react";
import {
  AFFILIATE_CATEGORIES,
  AFFILIATE_PRODUCTS,
  type AffiliateProduct,
} from "../data/marketplace";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const CATEGORY_ICONS: Record<
  string,
  ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  technology: Laptop,
  "home-living": Coffee,
  fashion: Shirt,
  beauty: Gem,
  "business-office": Briefcase,
  lifestyle: Leaf,
  "training-education": BadgeCheck,
  other: PackageSearch,
};

function AffiliateCard({ product }: { product: AffiliateProduct }) {
  const category = AFFILIATE_CATEGORIES.find((c) => c.id === product.category);
  const dark = product.coverTheme === "dark";

  return (
    <article className="group grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.05] hover:shadow-[0_30px_80px_-32px_rgba(124,92,255,0.4)] md:grid-cols-[0.72fr_1.28fr]">
      <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-ink p-6">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black,transparent)]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[80px]" />

        <div className="relative aspect-[2/3] w-full max-w-[190px] overflow-hidden rounded-xl shadow-[0_24px_50px_-18px_rgba(0,0,0,0.7)] ring-1 ring-white/15 transition-transform duration-500 group-hover:scale-[1.02]">
          <img
            src={product.image}
            alt={product.imageAlt}
            width={800}
            height={1200}
            className="absolute inset-0 size-full object-cover"
          />
          <div
            className={cn(
              "absolute inset-0 flex flex-col p-4",
              dark
                ? "bg-gradient-to-b from-ink/75 via-ink/10 to-ink/70 text-white"
                : "bg-gradient-to-b from-[#fffaf0]/95 via-[#fffaf0]/35 to-transparent text-ink"
            )}
          >
            <p
              className={cn(
                "text-[7px] font-bold uppercase tracking-[0.2em]",
                dark ? "text-lilac" : "text-accent-deep"
              )}
            >
              {product.badge}
            </p>
            <p
              className={cn(
                "mt-2 font-display text-[22px] font-medium leading-[1.05] tracking-tight",
                dark ? "text-white" : "text-ink"
              )}
            >
              {product.name}
            </p>
            <span
              className={cn(
                "mt-auto w-fit rounded-full px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em]",
                dark ? "bg-white/15 text-white" : "bg-ink text-white"
              )}
            >
              {product.creator}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex w-fit items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-gold">
            <BadgeCheck className="size-3.5" />
            Affiliate product
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white/45">
            {product.network}
          </span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-medium leading-tight tracking-tight text-white">
          {product.name}
        </h3>
        <p className="mt-2 text-xs font-medium text-white/45">By {product.creator}</p>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/55">
          {product.description}
        </p>

        {category && (
          <p className="mt-4 flex items-center gap-1.5 text-[11px] font-medium text-white/35">
            <Shapes className="size-3.5 text-lilac" />
            {category.label}
          </p>
        )}

        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/35">
            Price
          </p>
          <p className="mt-1 font-display text-2xl font-medium text-white">
            {product.price}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="btn-primary px-6 py-3.5 text-sm"
          >
            View Product
            <ArrowUpRight className="size-4" />
          </a>
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-white/35">
            <Store className="size-3.5" />
            Opens on {product.network}
          </span>
        </div>
      </div>
    </article>
  );
}

export function AffiliateProducts() {
  const [activeCategory, setActiveCategory] = useState("all");

  const products = useMemo(
    () =>
      activeCategory === "all"
        ? AFFILIATE_PRODUCTS
        : AFFILIATE_PRODUCTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="affiliate-finds"
      className="noise relative overflow-hidden bg-ink py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_60%_60%_at_50%_35%,black,transparent)]" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-gold/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="dark"
          eyebrow="Affiliate Finds"
          title={
            <>
              Carefully selected products,{" "}
              <em className="italic text-lilac">all in one place.</em>
            </>
          }
          sub="Explore useful partner products across technology, home, fashion, beauty, business and more. Each find links directly to the seller."
        />

        {/* network support note */}
        <Reveal delay={100}>
          <div className="mx-auto mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-2">
            {["Selar", "Alibaba", "Future affiliate networks"].map((network) => (
              <span
                key={network}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium text-white/45"
              >
                {network}
              </span>
            ))}
          </div>
        </Reveal>

        {/* category filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setActiveCategory("all")}
            className={cn(
              "flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition",
              activeCategory === "all"
                ? "border-accent/50 bg-accent/15 text-lilac"
                : "border-white/10 bg-white/[0.03] text-white/50 hover:bg-white/5 hover:text-white"
            )}
          >
            <Glasses className="size-3.5" />
            All finds
          </button>
          {AFFILIATE_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? MonitorSmartphone;
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(active ? "all" : category.id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition",
                  active
                    ? "border-accent/50 bg-accent/15 text-lilac"
                    : "border-white/10 bg-white/[0.03] text-white/50 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="size-3.5" />
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-8 max-w-5xl space-y-5">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 80}>
              <AffiliateCard product={product} />
            </Reveal>
          ))}

          {products.length === 0 && (
            <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-14 text-center">
              <PackageSearch className="mx-auto size-6 text-lilac" />
              <p className="mt-3 font-display text-xl font-medium text-white">
                New affiliate finds are coming soon
              </p>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-white/45">
                We're carefully selecting products for this category. Check back
                soon or explore all current finds.
              </p>
              <button
                onClick={() => setActiveCategory("all")}
                className="mt-5 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-accent-deep"
              >
                View all finds
              </button>
            </div>
          )}
        </div>

        <Reveal delay={160}>
          <p className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-2 text-center text-[11px] leading-relaxed text-white/35">
            <Heart className="mt-0.5 size-3.5 shrink-0 text-gold" />
            Affiliate products are sold by their respective creators or partner
            stores. Purchases, delivery and support are handled on the linked
            website.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
