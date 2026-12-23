import { projectGalleries, type Shot } from "@/lib/project-gallery";

export type WorkShot = Shot & { size: [number, number] };

const pick = (gallery: string, sizes: Record<string, [number, number]>): WorkShot[] =>
  Object.entries(sizes).flatMap(([file, size]) => {
    const shot = projectGalleries[gallery].find((item) => item.src.endsWith(`/${file}.webp`));
    return shot ? [{ ...shot, size }] : [];
  });

// The three projects shown in full, on the landing page and at /work/<slug>. `id` is the stable project id
// in the CMS, which supplies the links and the case study text. The first shot is the project's main picture.
export const work = [
  {
    id: 2,
    slug: "rtms",
    cover: "Research monitoring",
    line: "29 institutions in Central Luzon report their research through this system.",
    title: "29 institutions report their research through one database",
    text: "Central Luzon’s agriculture research consortium used to track its projects through site visits and files on separate computers. I co-developed the real-time monitoring system that replaced them, and we trained the members in four sessions.",
    facts: "Laravel, PHP and MySQL. Built in one year with DOST-PCAARRD funding.",
    // The only public screen: everything else is behind the members' accounts.
    shots: [{ src: "/images/projects/rtms.webp", label: "Sign-in", alt: "Sign-in screen of the CLAARRDEC Real-Time Monitoring System, over the seals of its member institutions", size: [1920, 1200] }] as WorkShot[],
  },
  {
    id: 1,
    slug: "crrdc",
    cover: "Research center portal",
    line: "A public website and a staff portal in place of paper files and spreadsheets.",
    title: "A research center’s records in one place",
    text: "Finding a record at the CRRDC meant searching spreadsheets and filing cabinets. I led and built its public website and staff portal, with access set by role. It is in testing with one staff member in each of the center’s four divisions.",
    facts: "Next.js, TypeScript and Supabase. 18 modules, 32 tables, 3 roles.",
    shots: pick("crops-and-resources-rd-center", { hero: [1920, 1200], "portal-documents": [1901, 963], "portal-content": [1901, 960], "portal-signin": [1920, 1200] }),
  },
  {
    id: 7,
    slug: "warehouse",
    cover: "Disaster data warehouse",
    line: "Dashboard queries run 78 times faster, on data that has passed 36 quality rules.",
    title: "Disaster response data, 78 times faster to query",
    text: "Philippine disaster data sits with many agencies, in formats that do not line up. I designed a warehouse, pipeline and dashboards that bring it into one model. Its 36 quality rules caught all 19 types of error I planted.",
    facts: "PostgreSQL 17, Python, dbt and Next.js. Runs on synthetic data.",
    shots: pick("disaster-response-intelligence-warehouse", { executive: [1920, 1200], "data-exchange": [1920, 1200], "er-damage": [1920, 1255], etl: [1920, 973] }),
  },
];
