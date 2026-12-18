"use client";

import { useEffect, useId, useRef, useState } from "react";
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
};

export function LogoSitePreview({ kind }: LogoSitePreviewProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const site = sites[kind];

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent | TouchEvent) {
      const target = event.target as Node | null;
      if (rootRef.current && target && !rootRef.current.contains(target)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="logo-preview">
      <button
        type="button"
        className="logo-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${site.name}: anteprima sito`}
        onClick={() => setOpen((value) => !value)}
      >
        <Logo kind={kind} />
      </button>

      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label={site.name}
          className="logo-popover"
        >
          <div className="logo-popover-card">
            <Logo kind={kind} preview />
          </div>
          <p className="logo-popover-name">{site.name}</p>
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
      ) : null}
    </div>
  );
}
