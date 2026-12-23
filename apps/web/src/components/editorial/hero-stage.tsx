"use client";

import { useEffect, useRef, type ReactNode } from "react";

// How fast each value closes in on the pointer, per frame: slow drift for the layers, quick follow for the spotlight.
const RATE = { "--px": 0.07, "--py": 0.07, "--sx": 0.24, "--sy": 0.24, "--sr": 0.12 };
type Key = keyof typeof RATE;
const keys = Object.keys(RATE) as Key[];

// Hands the smoothed pointer position to editorial.css, which moves the names, portrait, book and spotlight.
export function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const allowed = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const spotFrom = performance.now() + 1500; // after the entrance
    const now: Record<Key, number> = { "--px": 0, "--py": 0, "--sx": 0, "--sy": 0, "--sr": 0 };
    const goal = { ...now };
    let frame = 0;

    function tick() {
      let moving = false;
      for (const key of keys) {
        const gap = goal[key] - now[key];
        const done = Math.abs(gap) < 0.002;
        now[key] = done ? goal[key] : now[key] + gap * RATE[key];
        moving ||= !done;
        el.style.setProperty(key, key === "--px" || key === "--py" ? now[key].toFixed(4) : `${now[key].toFixed(1)}px`);
      }
      frame = moving ? requestAnimationFrame(tick) : 0;
    }
    function run() { if (!frame) frame = requestAnimationFrame(tick); }

    function move(event: PointerEvent) {
      if (!allowed.matches) return;
      const box = el.getBoundingClientRect();
      goal["--px"] = (event.clientX / innerWidth) * 2 - 1;
      goal["--py"] = (event.clientY / innerHeight) * 2 - 1;
      goal["--sx"] = event.clientX - box.left;
      goal["--sy"] = event.clientY - box.top;
      // A closed spotlight opens under the pointer instead of gliding over to it.
      if (now["--sr"] < 1) { now["--sx"] = goal["--sx"]; now["--sy"] = goal["--sy"]; }
      // It closes over the text, the buttons and the book, so they stay easy to read and use.
      const overContent = (event.target as Element).closest(".ed-intro, .ed-shelf");
      goal["--sr"] = overContent || performance.now() < spotFrom ? 0 : 150;
      run();
    }
    function leave() {
      goal["--px"] = goal["--py"] = goal["--sr"] = 0;
      run();
    }

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <section ref={ref} className="ed-hero" aria-labelledby="ed-name">{children}</section>;
}
