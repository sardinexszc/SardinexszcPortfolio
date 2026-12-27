"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { WorkShot } from "./work";

// A project's screenshots side by side: swipe or scroll sideways, or use the arrows.
export function ShotStrip({ name, shots }: { name: string; shots: WorkShot[] }) {
  const [index, setIndex] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const aim = useRef({ index: 0, until: 0 });
  const last = shots.length - 1;

  // The label follows the real position: a resize can cancel a scroll halfway.
  function position() {
    const el = strip.current!;
    const at = Math.round((el.scrollLeft / (el.scrollWidth - el.clientWidth)) * last);
    return Math.min(last, Math.max(0, at)); // iOS bounces past both ends
  }

  function turn(step: number) {
    const el = strip.current!;
    const now = performance.now();
    // Quick clicks count on from the last target, not from wherever the scroll has got to.
    const from = now < aim.current.until ? aim.current.index : position();
    const target = (from + step + shots.length) % shots.length;
    aim.current = { index: target, until: now + 500 };
    el.scrollTo({ left: ((el.scrollWidth - el.clientWidth) * target) / last });
  }

  return (
    <div className="ed-strip" role="group" aria-label={`Screenshots: ${name}`}>
      <div ref={strip} className="ed-strip-shots" tabIndex={0} role="group" aria-label="Scroll sideways for more screenshots" onScroll={() => setIndex(position())}>
        {shots.map((shot) => (
          <Image key={shot.src} className="ed-shot" src={shot.src} alt={shot.alt} width={shot.size[0]} height={shot.size[1]} sizes="(max-width: 899px) 92vw, 800px" />
        ))}
      </div>
      <div className="ed-strip-nav">
        <p aria-live="polite">{shots[index].label}, {index + 1} of {shots.length}</p>
        <button type="button" onClick={() => turn(-1)} aria-label="Previous screenshot"><ArrowLeft size={18} aria-hidden /></button>
        <button type="button" onClick={() => turn(1)} aria-label="Next screenshot"><ArrowRight size={18} aria-hidden /></button>
      </div>
    </div>
  );
}
