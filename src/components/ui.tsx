import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import {
  services,
  articles,
  bookingUrl,
  titleCase,
  type Service,
} from "@/lib/content";
export function ButtonLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Link href={href} className={`button ${light ? "button-light" : ""}`}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function SectionHeading({
  label,
  title,
  text,
  children,
}: {
  label: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{label}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {children}
    </div>
  );
}
export function ServiceCard({
  service: s,
  index,
}: {
  service: Service;
  index: number;
}) {
  return (
    <Link className="service-card group" href={`/${s.slug}/`}>
      <div className="service-image">
        <Image
          src={s.image}
          alt={s.title}
          fill
          sizes="(max-width:600px) 100vw, (max-width:1000px) 50vw, 25vw"
        />
        <span className="image-arrow">
          <ArrowUpRight size={20} />
        </span>
      </div>
      <div className="service-card-heading">
        <h3>{s.title}</h3>
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>
      <p>{s.summary}</p>
    </Link>
  );
}
export function Process({ service = services[0] }: { service?: Service }) {
  return (
    <section className="section process-section">
      <div className="container">
        <SectionHeading
          label="The TAËRG difference"
          title={service.processHeading}
          text="The right care for the right fabric."
        />
        <div className="process-grid">
          {service.steps.map((step, i) => (
            <div className="process-step" key={step.title}>
              <span className="step-number">0{i + 1}</span>
              <div className="step-line" />
              <h3>{titleCase(step.title.replace(/^\d\.\s*/, ""))}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function JournalPreview() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          label="Notes on thoughtful care"
          title="The TAËRG Journal"
        >
          <Link className="text-link" href="/blog/">
            All stories
            <ArrowRight size={16} />
          </Link>
        </SectionHeading>
        <div className="journal-grid">
          {articles.slice(0, 3).map((a) => (
            <Link href={`/${a.slug}/`} className="journal-card" key={a.slug}>
              <div className="journal-image">
                <Image
                  src={a.image}
                  alt={a.title}
                  fill
                  sizes="(max-width:700px) 100vw, 33vw"
                />
              </div>
              <div className="article-meta">
                <span>FABRIC & CARE</span>
                <span>{a.minutes} min read</span>
              </div>
              <h3>{a.title}</h3>
              <span className="text-link">
                Read story <ArrowUpRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Breadcrumb({
  title,
  parent,
}: {
  title: string;
  parent?: { href: string; label: string };
}) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumb">
      <Link href="/">Home</Link>
      <span>/</span>
      {parent && (
        <>
          <Link href={parent.href}>{parent.label}</Link>
          <span>/</span>
        </>
      )}
      <span aria-current="page">{title}</span>
    </nav>
  );
}
export function ServiceDetail({ service: s }: { service: Service }) {
  return (
    <>
      <section className="service-hero">
        <div className="container">
          <Breadcrumb
            title={s.title}
            parent={{ href: "/services/", label: "Our services" }}
          />
          <div className="detail-hero-grid">
            <div>
              <span className="eyebrow">
                Specialised garment & textile care
              </span>
              <h1>{s.title}</h1>
              <h2>{s.subtitle}</h2>
              <p>{s.intro}</p>
              <ButtonLink href={bookingUrl(s.slug)}>Book a service</ButtonLink>
              <span className="hero-footnote">
                Doorstep pickup & delivery · Chennai
              </span>
            </div>
            <div className="detail-hero-image">
              <Image
                src={s.image}
                alt={s.title}
                fill
                priority
                sizes="(max-width:800px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading label={s.label} title={s.heading} />
          <div className="category-grid">
            {s.categories.map((c) => (
              <article key={c.title}>
                <div className="category-image">
                  <Image
                    src={c.image}
                    alt={titleCase(c.title)}
                    fill
                    sizes="(max-width:600px) 100vw, (max-width:900px) 50vw, 25vw"
                  />
                </div>
                <h3>{titleCase(c.title)}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section concerns-section">
        <div className="container concerns-layout">
          <div>
            <span className="eyebrow">Small details. Considered care.</span>
            <h2>{s.concernHeading}</h2>
            <span className="large-asterisk" aria-hidden="true">
              ✳
            </span>
          </div>
          <div className="concerns-grid">
            {s.concerns.map((c, i) => (
              <article key={c.title}>
                <span className="eyebrow">0{i + 1}</span>
                <h3>{titleCase(c.title)}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Process service={s} />
      <section className="service-pickup">
        <div className="container">
          <span className="eyebrow">From your doorstep and back</span>
          <h2>{s.ctaTitle}</h2>
          <p>{s.ctaText}</p>
          <ButtonLink href={bookingUrl(s.slug)}>Schedule a pickup</ButtonLink>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            label="More ways we care"
            title="For the rest of your world."
          >
            <Link href="/services/" className="text-link">
              All services
              <ArrowRight size={16} />
            </Link>
          </SectionHeading>
          <div className="related-grid">
            {services
              .filter((other) => other.slug !== s.slug)
              .slice(0, 3)
              .map((other, i) => (
                <ServiceCard key={other.slug} service={other} index={i} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
