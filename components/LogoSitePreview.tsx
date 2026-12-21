import type { CSSProperties } from "react";
import { Logo, type LogoKind } from "@/components/primitives/Logo";

type PreviewKind = Extract<LogoKind, "mobilita" | "acutis">;

const sites: Record<PreviewKind, { href: string; name: string }> = {
  mobilita: {
    href: "https://www.mobilitacademy.it/",
    name: "Mobilita ITS Academy",
  },
  acutis: {
    href: "https://itcarloacutis.it/",
    name: "Istituto Tecnico Carlo Acutis",
  },
};

type LogoSitePreviewProps = {
  kind: PreviewKind;
  className?: string;
  style?: CSSProperties;
};

export function LogoSitePreview({
  kind,
  className,
  style,
}: LogoSitePreviewProps) {
  const site = sites[kind];

  return (
    <div
      className={className ? `logo-preview ${className}` : "logo-preview"}
      style={style}
    >
      <a
        className="logo-trigger"
        href={site.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={site.name}
        draggable={false}
      >
        <Logo kind={kind} />
      </a>
    </div>
  );
}
