import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articles } from "@/lib/content";
import { Breadcrumb } from "@/components/ui";
import { ArrowUpRight } from "lucide-react";
export const metadata: Metadata = {
  title: "The TAËRG Journal",
  description:
    "Expert insights on fabrics, garment care, cleaning techniques and textile preservation. Explore the TAËRG Journal.",
  alternates: { canonical: "/blog/" },
};
export default function BlogPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <Breadcrumb title="Journal" />
          <span className="eyebrow">A closer look at care</span>
          <h1>
            The TAËRG
            <br />
            <em>Journal.</em>
          </h1>
          <p>
            Explore expert insights on fabrics, garment care, cleaning
            techniques and textile preservation — helping you understand what
            your clothes need and why the right care matters.
          </p>
        </div>
      </section>
      <section className="section journal-page">
        <div className="container">
          <div className="journal-label">
            <span>ALL STORIES</span>
            <span>04 ARTICLES</span>
          </div>
          <div className="journal-grid journal-all">
            {articles.map((a) => (
              <Link href={`/${a.slug}/`} className="journal-card" key={a.slug}>
                <div className="journal-image">
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    sizes="(max-width:700px) 100vw, 50vw"
                  />
                </div>
                <div className="article-meta">
                  <span>
                    LAUNDRY ·{" "}
                    {new Date(a.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                  <span>{a.minutes} min read</span>
                </div>
                <h2>{a.title}</h2>
                <span className="text-link">
                  Read story
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
