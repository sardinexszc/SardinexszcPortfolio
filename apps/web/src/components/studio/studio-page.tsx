import Image from "next/image";
import { ArrowDown, ArrowUpRight, Building2, Code2, Cpu, Database, Download, Github, Layers, Linkedin, Mail, MapPin, Quote } from "lucide-react";
import type { Portfolio } from "@/lib/types";
import { profile } from "@/lib/profile";
import { isAllowedImage } from "@/lib/work-projects";
import { StudioHeader, type NavItem } from "./studio-header";
import { StudioProjects } from "./studio-projects";
import { TechIcon } from "../tech-icon";
import { TestimonialForm } from "../testimonial-form";
import { TrackedLink } from "../tracked-elements";
import Link from "next/link";
import { GlyphIntro } from "../glyph-intro";
import { ClipReveal, MagneticPill, Parallax } from "../home-parts";
import { CountUp, PointerFx } from "./studio-motion";
import "./studio.css";

const nav: NavItem[] = [
  { href: "#work", label: "Work" },
  { href: "#practice", label: "Practice" },
  { href: "#disciplines", label: "Disciplines" },
  { href: "#recognition", label: "Recognition" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
  { href: "/shop", label: "Shop" },
];

const ipStatus = (detail: string) => (/pending/i.test(detail) ? "Pending" : /published/i.test(detail) ? "Published" : "Registered");
const serviceIcons = { code: Code2, database: Database, cpu: Cpu };
// A plausible year only: "PH 12023050744, 2025" must give 2025, not 1202.
const firstYear = (text: string) => Number(text.match(/\b(?:19|20)\d{2}\b/)?.[0]) || null;

// Section titles carry their accent as colour on the last word, never as a different font.
export function Accent({ text }: { text: string }) {
  const trimmed = text.trim();
  const cut = trimmed.lastIndexOf(" ");
  if (cut < 0) return <span className="s-accent">{trimmed}</span>;
  return <>{trimmed.slice(0, cut + 1)}<span className="s-accent">{trimmed.slice(cut + 1)}</span></>;
}

export function StudioPage({ portfolio }: { portfolio: Portfolio }) {
  const { settings: s, projects, timeline, publications, ipItems, testimonials } = portfolio;
  const [featured, ...moreTestimonials] = testimonials;
  // Facts are counted from the content, so they stay true as it changes.
  const startYears = timeline.filter((entry) => entry.type === "experience").map((entry) => firstYear(entry.start_date)).filter((year): year is number => year !== null);
  const since = startYears.length ? Math.min(...startYears) : null;
  const liveCount = projects.filter((project) => project.live_url).length;
  const statement = s.aboutStatement.replace(/[.\s]+$/, "") + ".";
  const stats = [
    since ? { figure: `${new Date().getFullYear() - since}`, label: "Years building systems" } : null,
    { figure: `${publications.length}`, label: ipItems.length ? `Publications, plus ${ipItems.length} IP filings` : "Publications" },
    s.institutions.length ? { figure: `${s.institutions.length}`, label: "Institutions worked with" } : null,
  ].filter((stat) => stat !== null);
  const recognition = [
    ...publications.map((item) => ({ key: `p${item.id}`, year: firstYear(item.venue), venue: item.venue.replace(/,?\s*(?:19|20)\d{2}$/, ""), title: item.title, status: item.status as string, href: item.doi ? `https://doi.org/${item.doi}` : null, proof: "DOI" })),
    ...ipItems.map((item) => ({ key: `i${item.id}`, year: firstYear(item.detail), venue: "Intellectual property", title: item.title, status: ipStatus(item.detail), href: item.proof_url || null, proof: "official record" })),
  ];

  return (
    <div className="studio pf">
      {/* "pf" lets the glyph intro flag its states (pf-intro-active, pf-intro-done, pf-intro-dark) on the page root.
          Without JavaScript the intro never hands over, so the header is shown outright. */}
      <noscript><style>{".studio .s-header { scale: 1 !important; opacity: 1 !important; pointer-events: auto !important; }"}</style></noscript>
      <StudioHeader items={nav} />
      <PointerFx />
      <main id="main-content">
        <GlyphIntro />
        <section id="top" className="s-hero studio-backdrop" aria-labelledby="hero-title">
          <div className="s-hero-grid studio-grid" aria-hidden="true" />
          <div className="s-wrap s-hero-inner">
            <div className="s-hero-copy">
              <p className="eyebrow">{s.statusLine}</p>
              <h1 id="hero-title" className="s-hero-title"><span className="visually-hidden">Ivan Salinas, {s.roleLine}. </span><Accent text={statement} /></h1>
              <p className="s-lead">{s.aboutCardTitle}</p>
              <div className="s-actions">
                <MagneticPill className="btn btn-primary" href={profile.resumeUrl} download={profile.resumeFilename}>Download my résumé<span className="btn-arrow" aria-hidden="true"><ArrowDown size={18} /></span></MagneticPill>
                <a className="btn btn-secondary" href="#work">View selected work</a>
              </div>
            </div>

            <div className="s-hero-visual">
              <div className="blob blob-field" style={{ width: "34rem", height: "34rem", right: "-6rem", top: "-4rem" }} aria-hidden="true" />
              <div className="blob blob-slate" style={{ width: "22rem", height: "22rem", left: "-4rem", bottom: "0" }} aria-hidden="true" />
              <figure className="s-hero-card glass studio-float" data-glow>
                <div className="s-hero-photo">
                  {isAllowedImage(s.heroImage)
                    ? <ClipReveal className="s-reveal" delay={0.15}><Parallax><Image src={s.heroImage} alt="Ivan Salinas by the sea" fill preload quality={90} sizes="(max-width: 899px) 240vw, 1360px" /></Parallax></ClipReveal>
                    : <span className="s-monogram s-monogram-lg" aria-hidden="true">IS</span>}
                </div>
                <figcaption className="s-hero-caption">
                  <span className="s-hero-role">{s.roleLine}</span>
                  <span className="chip mono s-hero-tag"><MapPin size={14} aria-hidden="true" />{since ? `Est. ${since} · ` : ""}Philippines · Remote</span>
                </figcaption>
              </figure>
              <div className="s-hero-stats">
                <div className="s-stat-card s-stat-dark on-dark"><span className="s-stat-num">{projects.length}</span><span className="s-stat-label">Systems shipped</span></div>
                <div className="s-stat-card glass"><span className="s-stat-num">{liveCount}</span><span className="s-stat-label">Live in production</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="s-section" aria-labelledby="work-title">
          <div className="blob blob-field" style={{ width: "36rem", height: "36rem", left: "-12rem", top: "18rem" }} aria-hidden="true" />
          <div className="s-wrap">
            <header className="s-section-head">
              <p className="eyebrow">Selected work · {String(projects.length).padStart(2, "0")}</p>
              <h2 id="work-title" className="s-title"><Accent text="Selected work" /></h2>
              <p className="s-lead">{s.projectsIntro}</p>
            </header>
            <StudioProjects projects={projects} />
          </div>
        </section>

        <section id="practice" className="s-section" aria-labelledby="practice-title">
          <div className="s-wrap">
            <div className="s-about">
              <div className="s-about-copy">
                <p className="eyebrow">Practice</p>
                <h2 id="practice-title" className="s-title"><Accent text={s.portraitTitle} /></h2>
                <p className="s-lead">{s.heroIntro}</p>
                <p className="s-about-note">{s.statusSub}</p>
              </div>
              <div className="s-about-media">
                <div className="blob blob-field" style={{ width: "30rem", height: "30rem", right: "-8rem", top: "-3rem" }} aria-hidden="true" />
                <div className="blob blob-red" style={{ width: "18rem", height: "18rem", left: "-3rem", bottom: "2rem" }} aria-hidden="true" />
                {isAllowedImage(s.portraitImage) ? (
                  <figure className="s-about-frame glass" data-tilt data-glow>
                    <div className="s-about-photo"><Parallax><Image src={s.portraitImage} alt="Ivan Salinas in formal attire" fill quality={90} sizes="(max-width: 899px) 100vw, 680px" /></Parallax></div>
                    <figcaption className="mono">{s.portraitSub}</figcaption>
                  </figure>
                ) : null}
              </div>
            </div>
            <dl className="s-stats">
              {stats.map((stat, i) => (
                <div key={stat.label} className="s-stats-cell">
                  <dt><span>{stat.label}</span><span className="mono">{String(i + 1).padStart(2, "0")}</span></dt>
                  <dd><CountUp value={stat.figure} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="disciplines" className="s-section" aria-labelledby="disciplines-title">
          <div className="s-wrap">
            <header className="s-section-head">
              <p className="eyebrow">Disciplines · {String(s.services.length).padStart(2, "0")}</p>
              <h2 id="disciplines-title" className="s-title"><Accent text={`${s.capabilitiesStatement} ${s.capabilitiesStatementMuted}`} /></h2>
            </header>
            <div className="blob blob-field" style={{ width: "40rem", height: "30rem", left: "10%", top: "10rem" }} aria-hidden="true" />
            <div className="blob blob-red" style={{ width: "22rem", height: "22rem", right: "5%", top: "6rem" }} aria-hidden="true" />
            <div className="s-skills">
              <div className="s-card s-card-list glass s-col-7" data-tilt data-glow>
                <ol className="s-numbered">
                  {s.services.map(({ icon, title, text }, i) => {
                    const Icon = serviceIcons[icon] ?? Code2;
                    return (
                      <li key={title}>
                        <span className="mono s-num">{String(i + 1).padStart(2, "0")}</span>
                        <div>
                          <h3><Icon size={18} aria-hidden="true" />{title}</h3>
                          <p>{text}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
              {s.heroStack.length ? (
                <div className="s-card glass s-col-5" data-tilt data-glow>
                  <span className="icon-tile"><Layers size={22} aria-hidden="true" /></span>
                  <h3 className="s-card-title">Everyday stack</h3>
                  <ul className="s-chips" aria-label="Everyday stack">
                    {s.heroStack.map((tech) => <li key={tech} className="chip"><TechIcon name={tech} size={15} />{tech}</li>)}
                  </ul>
                </div>
              ) : null}
              {s.institutions.length ? (
                <div className="s-card s-card-dark on-dark s-col-12" data-glow>
                  <div className="blob" style={{ width: "26rem", height: "26rem", right: "-6rem", top: "-10rem", background: "rgb(122 140 162 / .4)" }} aria-hidden="true" />
                  <div className="blob" style={{ width: "16rem", height: "16rem", left: "30%", bottom: "-10rem", background: "rgb(239 34 60 / .16)" }} aria-hidden="true" />
                  <span className="icon-tile s-tile-on-dark"><Building2 size={22} aria-hidden="true" /></span>
                  <h3 className="s-card-title">Worked with</h3>
                  <ul className="s-chips s-chips-lg" aria-label="Institutions worked with">
                    {s.institutions.map((name) => <li key={name} className="chip">{name}</li>)}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {recognition.length ? (
          <section id="recognition" className="s-section" aria-labelledby="recognition-title">
            <div className="s-wrap">
              <header className="s-section-head">
                <p className="eyebrow">Recognition · {String(recognition.length).padStart(2, "0")}</p>
                <h2 id="recognition-title" className="s-title"><Accent text={`${s.researchStatement} ${s.researchStatementMuted}`} /></h2>
              </header>
              <ol className="s-card glass s-recognition">
                {recognition.map((item, i) => (
                  <li key={item.key}>
                    <span className="mono s-num">{String(i + 1).padStart(2, "0")}</span>
                    <div className="s-rec-body">
                      <span className="mono s-rec-meta">{item.year ? `${item.year} · ` : ""}{item.venue}</span>
                      <h3>{item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer">{item.title}<ArrowUpRight size={16} aria-hidden="true" /><span className="visually-hidden"> ({item.proof}, opens in a new tab)</span></a> : item.title}</h3>
                    </div>
                    <span className="chip s-status" data-status={item.status}>{item.status}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        {/* Only approved testimonials reach this page. With none yet, the section is just the invitation. */}
        <section id="testimonials" className="s-section" aria-labelledby="testimonials-title">
          <div className="blob blob-slate" style={{ width: "34rem", height: "28rem", right: "-8rem", top: "4rem" }} aria-hidden="true" />
          <div className="s-wrap">
            <header className="s-section-head">
              <p className="eyebrow">Testimonials{testimonials.length ? ` · ${String(testimonials.length).padStart(2, "0")}` : ""}</p>
              <h2 id="testimonials-title" className="s-title"><Accent text="Kind words" /></h2>
            </header>
            {featured ? (
              <figure className="s-card glass s-quote">
                <Quote size={28} aria-hidden="true" />
                <blockquote>“{featured.quote}”</blockquote>
                <figcaption className="mono">{featured.name}{featured.role ? ` · ${featured.role}` : ""} · {featured.relationship}</figcaption>
              </figure>
            ) : null}
            {moreTestimonials.length ? (
              <ul className="s-quotes">
                {moreTestimonials.map((item) => (
                  <li key={item.id} className="s-card glass">
                    <blockquote>“{item.quote}”</blockquote>
                    <p className="mono">{item.name}{item.role ? ` · ${item.role}` : ""} · {item.relationship}</p>
                  </li>
                ))}
              </ul>
            ) : null}
            <details className="s-card glass s-tcta">
              <summary><span>Worked with me? Leave a testimonial</span><span className="round-btn" aria-hidden="true"><ArrowDown size={18} /></span></summary>
              <TestimonialForm />
            </details>
          </div>
        </section>

        <section id="contact" className="s-section" aria-labelledby="contact-title">
          <div className="blob blob-field" style={{ width: "38rem", height: "30rem", left: "-10rem", top: "8rem" }} aria-hidden="true" />
          <div className="blob blob-red" style={{ width: "20rem", height: "20rem", right: "8%", top: "2rem" }} aria-hidden="true" />
          <div className="s-wrap s-contact">
            <div className="s-contact-main">
              <header className="s-section-head">
                <p className="eyebrow">Contact</p>
                <h2 id="contact-title" className="s-title"><Accent text={s.contactLead} /></h2>
                <p className="s-lead">{s.contactStrong}</p>
              </header>
              <ul className="s-card glass s-contact-list">
                <li><span className="icon-tile"><Mail size={20} aria-hidden="true" /></span><div><span className="mono">Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div></li>
                <li><span className="icon-tile"><MapPin size={20} aria-hidden="true" /></span><div><span className="mono">Location</span><span>{profile.location}</span></div></li>
                <li><span className="icon-tile"><Download size={20} aria-hidden="true" /></span><div><span className="mono">Documents</span><span className="s-contact-docs"><a href={profile.resumeUrl} download={profile.resumeFilename}>Résumé</a><a href={profile.cvUrl} download={profile.cvFilename}>Full CV</a></span></div></li>
                <li className="s-contact-social">
                  <span className="mono">Elsewhere</span>
                  <div>
                    <TrackedLink className="round-btn" href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" event={{ type: "outbound_click", linkKind: "linkedin_profile" }}><Linkedin size={18} aria-hidden="true" /></TrackedLink>
                    <TrackedLink className="round-btn" href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" event={{ type: "outbound_click", linkKind: "github_profile" }}><Github size={18} aria-hidden="true" /></TrackedLink>
                  </div>
                </li>
              </ul>
            </div>
            <div className="s-card glass s-contact-card" role="group" aria-labelledby="contact-card-title" data-glow>
              <h3 id="contact-card-title" className="s-contact-card-title">Let’s <span className="s-accent">talk.</span></h3>
              <p className="mono s-contact-email">{profile.email}</p>
              <a className="btn btn-primary btn-block" href={`mailto:${profile.email}`}>Email me<span className="btn-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span></a>
              <a className="btn btn-secondary btn-block s-btn-center" href={profile.resumeUrl} download={profile.resumeFilename}><Download size={17} aria-hidden="true" />Download my résumé</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="s-footer on-dark">
        <div className="blob" style={{ width: "34rem", height: "34rem", left: "-8rem", top: "-12rem", background: "rgb(122 140 162 / .35)" }} aria-hidden="true" />
        <div className="blob" style={{ width: "24rem", height: "24rem", right: "-4rem", top: "4rem", background: "rgb(239 34 60 / .12)" }} aria-hidden="true" />
        <div className="s-footer-cols">
          <div className="s-footer-about">
            <span className="s-monogram s-monogram-light" aria-hidden="true">IS</span>
            <p>{s.roleLine}</p>
          </div>
          <nav aria-label="Footer">
            <h2 className="mono">Quick links</h2>
            <ul>
              {nav.map((item) => <li key={item.href}>{item.href.startsWith("#") ? <a href={item.href}>{item.label}</a> : <Link href={item.href}>{item.label}</Link>}</li>)}
            </ul>
          </nav>
          <div>
            <h2 className="mono">Elsewhere</h2>
            <ul>
              <li><TrackedLink href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" event={{ type: "outbound_click", linkKind: "linkedin_profile" }}>LinkedIn<span className="visually-hidden"> (opens in a new tab)</span></TrackedLink></li>
              <li><TrackedLink href={profile.githubUrl} target="_blank" rel="noopener noreferrer" event={{ type: "outbound_click", linkKind: "github_profile" }}>GitHub<span className="visually-hidden"> (opens in a new tab)</span></TrackedLink></li>
              <li><a href={profile.cvUrl} download={profile.cvFilename}>Full CV</a></li>
              <li><a href={profile.sourceUrl} target="_blank" rel="noopener noreferrer">View source<span className="visually-hidden"> (opens in a new tab)</span></a></li>
            </ul>
          </div>
        </div>
        {/* Drawn as SVG text fitted to an exact width (textLength), so the name always spans the panel and no
            letter is clipped, whatever the font or screen size. The font size makes the name naturally a little
            narrower than that (about 960 of 980 units), so the spacing only ever opens up: squeezing it made the
            I and v, and the a and s, run into each other. */}
        <svg className="s-footer-word" viewBox="0 0 1000 166" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="s-footer-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".28" />
              <stop offset="1" stopColor="#fff" stopOpacity=".02" />
            </linearGradient>
          </defs>
          <text x="500" y="150" textAnchor="middle" textLength="980" lengthAdjust="spacing" fill="url(#s-footer-fade)">Ivan Salinas</text>
        </svg>
        <div className="s-footer-bar">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </footer>
    </div>
  );
}
