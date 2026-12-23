"use client";

import { useRef, type FormEvent } from "react";
import { ChevronDown, MapPin, Phone, Send, UserRound } from "lucide-react";
import { contact } from "@/lib/content";

// Greater Chennai Corporation's fifteen administrative zones.
export const CHENNAI_ZONES = [
  "Thiruvotriyur",
  "Manali",
  "Madhavaram",
  "Tondiarpet",
  "Royapuram",
  "Thiru-Vi-Ka Nagar",
  "Ambattur",
  "Anna Nagar",
  "Teynampet",
  "Kodambakkam",
  "Valasaravakkam",
  "Alandur",
  "Adyar",
  "Perungudi",
  "Sholinganallur",
] as const;

export function QuickCallbackForm({
  includeZone = false,
  idPrefix,
  onSubmitted,
}: {
  includeZone?: boolean;
  idPrefix: string;
  onSubmitted?: () => void;
}) {
  const zoneInput = useRef<HTMLInputElement>(null);

  const requestCallback = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") || "").trim();
    const phone = String(fields.get("phone") || "").trim();
    const typedZone = String(fields.get("zone") || "").trim();
    const zone = CHENNAI_ZONES.find(
      (item) => item.toLowerCase() === typedZone.toLowerCase(),
    );
    if (includeZone && !zone) {
      zoneInput.current?.setCustomValidity(
        "Choose a Chennai zone from the list.",
      );
      zoneInput.current?.reportValidity();
      return;
    }
    if (!form.reportValidity()) return;
    const message = `Hello TAERG Laundry! Please call me about garment care.\n\nName: ${name}\nMobile: ${phone}${zone ? `\nChennai zone: ${zone}` : ""}`;
    window.open(
      `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    onSubmitted?.();
    form.reset();
  };

  return (
    <form className="quick-enquiry-form" onSubmit={requestCallback}>
      <div className="quick-enquiry-group">
        <label htmlFor={`${idPrefix}-name`}>Your name</label>
        <div className="quick-enquiry-field">
          <UserRound size={21} aria-hidden="true" />
          <input
            id={`${idPrefix}-name`}
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            placeholder="Enter your full name"
          />
        </div>
      </div>
      <div className="quick-enquiry-group">
        <label htmlFor={`${idPrefix}-phone`}>Mobile number</label>
        <div className="quick-enquiry-field">
          <Phone size={21} aria-hidden="true" />
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            required
            pattern="[6-9][0-9]{9}"
            minLength={10}
            maxLength={10}
            title="Enter a 10-digit Indian mobile number"
            placeholder="Enter 10-digit mobile number"
          />
        </div>
      </div>
      {includeZone && (
        <div className="quick-enquiry-group">
          <label htmlFor={`${idPrefix}-zone`}>Your Chennai zone</label>
          <div className="quick-enquiry-field">
            <MapPin size={21} aria-hidden="true" />
            <input
              ref={zoneInput}
              id={`${idPrefix}-zone`}
              name="zone"
              list={`${idPrefix}-zone-options`}
              required
              autoComplete="off"
              placeholder="Search or select a zone"
              onInput={() => zoneInput.current?.setCustomValidity("")}
            />
            <ChevronDown size={18} aria-hidden="true" />
          </div>
          <datalist id={`${idPrefix}-zone-options`}>
            {CHENNAI_ZONES.map((zone) => (
              <option key={zone} value={zone} />
            ))}
          </datalist>
        </div>
      )}
      <button className="quick-enquiry-submit" type="submit">
        <Send size={18} aria-hidden="true" /> Request a callback
      </button>
    </form>
  );
}
