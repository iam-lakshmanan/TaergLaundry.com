"use client";

import { useEffect, useRef, type FormEvent } from "react";
import { Phone, Send, Sparkles, UserRound, X } from "lucide-react";
import { contact } from "@/lib/content";

const REOPEN_DELAY_MS = 20_000;

export function EnquiryPopup() {
  const dialog = useRef<HTMLDialogElement>(null);
  const reopenTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requested = useRef(false);

  useEffect(() => {
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
    return () => {
      if (reopenTimer.current) clearTimeout(reopenTimer.current);
    };
  }, []);

  const close = () => dialog.current?.close();

  const scheduleReopen = () => {
    if (requested.current) return;
    if (reopenTimer.current) clearTimeout(reopenTimer.current);
    reopenTimer.current = setTimeout(() => {
      if (dialog.current && !dialog.current.open) dialog.current.showModal();
    }, REOPEN_DELAY_MS);
  };

  const requestCallback = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const name = String(fields.get("name") || "").trim();
    const phone = String(fields.get("phone") || "").trim();
    const message = `Hello TAERG Laundry! Please call me about garment care.\n\nName: ${name}\nMobile: ${phone}`;
    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
    requested.current = true;
    window.open(url, "_blank", "noopener,noreferrer");
    close();
  };

  return (
    <dialog
      ref={dialog}
      className="enquiry-popup"
      aria-label="Quick garment care enquiry"
      onClose={scheduleReopen}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
    >
      <div className="enquiry-popup-content">
        <button
          type="button"
          className="enquiry-popup-close"
          onClick={close}
          aria-label="Close enquiry form"
        >
          <X size={23} />
        </button>
        <span className="enquiry-popup-tag">
          <Sparkles size={18} /> Quick enquiry
        </span>
        <h2>Care for your clothes starts here.</h2>
        <p className="enquiry-popup-description">
          Leave your name and number. Our Chennai team can call you back.
        </p>
        <form className="quick-enquiry-form" onSubmit={requestCallback}>
          <label htmlFor="quick-enquiry-name">Your name</label>
          <div className="quick-enquiry-field">
            <UserRound size={21} aria-hidden="true" />
            <input
              id="quick-enquiry-name"
              name="name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
              placeholder="Enter your full name"
            />
          </div>
          <label htmlFor="quick-enquiry-phone">Mobile number</label>
          <div className="quick-enquiry-field">
            <Phone size={21} aria-hidden="true" />
            <input
              id="quick-enquiry-phone"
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
          <button className="quick-enquiry-submit" type="submit">
            <Send size={18} aria-hidden="true" /> Request a callback
          </button>
        </form>
        <p className="enquiry-popup-note">
          Tap Send in WhatsApp to finish your callback request.
        </p>
      </div>
    </dialog>
  );
}
