"use client";

import { useEffect, useRef } from "react";
import { Sparkles, X } from "lucide-react";
import { QuickCallbackForm } from "@/components/quick-callback-form";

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
        <QuickCallbackForm
          idPrefix="popup-enquiry"
          onSubmitted={() => {
            requested.current = true;
            close();
          }}
        />
        <p className="enquiry-popup-note">
          Tap Send in WhatsApp to finish your callback request.
        </p>
      </div>
    </dialog>
  );
}
