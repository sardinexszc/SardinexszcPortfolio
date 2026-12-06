import Image from "next/image";
import { ArrowUpRight, BookOpen, Bot, Code2, Cpu, Database, LineChart, Microscope, type LucideIcon } from "lucide-react";
import type { Project } from "@/lib/types";
import { inferCategory, isAllowedImage, projectDisplayTitle, projectSlug, type ProjectCategory } from "@/lib/work-projects";
import { TrackedLink } from "../tracked-elements";

const categoryIcons: Record<ProjectCategory, LucideIcon> = {
  "Research Information System": Microscope,
  "Monitoring & Evaluation": LineChart,
  "CMS / E-Library": BookOpen,
  "Full-Stack Web Application": Code2,
  "AI / Automation": Bot,
  "IoT / Smart Agriculture": Cpu,
  "Data Engineering": Database,
};

// Bento: the first project spans 2 × 2. The last card stretches to close the final row, so the grid has
// no holes whatever the number of projects (computed for the 3-column layout; 2 columns fill the same way).
function lastSpan(count: number) {
  const rest = (count - 3) % 3;
  return count > 3 && rest === 1 ? "s-span-3" : count > 3 && rest === 2 ? "s-span-2" : "";
}

function ProjectCard({ project, index, count }: { project: Project; index: number; count: number }) {
  const title = projectDisplayTitle(project);
  const category = inferCategory(project);
  const Icon = categoryIcons[category] ?? Code2;
  const href = project.live_url || project.github_url;
  const lead = index === 0;
  const className = ["s-project", lead ? "s-project-lead" : "", index === count - 1 ? lastSpan(count) : "", (count - 1) % 2 === 1 && index === count - 1 ? "s-span-2-md" : ""].filter(Boolean).join(" ");
  return (
    <li className={className} id={`project-${projectSlug(project)}`} data-tilt data-glow>
      <div className="s-project-media">
        {isAllowedImage(project.image_url)
          ? <Image src={project.image_url} alt="" fill quality={85} sizes={lead ? "(max-width: 639px) 92vw, (max-width: 1023px) 92vw, 840px" : "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 420px"} />
          : <div className="s-project-blank" aria-hidden="true"><span className="icon-tile"><Icon size={22} /></span></div>}
      </div>
      <span className="s-project-tag mono"><Icon size={13} aria-hidden="true" />{category}</span>
      <div className="s-project-caption">
        <div className="s-project-text">
          <h3>{title}</h3>
          <p className="s-project-desc">{project.description}</p>
          {project.outcome || (project.live_url && project.github_url) ? (
            <div className="s-project-actions">
              {project.outcome ? (
                <details className="s-result">
                  <summary>Read the result</summary>
                  <p>{project.outcome}</p>
                </details>
              ) : null}
              {project.live_url && project.github_url ? (
                <TrackedLink className="s-source" href={project.github_url} target="_blank" rel="noopener noreferrer" event={{ type: "outbound_click", projectId: project.id, linkKind: "github_repository" }}>Source<ArrowUpRight size={14} aria-hidden="true" /><span className="visually-hidden"> code for {title} (opens in a new tab)</span></TrackedLink>
              ) : null}
            </div>
          ) : null}
        </div>
        {href ? (
          <TrackedLink className="round-btn" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${project.live_url ? "Visit the live site" : "View the source"} for ${title} (opens in a new tab)`}
            event={{ type: "outbound_click", projectId: project.id, linkKind: project.live_url ? "live_project" : "github_repository" }}>
            <ArrowUpRight size={19} aria-hidden="true" />
          </TrackedLink>
        ) : <span className="s-project-nolink mono">No public link</span>}
      </div>
    </li>
  );
}

export function StudioProjects({ projects }: { projects: Project[] }) {
  return (
    <ul className="s-bento">
      {projects.map((project, i) => <ProjectCard key={project.id} project={project} index={i} count={projects.length} />)}
    </ul>
  );
}
