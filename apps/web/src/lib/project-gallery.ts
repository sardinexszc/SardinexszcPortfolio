// Extra screenshots shown in a project's case study, keyed by project slug. The first one is the case
// study's opening image; projects without an entry show their single CMS image.
export type Shot = { src: string; alt: string; label: string };

export const projectGalleries: Record<string, Shot[]> = {
  // Captured in guest mode while the greenhouse's database was offline, so live readings show 0 and "Disconnected".
  "smart-indoor-farming-iot-system": [
    { src: "/images/projects/iot/dashboard.webp", label: "Dashboard", alt: "CLSU Smart Farm dashboard in guest mode: cards for temperature, humidity, light, soil nutrients, conductivity and moisture (captured while the sensors were offline)" },
    { src: "/images/projects/iot/controls.webp", label: "Controls and history", alt: "CLSU Smart Farm dashboard: automated controls for the auxiliary fan, fertigation pump and solar tracking, the multi-sensor history chart and local weather" },
    { src: "/images/projects/iot/temp-humidity.webp", label: "Temperature and humidity", alt: "CLSU Smart Farm microclimate telemetry page: ambient temperature and relative humidity with their target ranges (sensors offline at capture)" },
    { src: "/images/projects/iot/light.webp", label: "Light intensity", alt: "CLSU Smart Farm light intensity page: current illumination in lux and a sunlight saturation index with photoperiod status (sensors offline at capture)" },
    { src: "/images/projects/iot/soil-npk.webp", label: "Soil nutrients and pH", alt: "CLSU Smart Farm soil page: nitrogen, phosphorus and potassium, a soil pH scale, conductivity, moisture, a nutrient balance chart and agronomic recommendations" },
    { src: "/images/projects/iot/about.webp", label: "About the farm", alt: "About CLSU Smart Farm: precision agriculture for sustainable food security, with IoT telemetry, closed hydroponics and CLSU innovation" },
    { src: "/images/projects/iot/help.webp", label: "Help and docs", alt: "CLSU Smart Farm help center: frequently asked questions on ESP32 telemetry, automated controls, guest permissions, sensor calibration and data export" },
    { src: "/images/projects/iot/mobile.webp", label: "Dashboard on a phone", alt: "CLSU Smart Farm dashboard on a phone: the guest-mode notice and sensor cards stacked for a small screen" },
    { src: "/images/projects/iot/sign-in.webp", label: "Sign-in", alt: "CLSU Smart Farm sign-in: username or email and password, Google sign-in, and a guest preview option" },
  ],
  "disaster-response-intelligence-warehouse": [
    { src: "/images/projects/warehouse/executive.webp", label: "Executive overview", alt: "DRIW executive dashboard: total damage, deaths, people affected and relief figures for 2020–2025, damage cost by year and the costliest events (figures are synthetic, for demonstration)" },
    { src: "/images/projects/warehouse/operations.webp", label: "Operations", alt: "DRIW operations dashboard for one event: evacuation-center load, centers over capacity and median time to dispatch (synthetic figures)" },
    { src: "/images/projects/warehouse/logistics.webp", label: "Logistics", alt: "DRIW logistics dashboard: relief value by organization and resource type, least-served provinces and coverage by province (synthetic figures)" },
    { src: "/images/projects/warehouse/data-exchange.webp", label: "Data exchange check", alt: "DRIW data exchange: an uploaded agency report checked row by row, with rows accepted, corrected, flagged or rejected and the reason for each" },
    { src: "/images/projects/warehouse/about.webp", label: "About the warehouse", alt: "DRIW about page: the four layers from landing zone to data marts, the fact tables and their grain, and the simulated source systems" },
    { src: "/images/projects/warehouse/etl.webp", label: "ETL workflow", alt: "DRIW ETL workflow diagram: five source systems extracted, transformed with dbt, loaded into the star schema, aggregated into marts and delivered, with a quarantine for rejected rows" },
    { src: "/images/projects/warehouse/conceptual.webp", label: "Conceptual model", alt: "DRIW conceptual model: four business processes as fact tables sharing conformed dimensions such as hazard event, PSGC location and date" },
    { src: "/images/projects/warehouse/er-damage.webp", label: "Star schema (ER)", alt: "DRIW ER diagram of the damage-assessment star schema: the fact table linked to date, location, event, damage category and source-system dimensions" },
  ],
  tcehub: [
    { src: "/images/projects/tcehub/home.webp", label: "Home", alt: "TCEHub home page: “The Camry Owners’ Hub” over a night photo of a Camry, with the next meet and counts of shops, meets and journals" },
    { src: "/images/projects/tcehub/generations.webp", label: "Generation picker", alt: "TCEHub generation picker: tabs from XV10 to XV80 with the selected generation’s years, engines and matching shops and guides" },
    { src: "/images/projects/tcehub/shops.webp", label: "Shop directory", alt: "TCEHub shop directory: search, generation and region filters, service chips and shop cards" },
    { src: "/images/projects/tcehub/shops-mobile.webp", label: "Shop directory on a phone", alt: "TCEHub shop directory on a phone: the same search and filters stacked for a small screen" },
    { src: "/images/projects/tcehub/xv40.webp", label: "Generation page", alt: "TCEHub XV40 generation page: an overview, what owners should know, key specifications and a link to shops for the XV40" },
    { src: "/images/projects/tcehub/journal.webp", label: "Build journal", alt: "TCEHub build journal: the story “Rebuilding a 2004 XV30 as a daily driver” with its author, date and first section" },
    { src: "/images/projects/tcehub/events.webp", label: "Events", alt: "TCEHub events calendar: upcoming meets, cruises and shows with dates, times and locations" },
    { src: "/images/projects/tcehub/gallery.webp", label: "Photo album", alt: "TCEHub photo album “Morning light, good company”: a grid of Camry photos from a community meet" },
  ],
  "portfolio-and-analytics-platform": [
    { src: "/images/projects/portfolio/intro.webp", label: "Intro", alt: "Portfolio intro: the name “Ivan Salinas” fills the first screen before the scroll animation dives into the last letter" },
    { src: "/images/projects/portfolio/hero.webp", label: "Hero", alt: "Portfolio hero: the headline “I build systems people rely on, and keep them running” beside a glass photo card and live project counts" },
    { src: "/images/projects/portfolio/work.webp", label: "Selected work", alt: "Portfolio Selected work: a bento grid of project cards with category tags and frosted captions" },
    { src: "/images/projects/portfolio/case-study.webp", label: "Case study", alt: "Portfolio case study dialog: a screenshot gallery with previous and next buttons above the project’s title and summary" },
    { src: "/images/projects/portfolio/contact.webp", label: "Contact", alt: "Portfolio Contact section: email, location and document links beside a “Let’s talk” card" },
    { src: "/images/projects/portfolio/dashboard.webp", label: "Analytics dashboard", alt: "Portfolio admin dashboard with real figures: new visitors, résumé downloads, download rate and engaged visits, a 30-day trend chart and the projects recruiters click" },
    { src: "/images/projects/portfolio/audience.webp", label: "Audience and devices", alt: "Portfolio admin audience view: links followed, visitor countries and devices, browsers, and time spent exploring (city names blurred)" },
    { src: "/images/projects/portfolio/content.webp", label: "Content editor (CMS)", alt: "Portfolio admin content editor: tabs for site copy, projects, experience, publications and more, with the hero fields and photo upload" },
  ],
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
