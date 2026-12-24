import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Flower2,
  Shirt,
  Truck,
} from "lucide-react";
import { home, about, services, bookingUrl } from "@/lib/content";
import {
  SectionHeading,
  ButtonLink,
  Process,
  JournalPreview,
} from "@/components/ui";
import { ServiceExplorer, Faqs } from "@/components/interactive";
import { HeroVideoCarousel } from "@/components/hero-video-carousel";
import { QuickCallbackForm } from "@/components/quick-callback-form";
export const metadata: Metadata = { alternates: { canonical: "/" } };
export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <HeroVideoCarousel
          slides={[
            {
              src: "/videos/booking-confirmation-background.mp4",
              poster: services[0].categories[0].image,
              label: "Inside the TAERG Laundry studio",
            },
          ]}
        />
        <div className="care-strip">
          <div className="container">
            <div className="care-item">
              <Shirt size={19} strokeWidth={1.3} />
              <span>Fabric-specific care</span>
            </div>
            <div className="care-item">
              <Flower2 size={19} strokeWidth={1.3} />
              <span>SoftWash technology</span>
            </div>
            <div className="care-item">
              <BadgeCheck size={19} strokeWidth={1.3} />
              <span>Professional finishing</span>
            </div>
            <div className="care-item">
              <Truck size={19} strokeWidth={1.3} />
              <span>Doorstep pickup &amp; delivery</span>
            </div>
          </div>
        </div>
        <div className="container hero-callback">
          <div className="hero-callback-heading">
            <span className="eyebrow">Quick enquiry</span>
            <h2>Let's care for your clothes.</h2>
            <p>Choose your Chennai zone and request a call from our team.</p>
          </div>
          <QuickCallbackForm idPrefix="hero-enquiry" includeZone />
          <p className="hero-callback-note">
            Tap Send in WhatsApp to finish your callback request.
          </p>
        </div>
        <div className="container home-hero-grid">
          <div className="hero-copy">
            <div className="hero-heading">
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
            </div>
            <div className="hero-support">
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
          </div>
        </div>
      </section>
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
              alt="TAERG neighbourhood laundry studio"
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
              TAERG = GREAT,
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
                TAERG handled my silk sarees with great care. The pickup and
                delivery made the entire experience convenient, and the garments
                came back beautifully finished.
              </blockquote>
              <figcaption>
                <span className="person-initials">PR</span>
                <div>
                  Priya Ramanathan<span>TAERG customer</span>
                </div>
              </figcaption>
            </figure>
            <figure>
              <span className="quote-mark">“</span>
              <blockquote>
                I regularly send my office wear and premium garments to TAERG.
                The clothes come back clean, crisp and professionally finished,
                and doorstep pickup makes it effortless.
              </blockquote>
              <figcaption>
                <span className="person-initials">AK</span>
                <div>
                  Arjun Krishnan<span>TAERG customer</span>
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
                ? "Everything you need to know about how TAERG cares for your clothes and textiles."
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
