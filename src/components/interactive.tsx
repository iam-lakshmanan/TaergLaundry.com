"use client";
import { useState } from "react";
import { services, home } from "@/lib/content";
import { ServiceCard } from "./ui";
import { Plus, Minus, Search } from "lucide-react";
export function ServiceExplorer({
  searchable = false,
}: {
  searchable?: boolean;
}) {
  const [filter, setFilter] = useState("All services");
  const [query, setQuery] = useState("");
  const visible = services.filter(
    (s, i) =>
      (filter === "All services" ||
        (filter === "Your wardrobe" ? i < 5 : i >= 5)) &&
      `${s.title} ${s.summary}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <div className="service-tools">
        <div className="filter-tabs" role="group" aria-label="Filter services">
          {["All services", "Your wardrobe", "Your home"].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        {searchable ? (
          <label className="search-box">
            <Search size={16} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search services"
              placeholder="Find the care you need"
            />
          </label>
        ) : (
          <span className="service-count">
            A little expertise. For every fabric.
          </span>
        )}
      </div>
      <div className="services-grid">
        {visible.map((s) => (
          <ServiceCard service={s} index={services.indexOf(s)} key={s.slug} />
        ))}
      </div>
      {!visible.length && (
        <p className="empty-state" role="status">
          No matching services. Try a fabric or garment name.
        </p>
      )}
    </>
  );
}
export function Faqs() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {home.faqs.map((faq, i) => (
        <div
          className={`faq-item ${open === i ? "is-open" : ""}`}
          key={faq.question}
        >
          <h3>
            <button
              aria-expanded={open === i}
              aria-controls={`faq-${i}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span>{faq.question}</span>
              {open === i ? <Minus size={18} /> : <Plus size={18} />}
            </button>
          </h3>
          <div id={`faq-${i}`} hidden={open !== i}>
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
