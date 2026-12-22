import type { Metadata, Viewport } from "next";
import { EditorialFrame } from "@/components/editorial/frame";
import { TestimonialForm } from "@/components/testimonial-form";

export const viewport: Viewport = { themeColor: "#f3f7f4" };
// Reached only by a link sent to someone: not linked from the site, not in the sitemap, not indexed.
export const metadata: Metadata = {
  title: "Leave a testimonial — Ivan Christian Salinas",
  description: "Worked with Ivan Salinas? Leave a short testimonial.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/testimonial" },
};

export default function TestimonialPage() {
  return (
    <EditorialFrame home="/">
      <section className="ed-case">
        <h1>Worked with me? Leave a testimonial</h1>
        <p className="ed-case-facts">I read each one before it appears on the site.</p>
        <TestimonialForm />
      </section>
    </EditorialFrame>
  );
}
