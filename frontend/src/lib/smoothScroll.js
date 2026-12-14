import Lenis from "lenis";
import { prefersReducedMotion } from "@/lib/anim";

export function initSmoothScroll() {
  if (prefersReducedMotion()) return () => {};
  const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
  let frame = 0;
  const raf = (time) => {
    lenis.raf(time);
    frame = requestAnimationFrame(raf);
  };
  frame = requestAnimationFrame(raf);
  const onClick = (event) => {
    const anchor = event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!anchor) return;
    const id = anchor.getAttribute("href");
    if (!id || id === "#") return;
    const el = document.querySelector(id);
    if (!el) return;
    event.preventDefault();
    lenis.scrollTo(el, { offset: -76 });
    history.replaceState(null, "", id);
  };
  document.addEventListener("click", onClick);
  return () => {
    cancelAnimationFrame(frame);
    document.removeEventListener("click", onClick);
    lenis.destroy();
  };
}
