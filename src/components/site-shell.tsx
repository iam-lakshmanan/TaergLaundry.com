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
  MessageCircle,
  Camera,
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
        <Link href="/" onClick={close} aria-label="TAËRG Laundry home">
          <Image
            src="/images/taerg-header-logo.png"
            alt="TAËRG Laundry"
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
            Journal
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
      <section className="closing-cta">
        <div className="container">
          <div>
            <span className="eyebrow">A little care goes a long way</span>
            <h2>
              Looking to get your
              <br />
              <em>clothes cleaned?</em>
            </h2>
          </div>
          <Link href={bookingUrl()} className="button button-light">
            Book a service
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="TAËRG Laundry home">
              <Image
                src="/images/taerg-footer-logo.jpeg"
                alt="TAËRG Laundry"
                width={1200}
                height={242}
                className="brand-logo-image"
                unoptimized
              />
            </Link>
            <p>
              Care beyond clean.
              <br />
              Right in your neighbourhood.
            </p>
            <div className="footer-socials">
              {socials.instagram && (
                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TAËRG on Instagram"
                >
                  <Camera size={18} />
                </a>
              )}
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with TAËRG on WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
          <div>
            <h3>OUR SERVICES</h3>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}/`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>EXPLORE</h3>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about-us/">Our story</Link>
              </li>
              <li>
                <Link href="/services/">Our services</Link>
              </li>
              <li>
                <Link href="/blog/">The TAËRG Journal</Link>
              </li>
              <li>
                <Link href="/contact/">Contact us</Link>
              </li>
            </ul>
          </div>
          <div className="footer-contact">
            <h3>COME SAY HELLO</h3>
            <a href={contact.maps} target="_blank" rel="noreferrer">
              {contact.address}
            </a>
            <a href={`tel:${contact.tel}`}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <span className="footer-location">
              Nolambur, Chennai <ArrowUpRight size={13} />
            </span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} Taerg Laundry. All rights reserved.
          </span>
          <div>
            <Link href="/contact/">Terms of Use</Link>
            <span>·</span>
            <Link href="/contact/">Privacy Policy</Link>
            <a href="#main" className="back-top">
              Back to top ↑
            </a>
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
        <MessageCircle size={21} />
        <span>Let’s talk care</span>
      </a>
    </>
  );
}
