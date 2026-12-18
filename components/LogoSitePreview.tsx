"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import { Logo, type LogoKind } from "@/components/primitives/Logo";

const sites: Record<LogoKind, { href: string; name: string }> = {
  mobilita: {
    href: "https://www.mobilitacademy.it/",
    name: "Mobilita ITS Academy",
  },
  aslam: {
    href: "https://www.aslam.it/",
    name: "ASLAM",
  },
  acutis: {
    href: "https://itcarloacutis.it/",
    name: "Istituto Tecnico Carlo Acutis",
  },
  alta: {
    href: "https://www.altadigital.it/",
    name: "ALTA",
  },
};

type LogoSitePreviewProps = {
  kind: Extract<LogoKind, "mobilita" | "aslam" | "acutis">;
  className?: string;
  style?: CSSProperties;
};

export function LogoSitePreview({
  kind,
  className,
  style,
}: LogoSitePreviewProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const titleId = useId();
  const site = sites[kind];

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    document.body.style.overflow = "hidden";
    document.body.classList.add("site-modal-open");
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
      document.body.classList.remove("site-modal-open");
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  return (
    <div
      className={className ? `logo-preview ${className}` : "logo-preview"}
      style={style}
    >
      <button
        ref={triggerRef}
        type="button"
        className="logo-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${site.name}: anteprima sito`}
        onClick={() => setOpen(true)}
      >
        <Logo kind={kind} />
      </button>

      {open
        ? createPortal(
            <div className="site-overlay" onClick={() => setOpen(false)}>
              <div
                ref={dialogRef}
                id={panelId}
                className="site-modal"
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
                <div className="logo-popover-card">
                  <Logo kind={kind} preview />
                </div>
                <p id={titleId} className="logo-popover-name">
                  {site.name}
                </p>
                <a
                  className="btn btn-primary"
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  Visita il sito
                </a>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
