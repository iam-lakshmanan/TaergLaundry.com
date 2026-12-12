"use client";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Check, MessageCircle, RotateCcw } from "lucide-react";
import { contact, services } from "@/lib/content";
export function EnquiryForm() {
  const params = useSearchParams();
  const chosen =
    services.find((s) => s.slug === params.get("service"))?.slug ?? "";
  const [values, setValues] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState<{ url: string; text: string } | null>(
    null,
  );
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const f = new FormData(form);
    setValues(
      Object.fromEntries([...f.entries()].map(([k, v]) => [k, String(v)])),
    );
    const service =
      services.find((s) => s.slug === f.get("service"))?.title ||
      "Help choosing the right care";
    const text = `Hello TAËRG! I’d like to enquire about ${service}.\n\nName: ${String(f.get("name")).trim()}\nPhone: ${String(f.get("phone")).trim()}\nEmail: ${String(f.get("email")).trim()}\nStreet address: ${String(f.get("address")).trim()}\n\n${String(f.get("message")).trim()}`;
    setDraft({
      url: `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`,
      text,
    });
  }
  if (draft)
    return (
      <div className="enquiry-ready" role="status">
        <span className="ready-icon">
          <Check size={28} />
        </span>
        <span className="eyebrow">One small step to better care</span>
        <h2>Your enquiry is ready.</h2>
        <p>
          Review your details below, then continue to WhatsApp. Your enquiry is
          sent when you tap Send there.
        </p>
        <pre>{draft.text}</pre>
        <a className="button" href={draft.url} target="_blank" rel="noreferrer">
          Continue on WhatsApp
          <MessageCircle size={18} />
        </a>
        <button
          className="text-link edit-enquiry"
          onClick={() => setDraft(null)}
        >
          <RotateCcw size={14} />
          Edit enquiry
        </button>
      </div>
    );
  return (
    <form className="enquiry-form" onSubmit={prepare}>
      <span className="eyebrow">Send an enquiry</span>
      <h2>How can we help?</h2>
      <p>Tell us a little about what needs care.</p>
      <div className="form-grid">
        <label>
          Your name <span>*</span>
          <input
            name="name"
            defaultValue={values.name || ""}
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            placeholder="Name"
          />
        </label>
        <label>
          Phone number <span>*</span>
          <input
            name="phone"
            defaultValue={values.phone || ""}
            type="tel"
            autoComplete="tel"
            required
            pattern="[+]?(?:[0-9] ?){10,15}"
            maxLength={18}
            title="Enter a phone number with 10 to 18 characters"
            placeholder="+91"
          />
        </label>
        <label className="full-field">
          Email address <span>*</span>
          <input
            name="email"
            defaultValue={values.email || ""}
            type="email"
            autoComplete="email"
            required
            maxLength={150}
            placeholder="you@example.com"
          />
        </label>
        <label className="full-field">
          Street address <span>*</span>
          <input
            name="address"
            defaultValue={values.address || ""}
            autoComplete="street-address"
            required
            minLength={5}
            maxLength={300}
            placeholder="Your pickup address"
          />
        </label>
        <label className="full-field">
          Select your service <span>*</span>
          <select
            name="service"
            required
            defaultValue={values.service || chosen}
          >
            <option value="" disabled>
              What can we take care of?
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="help">Help me choose</option>
          </select>
        </label>
        <label className="full-field">
          Your message
          <textarea
            name="message"
            defaultValue={values.message || ""}
            maxLength={2000}
            rows={3}
            placeholder="Tell us about your garments or preferred pickup…"
          />
        </label>
      </div>
      <button className="button" type="submit">
        Prepare my enquiry
        <ArrowUpRight size={17} />
      </button>
      <p className="form-note">
        Your details stay in this browser until you choose to send them on
        WhatsApp. No booking is confirmed by this form.
      </p>
    </form>
  );
}
