import React, { useEffect, useRef, useState } from "react";
import { useApp } from "@/context/AppContext";
import { prefersReducedMotion } from "@/lib/anim";
import { ClockIcon, MapPinIcon, PassIcon, StarIcon } from "@/components/Icons";

export default function TrustStrip() {
  const { t } = useApp();
  const [rating, setRating] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (prefersReducedMotion()) {
      setRating(4.9);
      return undefined;
    }
    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now) => {
          const p = Math.min((now - start) / 1400, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          setRating(Math.round(4.9 * eased * 10) / 10);
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section aria-label={t.trust.rating} className="border-b border-border" data-testid="trust-strip">
      <div ref={ref} className="container-rf grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4" data-reveal>
        <div className="flex items-center gap-3">
          <span className="text-accent" aria-hidden="true">
            <StarIcon size={20} />
          </span>
          <div>
            <p className="font-display text-2xl font-bold leading-none" data-testid="trust-rating-value">
              {rating.toFixed(1)}
            </p>
            <p className="text-xs text-muted-foreground">
              {t.trust.rating} {t.trust.reviews}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-accent" aria-hidden="true">
            <ClockIcon size={20} />
          </span>
          <div>
            <p className="text-sm font-semibold">{t.trust.hours}</p>
            <p className="text-xs text-muted-foreground">{t.trust.hoursSub}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-accent" aria-hidden="true">
            <MapPinIcon size={20} />
          </span>
          <div>
            <p className="text-sm font-semibold">{t.trust.location}</p>
            <p className="text-xs text-muted-foreground">{t.trust.locationSub}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-accent" aria-hidden="true">
            <PassIcon size={20} />
          </span>
          <div>
            <p className="text-sm font-semibold">{t.trust.fitpass}</p>
            <p className="text-xs text-muted-foreground">{t.trust.fitpassSub}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
