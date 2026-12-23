"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type BookEntry = { slug: string; cover: string; line: string; image: string };

// The hero's hardcover: one volume per main project. The cover opens on click to a one-line summary.
// The volumes change by themselves until the visitor opens one or uses the arrows, and wait while pointed at or focused.
export function ProjectBook({ books }: { books: BookEntry[] }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [auto, setAuto] = useState(true);
  const [held, setHeld] = useState(false);
  const shelf = useRef<HTMLDivElement>(null);
  const book = books[index];

  useEffect(() => {
    if (!auto || held || books.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      // Scrolled past, or not displayed on this screen size.
      if (document.hidden || shelf.current!.getBoundingClientRect().bottom <= 0) return;
      setIndex((current) => (current + 1) % books.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [auto, held, books.length]);

  function turn(step: number) {
    setAuto(false);
    setOpen(false);
    setIndex((index + step + books.length) % books.length);
  }

  return (
    <div
      ref={shelf} className="ed-shelf" role="group" aria-label="Main projects"
      onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}
    >
      <div className="ed-book" data-open={open} data-cover={index % 3} key={book.slug}>
        <div className="ed-book-page" inert={!open}>
          <p>{book.line}</p>
          <a href={`#${book.slug}`}>See the project</a>
        </div>
        <button type="button" className="ed-book-cover" aria-expanded={open} aria-label={`${open ? "Close" : "Open"} ${book.cover}`} onClick={() => { setAuto(false); setOpen(!open); }}>
          <span className="ed-book-title">{book.cover}</span>
          <Image src={book.image} alt="" width={520} height={325} sizes="260px" />
        </button>
      </div>
      <div className="ed-shelf-nav">
        <button type="button" onClick={() => turn(-1)} aria-label="Previous project"><ArrowLeft size={18} aria-hidden /></button>
        <span aria-live={auto ? "off" : "polite"}>{index + 1} of {books.length}</span>
        <button type="button" onClick={() => turn(1)} aria-label="Next project"><ArrowRight size={18} aria-hidden /></button>
      </div>
    </div>
  );
}
