import {
  ArrowUpRight,
  BookOpen,
  LockKeyhole,
  Sparkles,
  UserRound,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { cn } from "../utils/cn";

interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  cover: string;
  coverAlt: string;
  category: string;
  meta: string;
  coverTheme: "dark" | "light";
  price?: string;
  checkoutUrl?: string;
}

/**
 * Add payment links and prices here when they are available.
 * Books without a checkout URL deliberately show a disabled Buy Now button.
 */
const BOOKS: Book[] = [
  {
    id: "the-power-of-self-discipline",
    title: "The Power of Self-Discipline",
    author: "Raymond Blake",
    description:
      "A personal development book about building discipline, consistency and better habits.",
    cover: "/images/books/self-discipline-cover.jpg",
    coverAlt:
      "Illustrated cover of The Power of Self-Discipline by Raymond Blake, showing a mountain staircase toward a golden sunrise",
    category: "Personal development",
    meta: "Discipline · Consistency · Better habits",
    coverTheme: "dark",
    price: "₦2,500",
    checkoutUrl: "https://paystack.com/buy/the-power-of-self-discipline-ucikjr",
  },
  {
    id: "ultimate-brain-games-kids",
    title: "The Ultimate Brain Games & Activity Book for Kids",
    author: "Raymond Blake",
    description:
      "100+ fun mazes, riddles, word searches, drawing challenges and puzzles for ages 6–8.",
    cover: "/images/books/kids-activity-cover.jpg",
    coverAlt:
      "Colorful illustrated cover of The Ultimate Brain Games & Activity Book for Kids by Raymond Blake",
    category: "Kids activity book",
    meta: "Ages 6–8 · 100+ activities",
    coverTheme: "light",
    price: "₦2,000",
    checkoutUrl: "https://paystack.com/buy/the-ultimate-brain-games--activity-book-for-kids-urkjtk",
  },
];

function BookCover({ book }: { book: Book }) {
  const dark = book.coverTheme === "dark";

  return (
    <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl shadow-[0_24px_50px_-18px_rgba(0,0,0,0.65)] ring-1 ring-white/15">
      <img
        src={book.cover}
        alt={book.coverAlt}
        width={800}
        height={1200}
        className="absolute inset-0 size-full object-cover"
      />

      <div
        className={cn(
          "absolute inset-0 flex flex-col p-4 sm:p-5",
          dark
            ? "bg-gradient-to-b from-ink/75 via-ink/10 to-ink/70 text-white"
            : "bg-gradient-to-b from-[#fffaf0]/95 via-[#fffaf0]/35 to-transparent text-ink"
        )}
      >
        <p
          className={cn(
            "text-[7px] font-bold uppercase tracking-[0.22em] sm:text-[8px]",
            dark ? "text-lilac" : "text-accent-deep"
          )}
        >
          {book.category}
        </p>

        <h4
          className={cn(
            "mt-2 font-display text-[21px] font-medium leading-[1.05] tracking-tight sm:text-2xl",
            dark ? "text-white" : "text-ink"
          )}
        >
          {book.title}
        </h4>

        <div className="mt-auto">
          <span
            className={cn(
              "inline-flex rounded-full px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.16em]",
              dark ? "bg-white/15 text-white" : "bg-ink text-white"
            )}
          >
            {book.author}
          </span>
        </div>
      </div>
    </div>
  );
}

function BookCard({ book }: { book: Book }) {
  return (
    <article className="group grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.05] hover:shadow-[0_32px_80px_-32px_rgba(124,92,255,0.4)] sm:grid-cols-[190px_1fr] lg:grid-cols-[210px_1fr]">
      {/* cover */}
      <div className="relative flex items-center justify-center overflow-hidden bg-white/[0.02] p-6 sm:p-5">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black,transparent)]" />
        <div className="relative w-full max-w-[190px] transition-transform duration-500 group-hover:scale-[1.02]">
          <BookCover book={book} />
        </div>
      </div>

      {/* details */}
      <div className="flex flex-col justify-center p-6 sm:p-7 lg:p-8">
        <span className="w-fit rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-lilac">
          {book.category}
        </span>

        <h3 className="mt-3 font-display text-xl font-medium leading-tight tracking-tight text-white sm:text-2xl">
          {book.title}
        </h3>

        <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-white/45">
          <UserRound className="size-3.5 text-lilac" />
          By {book.author}
        </p>

        <p className="mt-3 text-[13px] leading-relaxed text-white/55">
          {book.description}
        </p>

        <p className="mt-3 flex items-center gap-1.5 text-[10.5px] font-medium text-white/35">
          <Sparkles className="size-3 text-gold" />
          {book.meta}
        </p>

        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/35">
            Price
          </p>
          <p className="mt-1 font-display text-xl font-medium text-white">
            {book.price ?? "Price coming soon"}
          </p>
        </div>

        {book.checkoutUrl ? (
          <a
            href={book.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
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
              className="mt-4 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/35"
            >
              <LockKeyhole className="size-3.5" />
              Buy Now
            </button>
            <p className="mt-2 text-center text-[10.5px] font-medium text-white/30">
              Payment link coming soon
            </p>
          </>
        )}
      </div>
    </article>
  );
}

export function BooksLearning() {
  return (
    <section
      id="books-learning"
      className="noise relative overflow-hidden bg-ink py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_60%_60%_at_50%_35%,black,transparent)]" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-gold/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="dark"
          eyebrow="The library"
          title={
            <>
              Books &amp; <em className="italic text-lilac">Learning</em>
            </>
          }
          sub="Practical reads for building better habits, sharper minds and a lifelong love of learning."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {BOOKS.map((book, index) => (
            <Reveal key={book.id} delay={index * 110} className="h-full">
              <BookCard book={book} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mx-auto mt-10 flex max-w-xl items-center justify-center gap-2 text-center text-xs leading-relaxed text-white/35">
            <BookOpen className="size-4 shrink-0 text-lilac" />
            Payment options for each title will be added as soon as they become
            available.
          </div>
        </Reveal>
      </div>
    </section>
  );
}
