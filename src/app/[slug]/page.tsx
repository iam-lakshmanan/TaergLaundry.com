import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { services, articles, bookingUrl } from "@/lib/content";
import { ServiceDetail, Breadcrumb, ButtonLink } from "@/components/ui";
export function generateStaticParams() {
  return [...services, ...articles].map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug),
    a = articles.find((a) => a.slug === slug);
  return {
    title: s?.title || a?.title,
    description:
      s?.intro || a?.blocks.find((b) => b.type === "p")?.text?.slice(0, 160),
    alternates: { canonical: `/${slug}/` },
    openGraph: { images: [{ url: s?.hero || a?.image || "" }] },
  };
}
export default async function ContentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (service) return <ServiceDetail service={service} />;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  return (
    <>
      <article>
        <header className="article-header container">
          <Breadcrumb
            title="Story"
            parent={{ href: "/blog/", label: "Journal" }}
          />
          <div className="article-title-wrap">
            <span className="eyebrow">The TAËRG Journal · Laundry</span>
            <h1>{article.title}</h1>
            <div className="article-byline">
              <span>By TAËRG Laundry</span>
              <span>
                {new Date(article.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span>{article.minutes} min read</span>
            </div>
          </div>
          <div className="article-cover">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              sizes="100vw"
            />
          </div>
        </header>
        <div className="article-content">
          {article.blocks.map((block, i) => {
            const text = block.text;
            if (block.type === "ul" || block.type === "ol") {
              const Tag = block.type as "ul" | "ol";
              return (
                <Tag key={i}>
                  {block.items?.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </Tag>
              );
            }
            if (block.type.startsWith("h")) return <h2 key={i}>{text}</h2>;
            if (block.type === "blockquote")
              return <blockquote key={i}>{text}</blockquote>;
            return <p key={i}>{text}</p>;
          })}
          {article.faqs.length > 0 && (
            <section className="article-faqs">
              <h2>Questions about garment care?</h2>
              {article.faqs.map((f) => (
                <details key={f.question}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </section>
          )}
        </div>
        <div className="article-end">
          <Link className="text-link" href="/blog/">
            ← Back to all stories
          </Link>
          <ButtonLink href={bookingUrl()}>Schedule a pickup</ButtonLink>
        </div>
      </article>
    </>
  );
}
