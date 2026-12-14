import React from "react";
import { useApp } from "@/context/AppContext";
import { REVIEWS } from "@/data/site";
import { QuoteIcon, StarIcon } from "@/components/Icons";

export default function Reviews() {
  const { t } = useApp();
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="section-pad border-t border-border" data-testid="reviews-section">
      <div className="container-rf">
        <div className="mb-12" data-reveal>
          <p className="eyebrow mb-4">{t.reviews.eyebrow}</p>
          <h2 id="reviews-heading" className="font-display text-[clamp(2.5rem,5vw,4rem)] uppercase leading-[1.02]">
            {t.reviews.title}
          </h2>
        </div>
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
          {REVIEWS.map((review, i) => (
            <figure
              key={review.name}
              className="mb-6 break-inside-avoid rounded-lg border border-border bg-card p-7"
              data-reveal
              data-delay={(i % 3) * 0.08}
            >
              <div className="flex items-center justify-between">
                <span className="text-accent" aria-hidden="true">
                  <QuoteIcon size={24} />
                </span>
                <span className="flex items-center gap-1 text-accent">
                  <span className="sr-only">{t.reviews.stars}</span>
                  {[0, 1, 2, 3, 4].map((s) => (
                    <StarIcon key={s} size={14} />
                  ))}
                </span>
              </div>
              <blockquote className="mt-4 whitespace-pre-line text-base leading-relaxed">{review.text}</blockquote>
              <figcaption className="mt-5 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                {review.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
