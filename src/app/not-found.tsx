import Link from "next/link";
export default function NotFound() {
  return (
    <section className="not-found container">
      <span className="eyebrow">404 · A little out of place</span>
      <h1>
        Let’s get you
        <br />
        <em>back home.</em>
      </h1>
      <p>
        We couldn’t find that page. Explore our services or get in touch for a
        little help.
      </p>
      <Link className="button" href="/">
        Back to home ↗
      </Link>
    </section>
  );
}
