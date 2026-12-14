import React, { useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { GYM_IMAGES, SITE } from "@/data/site";
import { prefersReducedMotion } from "@/lib/anim";
import { ChevronDownIcon, WhatsAppIcon } from "@/components/Icons";

function titleUnits(title, lang) {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const granularity = lang === "en" ? "grapheme" : "word";
    return Array.from(new Intl.Segmenter(lang, { granularity }).segment(title), (s) => s.segment);
  }
  return lang === "en" ? Array.from(title) : title.split(/(\s+)/);
}

export default function Hero() {
  const { t, lang, openWhatsAppHero } = useApp();
  const title = t.hero.title;
  const units = useMemo(() => titleUnits(title, lang), [title, lang]);

  const src = GYM_IMAGES.floorOne;

  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={`${src.base}-1280.webp`}
          srcSet={`${src.base}-640.webp 640w, ${src.base}-1280.webp 1280w, ${src.base}-1920.webp 1920w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          decoding="async"
          width={src.w}
          height={src.h}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/60" />
      </div>

      <div className="container-rf relative z-10 pb-28 pt-40 sm:pb-32">
        <p className="eyebrow hero-eyebrow mb-5" data-reveal>
          Revive Fitness
        </p>
        <h1
          key={lang}
          className="max-w-5xl break-words font-display font-bold uppercase leading-[0.98] text-[clamp(2.75rem,9vw,7.5rem)] text-white"
          aria-label={title}
          data-testid="hero-title"
        >
          {units.map((unit, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
              <span
                className="hero-letter inline-block will-change-transform"
                style={prefersReducedMotion() ? undefined : { animation: `hero-rise 0.9s cubic-bezier(0.19, 1, 0.22, 1) ${0.25 + i * 0.045}s both` }}
              >
                {unit === " " ? "\u00A0" : unit}
              </span>
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-xl text-base text-white/85 sm:text-lg" data-reveal data-delay="0.5" data-testid="hero-subline">
          {t.hero.sub}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4" data-reveal data-delay="0.65">
          <button
            type="button"
            onClick={openWhatsAppHero}
            data-testid="hero-whatsapp-button"
            className="inline-flex min-h-[52px] items-center gap-3 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-md transition-transform duration-200 hover:-translate-y-0.5"
          >
            <WhatsAppIcon size={18} />
            {t.hero.ctaPrimary}
          </button>
          <a
            href="#pricing"
            data-testid="hero-memberships-link"
            className="inline-flex min-h-[52px] items-center gap-3 rounded-full border border-white/40 px-7 text-sm font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>

        <div
          className="mt-7 flex flex-col gap-2 text-sm text-white/85 sm:flex-row sm:items-center sm:gap-4"
          data-reveal
          data-delay="0.8"
          data-testid="hero-subrow"
        >
          <span>{t.hero.open365}</span>
          <span aria-hidden="true" className="hidden h-4 w-px bg-white/40 sm:inline-block" />
          <span>
            {t.hero.mgmtBy}{" "}
            <a
              href={SITE.mgmtInstagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.hero.mgmtAria}
              data-testid="hero-mgmt-instagram"
              className="inline-flex min-h-[44px] items-center px-1 font-semibold text-white underline-offset-4 transition-colors duration-200 hover:text-[#ff4b4b] hover:underline focus-visible:underline"
            >
              @just_like_dev
            </a>
          </span>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/70" aria-hidden="true">
        <span className="sr-only">{t.hero.scroll}</span>
        <ChevronDownIcon size={22} />
      </div>
      <style>{`@keyframes hero-rise { from { transform: translateY(110%); } to { transform: translateY(0); } }`}</style>
    </section>
  );
}
