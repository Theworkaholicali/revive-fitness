import React, { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/context/AppContext";
import { GYM_IMAGES, ZONES } from "@/data/site";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/components/Icons";

const SPANS = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-2 md:row-span-1",
  "md:col-span-2 md:row-span-1",
  "md:col-span-1 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-2 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-2 md:row-span-1",
  "md:col-span-2 md:row-span-1",
];

function srcsetFor(img) {
  const widths = img.widths || [640, 1280, 1920];
  return widths.map((w) => `${img.base}-${w}.webp ${w}w`).join(", ");
}

function srcFor(img) {
  const widths = img.widths || [640, 1280, 1920];
  return `${img.base}-${widths[widths.length - 1]}.webp`;
}

export default function Gallery() {
  const { t } = useApp();
  const [active, setActive] = useState(-1);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);
  const dialogRef = useRef(null);
  const touchRef = useRef(null);

  const open = useCallback((index, trigger) => {
    triggerRef.current = trigger;
    setActive(index);
  }, []);

  const close = useCallback(() => {
    setActive(-1);
    if (triggerRef.current) triggerRef.current.focus();
  }, []);

  const step = useCallback(
    (dir) => {
      setActive((i) => (i + dir + ZONES.length) % ZONES.length);
    },
    [],
  );

  useEffect(() => {
    if (active < 0) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (closeRef.current) closeRef.current.focus();

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll("button");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const onTouchStart = (e) => {
    touchRef.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchRef.current;
    if (Math.abs(dx) > 48) step(dx > 0 ? -1 : 1);
    touchRef.current = null;
  };

  const item = active >= 0 ? ZONES[active] : null;
  const zone = item ? t.zones.items[item.id] : null;

  return (
    <section id="zones" aria-labelledby="zones-heading" className="section-pad border-t border-border bg-card" data-testid="zones-section">
      <div className="container-rf">
        <div className="mb-12 max-w-2xl" data-reveal>
          <p className="eyebrow mb-4">{t.zones.eyebrow}</p>
          <h2 id="zones-heading" className="font-display text-[clamp(2.5rem,5vw,4rem)] uppercase leading-[1.02]">
            {t.zones.title}
          </h2>
          <p className="mt-4 text-muted-foreground">{t.zones.sub}</p>
        </div>

        <div className="grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[260px] md:grid-cols-4" data-testid="zones-grid">
          {ZONES.map((z, i) => {
            const img = GYM_IMAGES[z.img];
            const alt = t.zones.items[z.id].alt || z.alt;
            return (
              <button
                key={z.id}
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                data-testid={`zone-${z.id}`}
                className={`group relative block w-full overflow-hidden rounded-lg text-left ${SPANS[i] || ""}`}
                data-parallax
              >
                <img
                  src={srcFor(img)}
                  srcSet={srcsetFor(img)}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  width={img.w}
                  height={img.h}
                  className={
                    z.isNew
                      ? "h-full w-full bg-[#0B0B0C] object-contain"
                      : "h-full w-full scale-110 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.16]"
                  }
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="glass inline-block rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                    {t.zones.items[z.id].label}
                  </span>
                  {z.isNew && (
                    <span className="ml-2 inline-block rounded-md bg-accent px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
                      {t.zones.newTag}
                    </span>
                  )}
                  <span className="mt-2 block max-w-xs text-sm text-white/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {t.zones.items[z.id].benefit}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {item && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={t.zones.lightboxLabel}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/92 p-4 sm:p-10"
          data-testid="lightbox"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label={t.zones.closeLabel}
            data-testid="lightbox-close"
            className="glass absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full text-white transition-colors duration-200 hover:border-accent"
          >
            <CloseIcon size={22} />
          </button>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={t.zones.prevLabel}
            data-testid="lightbox-prev"
            className="glass absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors duration-200 hover:border-accent sm:left-6"
          >
            <ChevronLeftIcon size={24} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={t.zones.nextLabel}
            data-testid="lightbox-next"
            className="glass absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors duration-200 hover:border-accent sm:right-6"
          >
            <ChevronRightIcon size={24} />
          </button>
          <figure className="flex max-h-full w-full max-w-5xl flex-col items-center">
            <img
              key={item.id}
              src={srcFor(GYM_IMAGES[item.img])}
              srcSet={srcsetFor(GYM_IMAGES[item.img])}
              sizes="100vw"
              alt={t.zones.items[item.id].alt || item.alt}
              width={GYM_IMAGES[item.img].w}
              height={GYM_IMAGES[item.img].h}
              className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
            />
            <figcaption className="glass mt-4 rounded-lg px-5 py-3 text-center">
              <span className="block text-sm font-semibold uppercase tracking-wider text-white">
                {zone.label}
                {item.isNew && (
                  <span className="ml-2 inline-block rounded bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                    {t.zones.newTag}
                  </span>
                )}
              </span>
              <span className="mt-1 block text-sm text-white/85">{zone.benefit}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
