import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Flower2,
  Shirt,
  Truck,
  Sparkles,
} from "lucide-react";
import { home, about, services, bookingUrl } from "@/lib/content";
import {
  SectionHeading,
  ButtonLink,
  Process,
  JournalPreview,
} from "@/components/ui";
import { ServiceExplorer, Faqs } from "@/components/interactive";
export const metadata: Metadata = { alternates: { canonical: "/" } };
export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="tiny-star">✳</span> Care beyond clean
            </span>
            <h1>
              India’s first
              <br />
              <em>pocket-sized</em>
              <br />
              live laundry.
            </h1>
            <p>{home.intro}</p>
            <div className="hero-actions">
              <ButtonLink href={bookingUrl()}>Book a service</ButtonLink>
              <Link href="/services/" className="text-link">
                Explore our care
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="hero-care-note">
              <Flower2 size={26} strokeWidth={1} />
              <div>
                <strong>Exceptional care. Every thread.</strong>
                <span>Powered by SoftWash WetCleaning</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo">
              <Image
                src={services[0].categories[0].image}
                alt="Thoughtfully cared-for premium garments"
                fill
                priority
                sizes="(max-width:800px) 100vw, 50vw"
              />
              <div className="hero-image-caption">
                <span>FOR THE PIECES YOU LOVE.</span>
                <span>And the ones you live in.</span>
              </div>
            </div>
            <div className="hero-inset">
              <Image
                src={services[5].image}
                alt="Fresh white home linen"
                fill
                sizes="240px"
              />
            </div>
            <div className="care-seal">
              <Flower2 size={27} strokeWidth={1} />
              <span>
                THE RIGHT CARE
                <br />
                FOR THE RIGHT FABRIC
              </span>
            </div>
            <span className="visual-side-note">YOUR CLOTHES. OUR CRAFT.</span>
          </div>
        </div>
        <div className="container hero-bottom">
          <span>Thoughtful care, right in your neighbourhood.</span>
          <a href="#our-services">
            Discover the TAËRG way
            <ArrowDown size={14} />
          </a>
          <span className="hero-edition">CHENNAI, INDIA</span>
        </div>
      </section>
      <div className="care-strip">
        <div className="container">
          <span>
            <Shirt size={19} strokeWidth={1.3} />
            Fabric-specific care
          </span>
          <span>
            <Flower2 size={19} strokeWidth={1.3} />
            SoftWash technology
          </span>
          <span>
            <Sparkles size={19} strokeWidth={1.3} />
            Professional finishing
          </span>
          <span>
            <Truck size={19} strokeWidth={1.3} />
            Doorstep pickup & delivery
          </span>
        </div>
      </div>
      <section className="section" id="our-services">
        <div className="container">
          <SectionHeading
            label="Considered care. Beautifully done."
            title="Our premium laundry services."
            text="From everyday essentials to your most treasured pieces."
          />
          <ServiceExplorer />
        </div>
      </section>
      <section className="story-section">
        <div className="container story-grid">
          <div className="story-image">
            <Image
              src={about.images[0]}
              alt="TAËRG neighbourhood laundry studio"
              fill
              sizes="(max-width:800px) 100vw, 50vw"
            />
            <span className="photo-label">
              WORLD-CLASS CARE. CLOSER TO HOME.
            </span>
          </div>
          <div className="story-copy">
            <span className="eyebrow">More than a name</span>
            <h2>
              TAËRG = GREAT,
              <br />
              <em>reversed.</em>
            </h2>
            <p>{about.blocks[3]}</p>
            <h3>The right care for the right fabric.</h3>
            <p>{about.blocks[5]}</p>
            <Link className="text-link" href="/about-us/">
              Get to know us
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <Process />
      <section className="luxury-section section">
        <div className="container">
          <div className="center-heading">
            <span className="eyebrow">For the pieces that matter</span>
            <h2>Luxury garment care.</h2>
            <p>Special garments. Special attention.</p>
          </div>
          <div className="brand-grid">
            {home.brands.map((src, i) => (
              <div className="brand-logo" key={src}>
                <Image
                  src={src}
                  alt={`Luxury garment label ${i + 1}`}
                  fill
                  sizes="160px"
                />
              </div>
            ))}
          </div>
          <div className="center-link">
            <Link className="text-link" href="/premium-garment-care/">
              Explore premium garment care
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section equipment-section">
        <div className="container">
          <SectionHeading
            label="Great care starts with great technology"
            title="We use the world’s best equipment and technology."
          />
          <div className="equipment-grid">
            {home.equipment.map((src, i) => (
              <div className="equipment-image" key={src}>
                <Image
                  src={src}
                  alt={`Professional laundry equipment and technology ${i + 1}`}
                  fill
                  sizes="(max-width:700px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section testimonial-section">
        <div className="container">
          <SectionHeading
            label="Our testimonials"
            title="Loved clothes. Happy people."
          />
          <div className="testimonials">
            <figure>
              <span className="quote-mark">“</span>
              <blockquote>
                TAËRG handled my silk sarees with great care. The pickup and
                delivery made the entire experience convenient, and the garments
                came back beautifully finished.
              </blockquote>
              <figcaption>
                <span className="person-initials">PR</span>
                <div>
                  Priya Ramanathan<span>TAËRG customer</span>
                </div>
              </figcaption>
            </figure>
            <figure>
              <span className="quote-mark">“</span>
              <blockquote>
                I regularly send my office wear and premium garments to TAËRG.
                The clothes come back clean, crisp and professionally finished,
                and doorstep pickup makes it effortless.
              </blockquote>
              <figcaption>
                <span className="person-initials">AK</span>
                <div>
                  Arjun Krishnan<span>TAËRG customer</span>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section faq-section">
        <div className="container faq-layout">
          <div>
            <span className="eyebrow">A little clarity</span>
            <h2>
              Questions about
              <br />
              <em>your garment care?</em>
            </h2>
            <p>
              {home.faqs.length
                ? "Everything you need to know about how TAËRG cares for your clothes and textiles."
                : ""}
            </p>
            <Link href="/contact/" className="text-link">
              Talk to our team
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <Faqs />
        </div>
      </section>
      <JournalPreview />
    </>
  );
}
