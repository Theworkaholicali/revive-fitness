import React from "react";
import { useApp } from "@/context/AppContext";
import { TEAM, teamImg } from "@/data/team";

export default function Coaching() {
  const { t } = useApp();
  const timg = teamImg(TEAM.trainers.id);
  return (
    <section id="coaching" aria-labelledby="coaching-heading" className="section-pad border-t border-border" data-testid="coaching-section">
      <div className="container-rf">
        <div className="mb-12 max-w-2xl" data-reveal>
          <p className="eyebrow mb-4">{t.coaching.eyebrow}</p>
          <h2 id="coaching-heading" className="font-display text-[clamp(2.5rem,5vw,4rem)] uppercase leading-[1.02]">
            {t.coaching.title}
          </h2>
          <p className="mt-4 text-muted-foreground">{t.coaching.sub}</p>
        </div>
        <ul className="grid gap-x-12 md:grid-cols-2">
          {t.coaching.items.map((item, i) => (
            <li key={item.title} className="border-t border-border py-7" data-reveal data-delay={(i % 2) * 0.08}>
              <div className="flex items-baseline gap-5">
                <span className="font-display text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase leading-tight">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground sm:text-base">{item.desc}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <figure className="glass mx-auto mt-14 max-w-[900px] rounded-xl p-4 shadow-md sm:p-6" data-reveal data-testid="trainers-photo">
          <img
            src={timg.src}
            srcSet={timg.srcSet}
            sizes="(min-width: 900px) 900px, 100vw"
            alt={t.team.alts["trainers-team"]}
            width={TEAM.trainers.w}
            height={TEAM.trainers.h}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-lg"
          />
          <figcaption className="mt-4 text-center text-sm text-muted-foreground">{t.team.trainersCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
