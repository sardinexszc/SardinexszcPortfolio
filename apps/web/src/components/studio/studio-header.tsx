"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, Github, Linkedin, Menu, X } from "lucide-react";
import { profile } from "@/lib/profile";
import { TrackedLink } from "../tracked-elements";

export type NavItem = { href: string; label: string };

// Floating glass pill. It turns more opaque once the page scrolls, marks the section in view, and on
// small screens opens a full-screen sheet that closes on Escape or on navigation and locks page scroll.
export function StudioHeader({ items }: { items: NavItem[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  // The header steps aside once the footer reaches it: the footer is taller than many screens, so at the
  // end of the page its top row (role and links) would otherwise sit underneath the header.
  const [tucked, setTucked] = useState(false);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    // Where the page lifts off the footer: main's bottom edge. (With the curtain footer, the footer itself sits
    // pinned under the page all along, so its own position says nothing about whether it shows.)
    const page = document.querySelector(".studio > main");
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      // Layout box, not the visual one: the zoom-out transform must not move the threshold (it would flicker).
      const bottom = header.current ? header.current.offsetTop + header.current.offsetHeight : 0;
      setTucked(Boolean(page && page.getBoundingClientRect().bottom < bottom + 12));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  // The active pill follows whichever section crosses the upper third of the screen.
  useEffect(() => {
    const sections = items.map((item) => (item.href.startsWith("#") ? document.querySelector(item.href) : null)).filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(`#${entry.target.id}`); }),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (!open) return;
    const trigger = menuButton.current;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    sheet.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      // Keep Tab inside the sheet while it is open.
      if (event.key === "Tab" && sheet.current) {
        const focusable = [...sheet.current.querySelectorAll<HTMLElement>("a, button")];
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header ref={header} className={`s-header glass${scrolled ? " is-scrolled" : ""}${tucked && !open ? " is-tucked" : ""}`}>
        <a className="s-brand" href="#top">
          <span className="s-monogram" aria-hidden="true">IS</span>
          <span className="visually-hidden">Ivan Salinas, back to top</span>
        </a>
        <nav className="s-nav" aria-label="Primary">
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                {item.href.startsWith("#")
                  ? <a href={item.href} aria-current={active === item.href ? "true" : undefined}>{item.label}</a>
                  : <Link href={item.href}>{item.label}</Link>}
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-primary s-header-cta" href="#contact">Get in touch<span className="btn-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span></a>
        <button ref={menuButton} type="button" className="s-menu-btn" aria-expanded={open} aria-controls="s-sheet" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </header>

      <div ref={sheet} id="s-sheet" className="s-sheet glass" role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
        <nav aria-label="Menu">
          <ol>
            {items.map((item, i) => (
              <li key={item.href}>
                {item.href.startsWith("#")
                  ? <a href={item.href} onClick={close}><span className="s-sheet-num">{String(i + 1).padStart(2, "0")}</span>{item.label}</a>
                  : <Link href={item.href} onClick={close}><span className="s-sheet-num">{String(i + 1).padStart(2, "0")}</span>{item.label}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <div className="s-sheet-actions">
          <a className="btn btn-primary btn-block" href="#contact" onClick={close}>Get in touch<span className="btn-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span></a>
          <a className="btn btn-secondary" href={profile.resumeUrl} download={profile.resumeFilename}><Download size={17} aria-hidden="true" />Résumé</a>
          <a className="btn btn-secondary" href={profile.cvUrl} download={profile.cvFilename}><Download size={17} aria-hidden="true" />Full CV</a>
          <TrackedLink className="btn btn-secondary" href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" event={{ type: "outbound_click", linkKind: "linkedin_profile" }}><Linkedin size={17} aria-hidden="true" />LinkedIn<span className="visually-hidden"> (opens in a new tab)</span></TrackedLink>
          <TrackedLink className="btn btn-secondary" href={profile.githubUrl} target="_blank" rel="noopener noreferrer" event={{ type: "outbound_click", linkKind: "github_profile" }}><Github size={17} aria-hidden="true" />GitHub<span className="visually-hidden"> (opens in a new tab)</span></TrackedLink>
        </div>
      </div>
    </>
  );
}
