import type { CSSProperties } from "react";
import Image from "next/image";
import type { Portfolio } from "@/lib/types";
import { profile } from "@/lib/profile";
import { TrackedLink } from "../tracked-elements";
import { EditorialFrame, NewTabNote, ProjectLinks, newTab } from "./frame";
import { HeroStage } from "./hero-stage";
import { ProjectBook } from "./project-book";
import { ShotStrip } from "./shot-strip";
import { work } from "./work";

// Split into letters so they can arrive one by one.
const letters = (word: string) => word.split("").map((letter, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{letter}</span>);
const portrait = { src: "/images/hero/ivan-cutout.webp", width: 1070, height: 900, sizes: "(max-width: 899px) 100vw, 900px" };

export function EditorialPage({ portfolio }: { portfolio: Portfolio }) {
  const { settings, projects, timeline, testimonials } = portfolio;
  const project = (id: number) => projects.find((item) => item.id === id);
  // A project removed in the CMS also leaves the page.
  const shown = work.filter((item) => project(item.id));
  const tcehub = project(5);
  const smartFarm = project(8);

  return (
    <EditorialFrame>
      <div className="ed-flood" aria-hidden />
      <HeroStage>
        <h1 id="ed-name">
          <span className="visually-hidden">Ivan Salinas</span>
          <span className="ed-first" aria-hidden>{letters("Ivan")}</span>
          <span className="ed-last" aria-hidden>{letters("Salinas")}</span>
        </h1>
        <Image {...portrait} className="ed-portrait" alt="Portrait of Ivan Salinas, smiling, in a white barong" preload />
        {/* The same picture in inverted colours, seen only through the circle that follows the pointer. */}
        <div className="ed-spot" aria-hidden>
          <span className="ed-first">Ivan</span>
          <span className="ed-last">Salinas</span>
          <Image {...portrait} className="ed-portrait" alt="" />
        </div>
        <div className="ed-intro">
          <p className="ed-role">Full-stack developer</p>
          <p>I build web systems from the database to the screen, then train the people who use them.</p>
          <p className="ed-status">{settings.statusLine}</p>
          <div className="ed-actions">
            <a href="#work" className="ed-button ed-button-accent">See my work</a>
            <a href={profile.resumeUrl} download={profile.resumeFilename} className="ed-button">Download résumé</a>
          </div>
        </div>
        {shown.length > 0 && <ProjectBook books={shown.map(({ slug, cover, line, shots }) => ({ slug, cover, line, image: shots[0].src }))} />}
      </HeroStage>

      <section id="work" className="ed-section" aria-labelledby="ed-work-title">
        <h2 id="ed-work-title">Three systems I have built</h2>
        {shown.map((item) => {
          const [shot] = item.shots;
          const picture = <Image className="ed-shot" src={shot.src} alt={shot.alt} width={shot.size[0]} height={shot.size[1]} sizes="(max-width: 899px) 92vw, 800px" />;
          return (
            <article key={item.slug} id={item.slug} className="ed-project">
              {item.slug === "rtms" ? (
                <div className="ed-members">
                  {picture}
                  {/* One dot for each member institution. */}
                  <div aria-hidden>
                    {Array.from({ length: 29 }, (_, i) => <i key={i} style={{ "--x": ((i * i * 31 + i * 7) % 23) - 11, "--y": ((i * i * 17 + i * 5) % 19) - 9 } as CSSProperties} />)}
                  </div>
                </div>
              ) : item.shots.length > 1 ? <ShotStrip name={item.cover} shots={item.shots} /> : picture}
              <div className="ed-project-text">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <p className="ed-facts">{item.facts}</p>
                <p className="ed-links">
                  <TrackedLink href={`/work/${item.slug}`} event={{ type: "project_open", projectId: item.id }}>Read the case study<span className="visually-hidden">: {item.cover}</span></TrackedLink>
                  <ProjectLinks project={project(item.id)!} />
                </p>
              </div>
            </article>
          );
        })}
        {tcehub?.live_url && smartFarm?.live_url && (
          <p className="ed-also">
            I also built the controls and monitoring app for a{" "}
            <TrackedLink href={smartFarm.live_url} {...newTab} event={{ type: "outbound_click", projectId: 8, linkKind: "live_project" }}>smart indoor farm<NewTabNote /></TrackedLink>
            {" "}and a community site for{" "}
            <TrackedLink href={tcehub.live_url} {...newTab} event={{ type: "outbound_click", projectId: 5, linkKind: "live_project" }}>Toyota Camry owners<NewTabNote /></TrackedLink>.
          </p>
        )}
      </section>

      <section id="experience" className="ed-section ed-experience" aria-labelledby="ed-exp-title">
        <div>
          <h2 id="ed-exp-title">Experience</h2>
          <p>At Central Luzon State University I taught 150 to 250 IT students a semester, headed the research center’s information and communication division, and built systems its offices run on.</p>
          <p>My research has produced {portfolio.publications.filter((item) => item.status === "Published").length} published papers and 5 registered software copyrights.</p>
          <p><a className="ed-inline" href={profile.cvUrl} download={profile.cvFilename}>Download the full CV</a></p>
        </div>
        <ul>
          {timeline.map((entry) => (
            <li key={entry.id}>
              <h3>{entry.role}</h3>
              <p>{entry.organization}</p>
              <p className="ed-dates">{entry.start_date} to {entry.end_date ?? "present"}</p>
            </li>
          ))}
        </ul>
      </section>

      {testimonials.length > 0 && (
        <section className="ed-section ed-quotes" aria-labelledby="ed-quotes-title">
          <h2 id="ed-quotes-title">From people I have worked with</h2>
          {testimonials.map((item) => (
            <figure key={item.id}>
              <blockquote>{item.quote}</blockquote>
              <figcaption>{item.name}{item.role ? `, ${item.role}` : ""}</figcaption>
            </figure>
          ))}
        </section>
      )}
    </EditorialFrame>
  );
}
