"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import {
  calendarFilePath,
  downloadICS,
  googleCalendarUrl,
  isMobileCalendarDevice,
} from "@/lib/calendar";
import { eventConfig } from "@/lib/config";
import { revealDelay } from "@/lib/reveal";

function GoogleCalendarIcon() {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <rect x="6" y="8" width="52" height="50" rx="10" fill="#fff" />
      <path
        d="M6 18c0-5.5 4.5-10 10-10h32c5.5 0 10 4.5 10 10v8H6v-8z"
        fill="#1a73e8"
      />
      <rect x="18" y="4" width="5" height="12" rx="2.5" fill="#ea4335" />
      <rect x="41" y="4" width="5" height="12" rx="2.5" fill="#ea4335" />
      <text
        x="32"
        y="46"
        textAnchor="middle"
        fill="#1a73e8"
        fontFamily="Arial, sans-serif"
        fontSize="20"
        fontWeight="700"
      >
        21
      </text>
    </svg>
  );
}

function AppleCalendarIcon() {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="12" fill="#fff" />
      <path
        d="M6 18c0-6.6 5.4-12 12-12h28c6.6 0 12 5.4 12 12v8H6v-8z"
        fill="#ff3b30"
      />
      <text
        x="32"
        y="46"
        textAnchor="middle"
        fill="#1d1d1f"
        fontFamily="Arial, sans-serif"
        fontSize="22"
        fontWeight="700"
      >
        21
      </text>
    </svg>
  );
}

export function CalendarButton() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const titleId = useId();
  const googleHref = googleCalendarUrl(eventConfig);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    document.body.style.overflow = "hidden";
    document.body.classList.add("calendar-modal-open");
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("calendar-modal-open");
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  function addToAppleCalendar(
    event: MouseEvent<HTMLAnchorElement>,
  ) {
    setOpen(false);
    if (isMobileCalendarDevice()) return;
    event.preventDefault();
    downloadICS(eventConfig);
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="btn btn-secondary reveal"
        style={{ animationDelay: revealDelay(5) }}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
      >
        Aggiungi al calendario
      </button>

      {open
        ? createPortal(
            <div className="site-overlay" onClick={() => setOpen(false)}>
              <div
                ref={dialogRef}
                id={panelId}
                className="site-modal calendar-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  ref={closeRef}
                  type="button"
                  className="site-modal-close"
                  aria-label="Chiudi"
                  onClick={() => setOpen(false)}
                >
                  ×
                </button>
                <p id={titleId} className="calendar-modal-title">
                  Aggiungi al calendario
                </p>
                <div className="calendar-choices">
                  <a
                    className="calendar-choice"
                    href={googleHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                  >
                    <GoogleCalendarIcon />
                    <span>Google Calendar</span>
                  </a>
                  <a
                    className="calendar-choice"
                    href={calendarFilePath}
                    onClick={addToAppleCalendar}
                  >
                    <AppleCalendarIcon />
                    <span>Calendario Apple</span>
                  </a>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
