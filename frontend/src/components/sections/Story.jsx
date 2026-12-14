import React from "react";
import { useApp } from "@/context/AppContext";

export default function Story() {
  const { t } = useApp();
  return (
    <section aria-labelledby="story-heading" className="section-pad" data-testid="story-section">
      <div className="container-rf">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5" data-reveal>
            <p className="eyebrow mb-4">{t.story.eyebrow}</p>
            <h2 id="story-heading" className="font-display text-[clamp(2.5rem,5vw,4rem)] uppercase leading-[1.02]">
              {t.story.title}
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-base text-muted-foreground sm:text-lg" data-reveal>
              {t.story.p1}
            </p>
            <p className="mt-5 text-base text-muted-foreground sm:text-lg" data-reveal data-delay="0.1">
              {t.story.p2}
            </p>
            <p className="mt-5 text-base font-medium sm:text-lg" data-reveal data-delay="0.2">
              {t.story.p3}
            </p>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8" data-reveal data-delay="0.3">
              {t.story.stats.map((s) => (
                <div key={s.label}>
                  <dt className="order-2 mt-2 block text-xs uppercase tracking-wider text-muted-foreground">{s.label}</dt>
                  <dd className="order-1 font-display text-3xl font-bold text-accent sm:text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
