import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Camera,
  MessageCircle,
} from "lucide-react";
import { contact, socials } from "@/lib/content";
import { Breadcrumb } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";
export const metadata: Metadata = {
  title: "Contact & Book a Service",
  description:
    "Book garment care with TAERG Laundry in Nolambur, Chennai. Call +91 98407 72110 or prepare an enquiry for doorstep pickup.",
  alternates: { canonical: "/contact/" },
};
export default function ContactPage() {
  return (
    <>
      <section className="page-intro contact-intro">
        <div className="container">
          <Breadcrumb title="Contact us" />
          <span className="eyebrow">Get in touch</span>
          <h1>
            Let’s take better care
            <br />
            <em>of your clothes.</em>
          </h1>
          <p>
            From everyday clothing to premium garments, wedding wear and home
            textiles, speak with our team about your care requirements.
          </p>
        </div>
      </section>
      <section className="section contact-section" id="enquiry">
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="eyebrow">A conversation is a good start</span>
            <h2>
              Great care.
              <br />
              Just a hello away.
            </h2>
            <div className="contact-method">
              <Phone size={19} />
              <div>
                <h3>Call us</h3>
                <a href={`tel:${contact.tel}`}>
                  {contact.phone}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <div className="contact-method">
              <Mail size={19} />
              <div>
                <h3>Email us</h3>
                <a href={`mailto:${contact.email}`}>
                  {contact.email}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <div className="contact-method">
              <MapPin size={20} />
              <div>
                <h3>Visit us</h3>
                <a href={contact.maps} target="_blank" rel="noreferrer">
                  {contact.address}
                </a>
              </div>
            </div>
            <div className="contact-socials">
              <span className="eyebrow">Follow TAERG</span>
              {socials.instagram && (
                <a href={socials.instagram} target="_blank" rel="noreferrer">
                  <Camera size={17} />
                  Instagram
                  <ArrowUpRight size={14} />
                </a>
              )}
              {socials.facebook && (
                <a href={socials.facebook} target="_blank" rel="noreferrer">
                  Facebook
                  <ArrowUpRight size={14} />
                </a>
              )}
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} />
                WhatsApp
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <div className="enquiry-panel">
            <Suspense fallback={<p>Loading enquiry form…</p>}>
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </section>
      <section className="visit-section">
        <div className="container">
          <div>
            <span className="eyebrow">Find us</span>
            <h2>Visit TAERG Laundry.</h2>
            <p>Your neighbourhood studio in Nolambur, Chennai.</p>
            <a
              className="text-link"
              href={contact.maps}
              target="_blank"
              rel="noreferrer"
            >
              Get directions
              <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="location-card">
            <MapPin size={32} strokeWidth={1.2} />
            <h3>Nolambur, Chennai</h3>
            <p>{contact.address}</p>
            <a href={contact.maps} target="_blank" rel="noreferrer">
              Open in Google Maps
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
