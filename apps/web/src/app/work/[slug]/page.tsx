import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPortfolio } from "@/lib/api";
import { EditorialFrame, ProjectLinks } from "@/components/editorial/frame";
import { work } from "@/components/editorial/work";
import { VisitTracker } from "@/components/visit-tracker";

export const viewport: Viewport = { themeColor: "#f3f7f4" };

export const generateStaticParams = () => work.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = work.find((entry) => entry.slug === slug);
  if (!item) return {};
  const title = `${item.cover} — Ivan Christian Salinas`;
  const share = { title, description: item.line, images: [item.shots[0].src] };
  return {
    title,
    description: item.line,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { ...share, type: "article", url: `/work/${slug}` },
    twitter: { ...share, card: "summary_large_image" },
  };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const { projects } = await getPortfolio();
  // A project removed in the CMS also loses its case study.
  const shown = work.filter((entry) => projects.some((project) => project.id === entry.id));
  const index = shown.findIndex((entry) => entry.slug === slug);
  if (index < 0) notFound();

  const item = shown[index];
  const project = projects.find((entry) => entry.id === item.id)!;
  const next = shown[(index + 1) % shown.length];
  const [main, ...shots] = item.shots;
  const story = [["The problem", project.problem], ["My part", project.role], ["The result", project.outcome]].filter(([, text]) => text);

  return (
    <EditorialFrame home="/">
      <VisitTracker />
      <article className="ed-case">
        <a className="ed-inline" href={`/#${slug}`}>Back to all work</a>
        <h1>{item.title}</h1>
        <div className="ed-case-facts">
          <p className="ed-facts">{item.facts}</p>
          <p className="ed-links"><ProjectLinks project={project} /></p>
        </div>
        <Image className="ed-shot" src={main.src} alt={main.alt} width={main.size[0]} height={main.size[1]} sizes="(max-width: 1440px) 94vw, 1440px" preload />
        <div className="ed-case-story">
          {story.map(([heading, text]) => (
            <div key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </div>
          ))}
        </div>
        {shots.length > 0 && (
          <div className="ed-case-shots">
            {shots.map((shot) => (
              <figure key={shot.src}>
                <Image className="ed-shot" src={shot.src} alt={shot.alt} width={shot.size[0]} height={shot.size[1]} sizes="(max-width: 599px) 92vw, (max-width: 1440px) 94vw, 1440px" />
                <figcaption>{shot.label}</figcaption>
              </figure>
            ))}
          </div>
        )}
        {next.slug !== slug && <p className="ed-case-next">Next: <a className="ed-inline" href={`/work/${next.slug}`}>{next.title}</a></p>}
      </article>
    </EditorialFrame>
  );
}
