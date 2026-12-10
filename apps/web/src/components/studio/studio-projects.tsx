"use client";

import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Bot, ChevronLeft, ChevronRight, Code2, Cpu, Database, Github, Layers, LineChart, Microscope, Target, Trophy, UserRound, X, type LucideIcon } from "lucide-react";
import type { Project } from "@/lib/types";
import { inferCategory, isAllowedImage, projectDisplayTitle, projectSlug, type ProjectCategory } from "@/lib/work-projects";
import { trackEngagement } from "@/lib/track-engagement";
import { projectGalleries, type Shot } from "@/lib/project-gallery";
import { TrackedLink } from "../tracked-elements";
import { TechChip } from "../tech-icon";

const categoryIcons: Record<ProjectCategory, LucideIcon> = {
  "Research Information System": Microscope,
  "Monitoring & Evaluation": LineChart,
  "CMS / E-Library": BookOpen,
  "Full-Stack Web Application": Code2,
  "AI / Automation": Bot,
  "IoT / Smart Agriculture": Cpu,
  "Data Engineering": Database,
};

// The glassmorphism system Ivan designed for CRRDC's new interface, shown inside the CRRDC case study.
const crrdcSlug = "crops-and-resources-rd-center";
const crrdcSwatches = [
  { name: "Canvas", hex: "#f3f2ec" },
  { name: "Moss 950", hex: "#121812" },
  { name: "Moss 700", hex: "#3b4f3d" },
  { name: "Moss 500", hex: "#6f8566" },
  { name: "Sage 200", hex: "#d5ddca" },
  { name: "Gold 400", hex: "#fbd502" },
];

// Bento: the first project spans 2 × 2. The last card stretches to close the final row, so the grid has
// no holes whatever the number of projects (computed for the 3-column layout; 2 columns fill the same way).
function lastSpan(count: number) {
  const rest = (count - 3) % 3;
  return count > 3 && rest === 1 ? "s-span-3" : count > 3 && rest === 2 ? "s-span-2" : "";
}

// Rendered width of a card's screenshot. The screenshot is contained in the card, so it is never wider than
// the card, nor wider than about twice the card's height (screenshots are roughly 2:1).
function sizes(index: number, count: number) {
  if (index === 0) return "(max-width: 639px) 92vw, (max-width: 1179px) 94vw, 860px";
  if (index === count - 1 && count > 3) return "(max-width: 639px) 92vw, 820px";
  return "(max-width: 639px) 92vw, (max-width: 1179px) 47vw, 420px";
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
type ViewTransitionDocument = Document & { startViewTransition?: (update: () => void) => { finished: Promise<void> } };

// Run a DOM update as a view transition where the browser supports it, so the shared elements
// (the screenshot and the title, matched by view-transition-name) morph between the card and the case study.
function transition(update: () => void) {
  const doc = document as ViewTransitionDocument;
  if (!doc.startViewTransition || reducedMotion()) { update(); return null; }
  return doc.startViewTransition(update);
}

// The card's picture: the CMS image, or else the first screenshot of the project's gallery, so a project
// with screenshots but no CMS image (the warehouse) still gets a picture instead of a bare icon.
function coverSrc(project: Project): string | null {
  if (isAllowedImage(project.image_url)) return project.image_url;
  return projectGalleries[projectSlug(project)]?.[0]?.src ?? null;
}

function Media({ project, title, sizes, Icon, style }: { project: Project; title: string; sizes: string; Icon: LucideIcon; style?: CSSProperties }) {
  const src = coverSrc(project);
  return src
    ? <Image src={src} alt={`${title} screenshot`} fill quality={90} sizes={sizes} style={style} />
    : <div className="s-project-blank" aria-hidden="true" style={style}><span className="icon-tile"><Icon size={22} /></span></div>;
}

const coverSizes = "(max-width: 899px) 100vw, 960px";

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const title = projectDisplayTitle(project);
  const category = inferCategory(project);
  const Icon = categoryIcons[category] ?? Code2;
  const sections = [
    { label: "Challenge", text: project.problem, icon: Target },
    { label: "My role", text: project.role, icon: UserRound },
    { label: "Result", text: project.outcome, icon: Trophy },
  ].filter((section): section is { label: string; text: string; icon: LucideIcon } => Boolean(section.text));
  const gallery: Shot[] | null = projectGalleries[projectSlug(project)] ?? null;
  const [shot, setShot] = useState(0);
  const go = (step: number) => gallery && setShot((current) => (current + step + gallery.length) % gallery.length);
  return (
    <div className="s-case" onKeyDown={(event) => {
      // Arrow keys page through the screenshots, unless focus is in something that uses them itself.
      if (!gallery || (event.target as HTMLElement).closest("input, textarea, select")) return;
      if (event.key === "ArrowRight") { event.preventDefault(); go(1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(-1); }
    }}>
      <div className="s-case-cover" style={{ viewTransitionName: "case-media" }}>
        {gallery ? (
          <>
            <Image className="s-project-ambient" src={gallery[shot].src} alt="" aria-hidden="true" fill quality={90} sizes={coverSizes} />
            <Image key={gallery[shot].src} className="s-case-shot" src={gallery[shot].src} alt={gallery[shot].alt} fill quality={90} sizes={coverSizes} />
          </>
        ) : <Media project={project} title={title} sizes={coverSizes} Icon={Icon} />}
        {gallery && gallery.length > 1 ? (
          <>
            <button type="button" className="s-case-step s-case-prev" onClick={() => go(-1)} aria-label="Previous screenshot"><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" className="s-case-step s-case-next" onClick={() => go(1)} aria-label="Next screenshot"><ChevronRight size={20} aria-hidden="true" /></button>
            <span className="s-case-count mono" aria-live="polite">{gallery[shot].label} · {shot + 1}/{gallery.length}</span>
          </>
        ) : null}
      </div>
      <button type="button" className="s-case-close" onClick={onClose} aria-label="Close case study"><X size={20} aria-hidden="true" /></button>
      <div className="s-case-body">
        <span className="chip mono s-case-tag"><Icon size={14} aria-hidden="true" />{category}</span>
        <h2 id="case-title" className="s-case-title" style={{ viewTransitionName: "case-title" }}>{title}</h2>
        <p className="s-lead">{project.description}</p>
        {gallery && gallery.length > 1 ? (
          <ul className="s-case-thumbs" aria-label="Screenshots">
            {gallery.map((item, index) => (
              <li key={item.src}>
                <button type="button" onClick={() => setShot(index)} aria-current={index === shot ? "true" : undefined} aria-label={`Show screenshot ${index + 1} of ${gallery.length}: ${item.label}`}>
                  <Image src={item.src} alt="" fill quality={75} sizes="160px" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        {sections.length ? (
          <div className="s-case-grid">
            {sections.map(({ label, text, icon: SectionIcon }) => (
              <section key={label} className="s-case-cell">
                <h3><SectionIcon size={16} aria-hidden="true" />{label}</h3>
                <p>{text}</p>
              </section>
            ))}
          </div>
        ) : null}
        {projectSlug(project) === crrdcSlug ? (
          <section className="s-case-system" aria-labelledby="case-system-title">
            <h3 id="case-system-title"><Layers size={16} aria-hidden="true" />Design system</h3>
            <p>The studio glassmorphism system behind CRRDC’s new interface: a warm canvas, moss ink, frosted panels over soft colour fields, and gold for small highlights.</p>
            <ul className="s-swatches" aria-label="Colour tokens">
              {crrdcSwatches.map((swatch) => (
                <li key={swatch.hex}><span className="s-swatch" style={{ background: swatch.hex }} aria-hidden="true" /><span>{swatch.name}</span><span className="mono">{swatch.hex}</span></li>
              ))}
            </ul>
            <div className="s-system-sample" aria-hidden="true">
              <span className="s-sample-btn">Get in touch<span /></span>
              <span className="s-sample-eyebrow">Selected work</span>
              <span className="s-sample-type">Manrope · JetBrains Mono</span>
            </div>
          </section>
        ) : null}
        {project.tech_stack.length ? (
          <section className="s-case-stack">
            <h3><Layers size={16} aria-hidden="true" />Stack</h3>
            <ul className="s-chips">{project.tech_stack.map((tech) => <li key={tech}><TechChip name={tech} /></li>)}</ul>
          </section>
        ) : null}
        {project.live_url || project.github_url ? (
          <div className="s-actions">
            {project.live_url ? <TrackedLink className="btn btn-primary" href={project.live_url} target="_blank" rel="noopener noreferrer" event={{ type: "outbound_click", projectId: project.id, linkKind: "live_project" }}>Visit the live site<span className="btn-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span><span className="visually-hidden"> (opens in a new tab)</span></TrackedLink> : null}
            {project.github_url ? <TrackedLink className="btn btn-secondary" href={project.github_url} target="_blank" rel="noopener noreferrer" event={{ type: "outbound_click", projectId: project.id, linkKind: "github_repository" }}><Github size={17} aria-hidden="true" />Source code<span className="visually-hidden"> (opens in a new tab)</span></TrackedLink> : null}
          </div>
        ) : <p className="mono s-case-nolink">No public link</p>}
      </div>
    </div>
  );
}

export function StudioProjects({ projects }: { projects: Project[] }) {
  const [openId, setOpenId] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const cards = useRef(new Map<number, HTMLLIElement>());
  const open = projects.find((project) => project.id === openId) ?? null;

  // The card's screenshot and title carry the shared names only while they are the visible end of the
  // morph: two visible elements with the same name would cancel the transition.
  const name = (id: number, on: boolean) => {
    const card = cards.current.get(id);
    card?.querySelector<HTMLElement>(".s-project-media")?.style.setProperty("view-transition-name", on ? "case-media" : "none");
    card?.querySelector<HTMLElement>(".s-project-title")?.style.setProperty("view-transition-name", on ? "case-title" : "none");
  };

  const show = (id: number) => {
    trackEngagement({ type: "project_open", projectId: id });
    name(id, true);
    transition(() => {
      name(id, false);
      flushSync(() => setOpenId(id));
      dialog.current?.showModal();
    });
  };

  const hide = () => {
    const id = openId;
    if (id === null) return;
    const done = transition(() => {
      dialog.current?.close();
      flushSync(() => setOpenId(null));
      name(id, true);
    });
    const clear = () => { name(id, false); cards.current.get(id)?.querySelector<HTMLButtonElement>(".s-project-open")?.focus(); };
    if (done) done.finished.finally(clear); else clear();
  };

  const count = projects.length;
  return (
    <>
      <ul className="s-bento">
        {projects.map((project, index) => {
          const title = projectDisplayTitle(project);
          const category = inferCategory(project);
          const Icon = categoryIcons[category] ?? Code2;
          const href = project.live_url || project.github_url;
          const lead = index === 0;
          const className = ["s-project", lead ? "s-project-lead" : "", index === count - 1 ? lastSpan(count) : "", (count - 1) % 2 === 1 && index === count - 1 ? "s-span-2-md" : ""].filter(Boolean).join(" ");
          return (
            <li key={project.id} ref={(el) => { if (el) cards.current.set(project.id, el); else cards.current.delete(project.id); }} className={className} id={`project-${projectSlug(project)}`} data-tilt data-glow>
              <div className="s-project-media">
                {/* The screenshot is shown whole, at its own shape, so it is drawn at (or below) its real resolution.
                    Cropping it to fill the card magnified it up to 2x and blurred it. A blurred copy fills the rest of
                    the card; it uses the same file, so the browser downloads it once. */}
                {coverSrc(project) ? <Image className="s-project-ambient" src={coverSrc(project)!} alt="" aria-hidden="true" fill quality={90} sizes={sizes(index, count)} /> : null}
                <Media project={project} title={title} Icon={Icon} sizes={sizes(index, count)} />
              </div>
              {/* Pointer shortcut: a click anywhere on the card opens the case study. Keyboard and screen-reader
                  users get the same action from the "View case study" button below, so this one stays hidden. */}
              <button type="button" className="s-project-hit" tabIndex={-1} aria-hidden="true" onClick={() => show(project.id)} />
              <span className="s-project-tag mono"><Icon size={13} aria-hidden="true" />{category}</span>
              <div className="s-project-caption">
                <div className="s-project-text">
                  <h3 className="s-project-title">{title}</h3>
                  <p className="s-project-desc">{project.description}</p>
                  <button type="button" className="s-project-open" aria-haspopup="dialog" onClick={() => show(project.id)}>View case study<span className="visually-hidden">: {title}</span></button>
                </div>
                {href ? (
                  <TrackedLink className="round-btn" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${project.live_url ? "Visit the live site" : "View the source"} for ${title} (opens in a new tab)`}
                    event={{ type: "outbound_click", projectId: project.id, linkKind: project.live_url ? "live_project" : "github_repository" }}>
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </TrackedLink>
                ) : null /* "No public link" is stated in the case study; on the card it crowded the caption. */}
              </div>
            </li>
          );
        })}
      </ul>
      <dialog
        ref={dialog}
        className="s-case-dialog glass"
        aria-labelledby="case-title"
        onCancel={(event) => { event.preventDefault(); hide(); }}
        onClick={(event) => { if (event.target === event.currentTarget) hide(); }}
      >
        {open ? <CaseStudy key={open.id} project={open} onClose={hide} /> : null}
      </dialog>
    </>
  );
}
