import React, { useEffect, useRef, useState } from "react";
import { useApp } from "@/context/AppContext";
import { TEAM, teamImg } from "@/data/team";

function TeamPhoto({ id, w, h, alt, className = "", sizes = "(min-width: 768px) 45vw, 100vw" }) {
  const img = teamImg(id);
  return (
    <img
      src={img.src}
      srcSet={img.srcSet}
      sizes={sizes}
      alt={alt}
      width={w}
      height={h}
      loading="lazy"
      decoding="async"
      className={`h-auto w-full rounded-lg ${className}`}
    />
  );
}

export default function Team() {
  const { t } = useApp();
  const [slide, setSlide] = useState(0);
  const scrollerRef = useRef(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;
    const onScroll = () => {
      const w = el.clientWidth;
      if (w > 0) setSlide(Math.round(el.scrollLeft / (w * 0.88)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (i) => {
    const el = scrollerRef.current;
    if (el) el.scrollTo({ left: i * el.clientWidth * 0.88, behavior: "smooth" });
  };

  return (
    <section id="team" aria-labelledby="team-heading" className="section-pad relative overflow-hidden border-t border-border" data-testid="team-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2"
        style={{ background: "radial-gradient(closest-side, hsl(var(--accent) / 0.14), transparent)" }}
      />
      <div className="container-rf relative">
        <div className="mb-12 max-w-2xl" data-reveal>
          <p className="eyebrow mb-4">{t.team.eyebrow}</p>
          <h2 id="team-heading" className="font-display text-[clamp(2.5rem,5vw,4rem)] uppercase leading-[1.02]">
            {t.team.title}
          </h2>
        </div>

        <div className="mx-auto max-w-[1100px]">
          <div
            ref={scrollerRef}
            role="region"
            aria-label={t.team.carouselLabel}
            tabIndex={0}
            data-testid="core-team-carousel"
            className="team-scroller -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0"
            style={{ touchAction: "pan-x pan-y" }}
          >
            {TEAM.core.map((photo, i) => (
              <div key={photo.id} className="w-[88%] shrink-0 snap-center md:w-auto md:snap-align-none" data-reveal data-delay={i * 0.12}>
                <TeamPhoto id={photo.id} w={photo.w} h={photo.h} alt={t.team.alts[photo.id]} sizes="(min-width: 768px) 550px, 88vw" />
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-center gap-3 md:hidden">
            {TEAM.core.map((photo, i) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={t.team.showPhoto(i + 1, TEAM.core.length)}
                aria-pressed={slide === i}
                data-testid={`core-dot-${i}`}
                className={`flex h-11 w-11 items-center justify-center`}
              >
                <span className={`h-2 w-2 rounded-full transition-colors duration-200 ${slide === i ? "bg-accent" : "bg-muted-foreground/40"}`} />
              </button>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-[62ch] text-center text-base text-muted-foreground sm:text-lg" data-reveal>
            {t.team.coreDesc}
          </p>
        </div>

        <h3 className="mt-16 mb-8 text-center font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold uppercase" data-reveal>
          {t.team.meet}
        </h3>

        <div className="mx-auto flex max-w-[1100px] flex-col gap-6">
          {TEAM.members.map((member, i) => {
            const info = t.team.members[member.key];
            return (
              <article key={member.id} className="glass rounded-xl shadow-md" data-reveal data-testid={`team-card-${member.key}`}>
                <div className="flex flex-col items-center gap-6 p-6 sm:flex-row sm:gap-8 sm:p-8">
                  <div className="w-full sm:w-[42%] sm:shrink-0" data-reveal data-delay="0">
                    <TeamPhoto
                      id={member.id}
                      w={member.w}
                      h={member.h}
                      alt={t.team.alts[member.id]}
                      sizes="(min-width: 640px) 42vw, 100vw"
                      className="max-h-[calc(100svh-8rem)] object-contain"
                    />
                  </div>
                  <div className="w-full text-center sm:text-left" data-reveal data-delay="0.12">
                    <h4 className="font-display text-3xl font-bold uppercase leading-tight">{info.name}</h4>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-accent">{info.role}</p>
                    <p className="mt-4 text-base text-muted-foreground">{info.desc}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
