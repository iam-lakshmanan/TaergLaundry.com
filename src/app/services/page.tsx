import type { Metadata } from "next";
import { ServiceExplorer } from "@/components/interactive";
import { Breadcrumb } from "@/components/ui";
export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore all eight TAERG services: premium garments, traditional silk, wedding wear, executive and daily laundry, linen, curtains and carpets.",
  alternates: { canonical: "/services/" },
};
export default function ServicesPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <Breadcrumb title="Our services" />
          <span className="eyebrow">Every fabric has a story</span>
          <h1>
            The right care.
            <br />
            <em>For your whole world.</em>
          </h1>
          <p>
            Our premium laundry services bring professional, fabric-specific
            care to everything you wear and every textile you live with.
          </p>
        </div>
      </section>
      <section className="section services-page">
        <div className="container">
          <ServiceExplorer searchable />
        </div>
      </section>
    </>
  );
}
