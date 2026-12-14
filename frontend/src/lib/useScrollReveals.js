import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/anim";

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveals(containerRef, deps = []) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return undefined;
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          reduce ? { opacity: 0 } : { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: reduce ? 0.35 : 1,
            ease: "power4.out",
            delay: reduce ? 0 : Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });
      if (!reduce) {
        gsap.utils.toArray("[data-parallax] img").forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: img.closest("[data-parallax]"), start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      }
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
