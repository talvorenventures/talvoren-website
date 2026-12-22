import { useMemo, useState, type ComponentType } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Briefcase,
  Check,
  Coffee,
  Download,
  Heart,
  LockKeyhole,
  Puzzle,
  Sparkles,
  User,
} from "lucide-react";
import {
  DIGITAL_CATEGORIES,
  DIGITAL_PRODUCTS,
  type DigitalProduct,
} from "../data/marketplace";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const CATEGORY_ICONS: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  "ai-tools": Bot,
  "business-toolkits": Briefcase,
  ebooks: BookOpen,
  "personal-development": Sparkles,
  women: Heart,
  men: User,
  children: Puzzle,
  lifestyle: Coffee,
};

function ProductVisual({ product }: { product: DigitalProduct }) {
  if (product.layout === "box") {
    return (
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-ink">
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]" />
        <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[70px]" />
        <img
          src={product.image}
          alt={product.imageAlt}
          width={1024}
          height={1024}
          className="relative max-h-56 w-full object-contain p-3 [mask-image:radial-gradient(ellipse_at_center,black_58%,transparent_78%)]"
        />
      </div>
    );
  }

  const dark = product.coverTheme === "dark";
  return (
    <div className="relative flex h-56 items-center justify-center overflow-hidden bg-cream p-4">
      <div className="absolute inset-0 bg-grid-light opacity-60 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]" />
      <div className="relative aspect-[2/3] h-full overflow-hidden rounded-lg shadow-[0_18px_40px_-16px_rgba(10,9,16,0.5)] ring-1 ring-ink/10 transition-transform duration-500 group-hover:scale-[1.03]">
        <img
          src={product.image}
          alt={product.imageAlt}
          width={800}
          height={1200}
          className="absolute inset-0 size-full object-cover"
        />
        <div
          className={cn(
            "absolute inset-0 flex flex-col p-3",
            dark
              ? "bg-gradient-to-b from-ink/75 via-ink/10 to-ink/70 text-white"
              : "bg-gradient-to-b from-[#fffaf0]/95 via-[#fffaf0]/35 to-transparent text-ink"
          )}
        >
          <p
            className={cn(
              "text-[6px] font-bold uppercase tracking-[0.2em]",
              dark ? "text-lilac" : "text-accent-deep"
            )}
          >
            {product.badge}
          </p>
          <p
            className={cn(
              "mt-1.5 font-display text-[17px] font-medium leading-[1.05] tracking-tight",
              dark ? "text-white" : "text-ink"
            )}
          >
            {product.name}
          </p>
          <span
            className={cn(
              "mt-auto w-fit rounded-full px-2 py-0.5 text-[7px] font-bold uppercase tracking-[0.12em]",
              dark ? "bg-white/15 text-white" : "bg-ink text-white"
            )}
          >
            {product.creator}
          </span>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: DigitalProduct }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_30px_70px_-30px_rgba(10,9,16,0.3)]">
      <div className="relative">
        <ProductVisual product={product} />
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
          {product.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
          {product.creator}
        </p>
        <h3 className="mt-1.5 font-display text-xl font-medium leading-tight tracking-tight text-ink">
          {product.name}
        </h3>
        <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-ink/55">
          {product.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.features.slice(0, 3).map((f) => (
            <span
              key={f}
              className="rounded-full border border-ink/10 bg-cream/70 px-2.5 py-1 text-[10px] font-medium text-ink/55"
            >
              {f}
            </span>
          ))}
          {product.features.length > 3 && (
            <span className="rounded-full border border-ink/10 bg-cream/70 px-2.5 py-1 text-[10px] font-medium text-ink/55">
              +{product.features.length - 3} more
            </span>
          )}
        </div>

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-ink/10 pt-4">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">
              Price
            </p>
            <p className="mt-0.5 font-display text-2xl font-medium text-ink">
              {product.price}
            </p>
          </div>
          {product.meta && (
            <span className="flex items-center gap-1 text-[10px] font-medium text-ink/40">
              <Download className="size-3 text-accent" />
              {product.meta}
            </span>
          )}
        </div>

        {product.checkoutUrl ? (
          <a
            href={product.checkoutUrl}
            className="btn-primary mt-4 w-full px-5 py-3 text-sm"
          >
            Buy Now
            <ArrowUpRight className="size-4" />
          </a>
        ) : (
          <>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="mt-4 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-ink/10 bg-ink/5 px-5 py-3 text-sm font-semibold text-ink/35"
            >
              <LockKeyhole className="size-3.5" />
              Buy Now
            </button>
            <p className="mt-2 text-center text-[10.5px] font-medium text-ink/35">
              Payment link coming soon
            </p>
          </>
        )}
      </div>
    </article>
  );
}

export function DigitalMarketplace() {
  const [activeCategory, setActiveCategory] = useState("all");

  const products = useMemo(
    () =>
      activeCategory === "all"
        ? DIGITAL_PRODUCTS
        : DIGITAL_PRODUCTS.filter((p) => p.categories.includes(activeCategory)),
    [activeCategory]
  );

  return (
    <section
      id="digital-products"
      className="noise relative overflow-hidden bg-paper py-24 text-ink sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,black,transparent)]" />
        <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-accent/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="TALVOREN Marketplace"
          title={
            <>
              Digital products for every{" "}
              <em className="italic text-accent">stage of growth.</em>
            </>
          }
          sub="Original AI tools, business toolkits, e-books and practical resources — created to help you learn, build and sell with confidence."
        />

        {/* category tiles */}
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {DIGITAL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Sparkles;
            const count = DIGITAL_PRODUCTS.filter((p) =>
              p.categories.includes(category.id)
            ).length;
            const active = activeCategory === category.id;
            return (
              <Reveal key={category.id} delay={(index % 4) * 50}>
                <button
                  onClick={() => setActiveCategory(active ? "all" : category.id)}
                  className={cn(
                    "group flex h-full w-full flex-col rounded-2xl border p-4 text-left transition-all duration-300",
                    active
                      ? "border-accent bg-accent text-white shadow-[0_18px_45px_-20px_rgba(124,92,255,0.7)]"
                      : "border-ink/10 bg-white hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_18px_40px_-24px_rgba(10,9,16,0.25)]"
                  )}
                >
                  <span
                    className={cn(
                      "grid size-9 place-items-center rounded-xl transition-colors",
                      active
                        ? "bg-white/15 text-white"
                        : "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white"
                    )}
                  >
                    <Icon className="size-4.5" strokeWidth={1.8} />
                  </span>
                  <span className="mt-3 text-[13px] font-semibold leading-snug">
                    {category.label}
                  </span>
                  <span
                    className={cn(
                      "mt-1 text-[10.5px] font-medium",
                      active ? "text-white/65" : "text-ink/40"
                    )}
                  >
                    {count} {count === 1 ? "product" : "products"}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* product list */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveCategory("all")}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold transition",
                activeCategory === "all"
                  ? "border-ink bg-ink text-white"
                  : "border-ink/10 bg-white text-ink/55 hover:border-ink/30"
              )}
            >
              All products
            </button>
            {activeCategory !== "all" && (
              <span className="rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent">
                {DIGITAL_CATEGORIES.find((c) => c.id === activeCategory)?.label}
              </span>
            )}
          </div>
          <p className="text-xs font-medium text-ink/40">
            Showing {products.length} {products.length === 1 ? "product" : "products"}
          </p>
        </div>

        {products.length > 0 ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.id} delay={(index % 3) * 70} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-3xl border border-dashed border-ink/15 bg-white/60 px-6 py-14 text-center">
            <Sparkles className="mx-auto size-6 text-accent" />
            <p className="mt-3 font-display text-xl font-medium text-ink">
              New products are on the way
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink/50">
              We're building this category. Explore all current TALVOREN digital
              products in the meantime.
            </p>
            <button
              onClick={() => setActiveCategory("all")}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-accent"
            >
              <Check className="size-3.5" />
              View all products
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
