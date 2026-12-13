import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader, SiteFooter } from "@/components/site-shell";
import { contact } from "@/lib/content";
import "lenis/dist/lenis.css";
import "./globals.css";
import { PageTransitions } from "@/components/page-transitions";
import { SmoothScroll } from "@/components/smooth-scroll";
import { EnquiryPopup } from "@/components/enquiry-popup";
const sans = localFont({
  src: "../../public/fonts/roboto-variable.ttf",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});
const serif = localFont({
  src: [
    {
      path: "../../public/fonts/playfair-variable.ttf",
      style: "normal",
      weight: "400 900",
    },
    {
      path: "../../public/fonts/playfair-italic-variable.ttf",
      style: "italic",
      weight: "400 900",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://taerglaundry.com"),
  title: {
    default: "TAERG Laundry | Care Beyond Clean",
    template: "%s | TAERG Laundry",
  },
  description:
    "India’s first pocket-sized live laundry. Professional SoftWash wet cleaning, premium garment care and doorstep pickup in Nolambur, Chennai.",
  openGraph: {
    title: "TAERG Laundry — Care Beyond Clean",
    description:
      "Thoughtful care for everything you wear. Professional garment and home textile care in Chennai.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/young-man-holding-hands-with-elegant-woman-going-down-steps-scaled.webp",
        width: 1200,
        height: 630,
        alt: "TAERG premium garment care",
      },
    ],
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    name: "TAERG Laundry",
    url: "https://taerglaundry.com",
    telephone: contact.tel,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address,
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600095",
      addressCountry: "IN",
    },
  };
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${serif.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SmoothScroll />
        <PageTransitions />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <EnquiryPopup />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
