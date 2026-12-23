import type { CSSProperties, ReactNode } from "react";
import { Archivo } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { profile } from "@/lib/profile";
import { TrackedLink } from "../tracked-elements";
import "./editorial.css";

// Set by font name, not the `variable` class: that class is hashed separately for the page and the stylesheet,
// and the two came out different on Vercel, which left every heading without its font.
const display = Archivo({ subsets: ["latin"], weight: ["800", "900"] });
const displayVar = { "--font-display": display.style.fontFamily } as CSSProperties;

export const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;
export const NewTabNote = () => <span className="visually-hidden"> (opens in a new tab)</span>;

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.live_url && <TrackedLink href={project.live_url} {...newTab} event={{ type: "outbound_click", projectId: project.id, linkKind: "live_project" }}>Visit the site<ArrowUpRight size={17} aria-hidden /><NewTabNote /></TrackedLink>}
      {project.github_url && <TrackedLink href={project.github_url} {...newTab} event={{ type: "outbound_click", projectId: project.id, linkKind: "github_repository" }}>View the code<ArrowUpRight size={17} aria-hidden /><NewTabNote /></TrackedLink>}
    </>
  );
}

// Header and footer around every editorial page. `home` is "/" on the inner pages, so the section links lead back.
export function EditorialFrame({ home = "", children }: { home?: "" | "/"; children: ReactNode }) {
  return (
    <div className="ed" style={displayVar}>
      <header className="ed-nav">
        <nav aria-label="Main">
          <a href={`${home}#work`}>Work</a>
          <a href={`${home}#experience`}>Experience</a>
          <a href={profile.resumeUrl} download={profile.resumeFilename}>Résumé</a>
        </nav>
        <a href="#contact" className="ed-button">Contact</a>
      </header>

      <main id="main-content">{children}</main>

      <footer id="contact" className="ed-contact">
        <h2>Hiring a developer? Tell me about the role.</h2>
        <a className="ed-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <p>{profile.location}</p>
        <div className="ed-contact-links">
          <a href={profile.resumeUrl} download={profile.resumeFilename}>Résumé</a>
          <TrackedLink href={profile.linkedinUrl} {...newTab} event={{ type: "outbound_click", linkKind: "linkedin_profile" }}>LinkedIn<NewTabNote /></TrackedLink>
          <TrackedLink href={profile.githubUrl} {...newTab} event={{ type: "outbound_click", linkKind: "github_profile" }}>GitHub<NewTabNote /></TrackedLink>
          <a href="/privacy">Privacy</a>
        </div>
      </footer>
    </div>
  );
}
