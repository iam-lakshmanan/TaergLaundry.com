import type { Metadata } from "next";
import Image from "next/image";
import { about, bookingUrl, titleCase } from "@/lib/content";
import { Breadcrumb, ButtonLink } from "@/components/ui";
export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Meet TAËRG, India’s first pocket-sized live laundry, and founder Shobana Prabhu. World-class garment care in your neighbourhood.",
  alternates: { canonical: "/about-us/" },
};
export default function AboutPage() {
  const b = about.blocks;
  return (
    <>
      <section className="page-intro about-intro">
        <div className="container">
          <Breadcrumb title="Our story" />
          <span className="eyebrow">{b[0]}</span>
          <h1>
            TAËRG = GREAT,
            <br />
            <em>reversed.</em>
          </h1>
        </div>
      </section>
      <section className="section about-story">
        <div className="container story-grid">
          <div className="story-image">
            <Image
              src={about.images[0]}
              alt="TAËRG laundry studio in your neighbourhood"
              fill
              priority
              sizes="(max-width:800px) 100vw, 50vw"
            />
          </div>
          <div className="story-copy">
            <span className="eyebrow">Care beyond clean</span>
            <h2>{titleCase(b[2])}</h2>
            <p>{b[3]}</p>
            <h3>{titleCase(b[4])}</h3>
            <p>{b[5]}</p>
            <ButtonLink href={bookingUrl()}>Experience TAËRG</ButtonLink>
          </div>
        </div>
      </section>
      <section className="about-statement">
        <div className="container">
          <span aria-hidden="true">✳</span>
          <h2>{titleCase(b[6])}</h2>
        </div>
      </section>
      <section className="section founder-section">
        <div className="container founder-grid">
          <div>
            <span className="eyebrow">The person behind the care</span>
            <h2>{titleCase(b[7])}</h2>
            <span className="founder-role">{b[8]}</span>
            {b.slice(9).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="founder-image">
            <Image
              src={about.images[1]}
              alt="Shobana Prabhu, founder of TAËRG Laundry"
              fill
              sizes="(max-width:800px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>
    </>
  );
}
