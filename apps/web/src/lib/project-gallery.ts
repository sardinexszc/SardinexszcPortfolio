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
  ],
};
