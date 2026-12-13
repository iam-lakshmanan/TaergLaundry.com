"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Phone,
  MapPin,
} from "lucide-react";
import { services, socials, contact, bookingUrl } from "@/lib/content";
const subscribeHydration = () => () => {};
export function SiteHeader() {
  const hydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false,
  );
  const path = usePathname();
  const [mobile, setMobile] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    function close(e: MouseEvent) {
      if (header.current && !e.composedPath().includes(header.current)) {
        setDropdown(false);
        setMobile(false);
      }
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDropdown(false);
        setMobile(false);
      }
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const close = () => {
    setMobile(false);
    setDropdown(false);
  };
  return (
    <header ref={header} className="site-header">
      <div className="topbar">
        <div className="container flex items-center justify-between">
          <span className="flex items-center gap-2">
            <MapPin size={12} /> Your neighbourhood garment care studio ·
            Chennai
          </span>
          <a href={`tel:${contact.tel}`} className="flex items-center gap-2">
            <Phone size={12} />
            {contact.phone}
          </a>
        </div>
      </div>
      <div className="container navbar">
        <Link href="/" onClick={close} aria-label="TAERG Laundry home">
          <Image
            src="/images/taerg-header-logo.png"
            alt="TAERG Laundry"
            width={1200}
            height={236}
            className="brand-logo-image"
            unoptimized
          />
        </Link>
        <nav
          className={mobile ? "main-nav open" : "main-nav"}
          aria-label="Main navigation"
        >
          <Link
            href="/"
            onClick={close}
            aria-current={path === "/" ? "page" : undefined}
          >
            Home
          </Link>
          <Link
            href="/about-us/"
            onClick={close}
            aria-current={path === "/about-us/" ? "page" : undefined}
          >
            Our story
          </Link>
          <div className="nav-services">
            <button
              aria-expanded={dropdown}
              disabled={!hydrated}
              aria-controls="services-menu"
              onClick={() => setDropdown(!dropdown)}
              className={
                path.includes("care") || path === "/services/"
                  ? "is-current"
                  : ""
              }
            >
              Our services
              <ChevronDown size={13} className={dropdown ? "rotate-180" : ""} />
            </button>
            {dropdown && (
              <div className="services-menu" id="services-menu">
                <span className="eyebrow">Care for every fabric</span>
                {services.map((s) => (
                  <Link href={`/${s.slug}/`} key={s.slug} onClick={close}>
                    {s.title}
                    <ArrowUpRight size={14} />
                  </Link>
                ))}
                <Link
                  href="/services/"
                  className="all-services-link"
                  onClick={close}
                >
                  Explore all services
                  <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </div>
          <Link
            href="/blog/"
            onClick={close}
            aria-current={path === "/blog/" ? "page" : undefined}
          >
            Blog
          </Link>
          <Link
            href="/contact/"
            onClick={close}
            aria-current={path === "/contact/" ? "page" : undefined}
          >
            Contact
          </Link>
          <Link
            className="button mobile-book"
            href={bookingUrl()}
            onClick={close}
          >
            Book a service
            <ArrowUpRight size={16} />
          </Link>
        </nav>
        <Link className="button nav-book" href={bookingUrl()}>
          Book a service
          <ArrowUpRight size={16} />
        </Link>
        <button
          className="menu-toggle"
          disabled={!hydrated}
          aria-label={mobile ? "Close navigation" : "Open navigation"}
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function SiteFooter() {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-logo-row">
          <Link href="/" className="footer-logo" aria-label="TAERG Laundry home">
            <Image src="/images/TaerG-Laundry-PNG-e1787148317667.webp" alt="TAERG Laundry" width={1200} height={242} unoptimized />
          </Link>
        </div>
        <div className="container footer-grid">
          <div className="footer-intro">
            <h2>Looking To Get<br />Your Clothes Cleaned?</h2>
            <Link href={bookingUrl()} className="footer-book">
              Book Now <span aria-hidden="true" />
            </Link>
            <div className="footer-socials" aria-label="Social media">
              {socials.instagram && (
                <a href={socials.instagram} target="_blank" rel="noreferrer" aria-label="TAERG on Instagram">
                  <svg viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" /></svg>
                </a>
              )}
              <span aria-label="Facebook"><strong className="social-facebook">f</strong></span>
              <span aria-label="YouTube"><svg viewBox="0 0 24 24" width="27" height="27" aria-hidden="true"><rect x="1" y="4" width="22" height="16" rx="5" fill="currentColor" /><path d="M10 8v8l6-4z" fill="#061f55" /></svg></span>
              <span aria-label="LinkedIn"><strong className="social-linkedin">in</strong></span>
            </div>
          </div>
          <div className="footer-links">
            <h3>SERVICES</h3>
            <ul>
              {[
                ["Premium Garment Care", "premium-garment-care"],
                ["Bridal Garment Care", "bridal-wedding-garment-care"],
                ["Executive Wear Care", "executive-wear-care"],
                ["Traditional Wear Care", "traditional-wear-care"],
                ["Daily Wear Laundry", "daily-wear-care"],
                ["Home & Corporate Linen Care", "home-corporate-linen-care"],
                ["Premium Curtain Care", "premium-curtain-care"],
                ["Premium Carpet Care", "premium-carpet-cleaning"],
              ].map(([label, slug]) => (
                <li key={slug}><Link href={`/${slug}/`}>{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer-links">
            <h3>NAVIGATION</h3>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about-us/">About</Link></li>
              <li><Link href="/contact/">Contact Us</Link></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h3>CONTACT</h3>
            <div className="footer-contact-item">
              <span>Address</span>
              <a href={contact.maps} target="_blank" rel="noreferrer">{contact.address}</a>
            </div>
            <div className="footer-contact-item">
              <span>Email Us:</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
            <div className="footer-contact-item">
              <span>Call Us:</span>
              <a href={`tel:${contact.tel}`}>{contact.phone}</a>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>Copyright © {new Date().getFullYear()} Taerg Laundry. All Rights Reserved.</span>
          <div>
            <Link href="/contact/">Terms of Use</Link>
            <span aria-hidden="true">|</span>
            <Link href="/contact/">Privacy Policy</Link>
          </div>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.25-.59-.5-.51-.67-.52h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.56-.35ZM12.01 21.62a9.84 9.84 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.87 9.87 0 0 1-1.51-5.26 9.89 9.89 0 0 1 9.88-9.89 9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.89 6.99 9.89 9.89 0 0 1-9.88 9.89ZM20.42 3.42A11.82 11.82 0 0 0 12.01 0C5.39 0 .01 5.39 0 12a11.9 11.9 0 0 0 1.61 5.98L0 24l6.19-1.62a11.92 11.92 0 0 0 5.72 1.45h.01C18.54 23.83 23.92 18.45 23.93 11.83a11.82 11.82 0 0 0-3.51-8.41Z" />
        </svg>
        <span>Let’s talk care</span>
      </a>
    </>
  );
}
