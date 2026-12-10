"use client";

import { useEffect, useRef } from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// One pointer listener drives every pointer effect on the page, through CSS variables:
// - [data-tilt]: the card leans toward the pointer (--rx, --ry).
// - [data-glow]: a soft light follows the pointer across the glass (--mx, --my).
// - .s-hero: the colour fields drift with the pointer (--px, --py, from -1 to 1).
// Mouse and trackpad only, and nothing at all for reduced-motion visitors: the CSS defaults are flat.
export function PointerFx() {
  useEffect(() => {
    if (reducedMotion() || !finePointer()) return;
    const root = document.querySelector<HTMLElement>(".studio");
    const hero = document.querySelector<HTMLElement>(".s-hero");
    let tilted: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;

    const reset = (el: HTMLElement) => { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); el.removeAttribute("data-tilting"); };

    const apply = () => {
      frame = 0;
      const event = last;
      if (!event) return;
      const target = event.target instanceof Element ? event.target : null;

      const tilt = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (tilted && tilted !== tilt) reset(tilted);
      tilted = tilt;
      if (tilt) {
        const box = tilt.getBoundingClientRect();
        tilt.setAttribute("data-tilting", "");
        tilt.style.setProperty("--rx", `${((event.clientY - box.top) / box.height - 0.5) * -5}deg`);
        tilt.style.setProperty("--ry", `${((event.clientX - box.left) / box.width - 0.5) * 5}deg`);
      }

      const glow = target?.closest<HTMLElement>("[data-glow]");
      if (glow) {
        const box = glow.getBoundingClientRect();
        glow.style.setProperty("--mx", `${event.clientX - box.left}px`);
        glow.style.setProperty("--my", `${event.clientY - box.top}px`);
      }

      if (hero && event.clientY < hero.getBoundingClientRect().bottom) {
        hero.style.setProperty("--px", ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        hero.style.setProperty("--py", ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      last = event;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => { if (tilted) reset(tilted); tilted = null; };

    root?.addEventListener("pointermove", onMove, { passive: true });
    root?.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      root?.removeEventListener("pointermove", onMove);
      root?.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return null;
}

// A figure that counts up from 0 the first time it scrolls into view. The server renders the real number,
// so it is correct without JavaScript, for search engines, and for reduced-motion visitors; the count only
// starts from 0 when the figure is still below the screen, so nobody sees it jump backwards.
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const target = Number(value);
    if (!el || !Number.isFinite(target) || target <= 0 || reducedMotion()) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.textContent = "0";
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now(), duration = 1100;
      const step = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        el.textContent = String(Math.round(target * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); el.textContent = value; };
  }, [value]);
  return <span ref={ref}>{value}</span>;
}
