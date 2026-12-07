// Extra screenshots shown in a project's case study, keyed by project slug. The first one is the case
// study's opening image; projects without an entry show their single CMS image.
export type Shot = { src: string; alt: string; label: string };

export const projectGalleries: Record<string, Shot[]> = {
  "crops-and-resources-rd-center": [
    { src: "/images/projects/crrdc/hero.webp", label: "Landing page", alt: "CRRDC landing page: the headline “Building a Sustainable Future Together” beside a frosted card with the center’s seal and key figures" },
    { src: "/images/projects/crrdc/about.webp", label: "About", alt: "CRRDC About section: the center’s history since 1976 and a row of figures for years, staff and projects" },
    { src: "/images/projects/crrdc/mission.webp", label: "Program components", alt: "CRRDC Program Components: mission and goal cards above lists of the divisions and R&D facilities" },
    { src: "/images/projects/crrdc/impact.webp", label: "Impact", alt: "CRRDC Impact section on a dark panel: research, innovation and extension figures and a progress summary" },
    { src: "/images/projects/crrdc/activities.webp", label: "Core activities", alt: "CRRDC Core Activities: photo cards for reforestation, environmental education and sustainable farming" },
    { src: "/images/projects/crrdc/contact.webp", label: "Contact", alt: "CRRDC Contact section: headquarters, phone and email details, a map, and a message form" },
    { src: "/images/projects/crrdc/portal-signin.webp", label: "Staff portal sign-in", alt: "CRRDC staff portal sign-in: a dark welcome panel beside a form that emails a passwordless sign-in link to approved CLSU accounts" },
    { src: "/images/projects/crrdc/portal-dashboard.webp", label: "Staff dashboard", alt: "CRRDC staff dashboard: cards for documents, active employees, projects and pending actions, beside a Needs Attention panel with the top priority" },
    { src: "/images/projects/crrdc/portal-dashboard-modules.webp", label: "Dashboard: module overview", alt: "CRRDC dashboard module overview: document status bars and a donut chart, project funding progress, intellectual property counts, and a date-range KPI picker" },
    { src: "/images/projects/crrdc/portal-people.webp", label: "People management", alt: "CRRDC People Management: Google Drive connection, academic and non-academic tabs, search and filters, and an employee card (personal details blurred)" },
    { src: "/images/projects/crrdc/portal-access.webp", label: "Portal access", alt: "CRRDC Portal Access: the email whitelist that controls who can sign in, with role, type, division and an active switch per person (personal details blurred)" },
    { src: "/images/projects/crrdc/portal-documents.webp", label: "Document management", alt: "CRRDC Document Management: filters by category, status, confidentiality and date, above a document list with approval status (uploader blurred)" },
    { src: "/images/projects/crrdc/portal-projects.webp", label: "Project management", alt: "CRRDC Project Management: funded and internally supported projects with leader, status, agency, amount and intellectual property status" },
    { src: "/images/projects/crrdc/portal-content.webp", label: "Website content (CMS)", alt: "CRRDC Content Management: section list for the public site and the banner editor with draft status, saved versions and history" },
  ],
};
