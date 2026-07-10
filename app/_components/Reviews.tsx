"use client";

import { useState } from "react";
import { REVIEWS_PER_PAGE, reviews } from "@/lib/reviews";

const PAGE_COUNT = Math.ceil(reviews.length / REVIEWS_PER_PAGE);

const ARROW =
  "flex-none self-center size-[58px] rounded-full border border-ink/20 bg-transparent text-ink text-2xl leading-none cursor-pointer hover:bg-ink hover:text-cream hover:border-ink";

export default function Reviews() {
  // Unbounded so the arrows never dead-end; wrapped into range at read time.
  const [page, setPage] = useState(0);
  const active = ((page % PAGE_COUNT) + PAGE_COUNT) % PAGE_COUNT;

  const visible = reviews.slice(
    active * REVIEWS_PER_PAGE,
    active * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE,
  );

  return (
    <section id="reviews" className="bg-cream px-12 pt-10 pb-25">
      <h2 className="font-display m-0 mb-3 text-center text-[clamp(36px,4.6vw,66px)] font-normal tracking-[-1px] text-ink">
        Word of Mouth
      </h2>
      <p className="m-0 mb-[56px] text-center text-lg text-body/60">
        What people say once they’ve stopped shivering.
      </p>

      <div className="mx-auto flex max-w-[1320px] items-stretch gap-5">
        <button
          type="button"
          onClick={() => setPage((p) => p - 1)}
          aria-label="Previous reviews"
          className={ARROW}
          style={{ transition: "background .25s,color .25s" }}
        >
          ‹
        </button>

        <div className="flex-1 overflow-hidden">
          <div className="grid grid-cols-3 gap-7">
            {visible.map((review) => (
              <figure
                key={review.id}
                className="m-0 rounded-lg px-8 py-9 shadow-[0_14px_34px_rgba(23,17,15,0.1)]"
                style={{ backgroundColor: review.bg, color: review.fg }}
              >
                <div
                  className="font-display mb-[18px] text-xl tracking-[3px]"
                  aria-hidden="true"
                >
                  ★★★★★
                </div>
                <blockquote className="m-0 text-[21px] leading-[1.5] italic">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-[22px] text-base uppercase tracking-[1px] opacity-80">
                  — {review.who}, {review.where}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPage((p) => p + 1)}
          aria-label="More reviews"
          className={ARROW}
          style={{ transition: "background .25s,color .25s" }}
        >
          ›
        </button>
      </div>

      <div className="mt-[34px] flex justify-center gap-2.5">
        {Array.from({ length: PAGE_COUNT }, (_, index) => (
          <div
            key={index}
            className="size-[9px] rounded-full transition-all duration-300"
            style={{
              backgroundColor:
                index === active ? "#6b1f28" : "rgba(23,17,15,.2)",
              transform: `scale(${index === active ? 1.25 : 1})`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
