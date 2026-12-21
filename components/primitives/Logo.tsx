import { cn } from "@/lib/cn";

export type LogoKind = "mobilita" | "alta" | "aslam" | "acutis";

const logos: Record<
  LogoKind,
  { src: string; alt: string; width: number; height: number; className: string }
> = {
  mobilita: {
    src: "/assets/mobilita-logo.svg",
    alt: "Mobilita ITS Academy",
    width: 220,
    height: 50,
    className: "logo logo-mobilita",
  },
  alta: {
    src: "/assets/alta-logo-white.svg",
    alt: "ALTA",
    width: 120,
    height: 50,
    className: "logo logo-alta",
  },
  aslam: {
    src: "/assets/aslam-logo.png",
    alt: "ASLAM",
    width: 180,
    height: 39,
    className: "logo logo-aslam",
  },
  acutis: {
    src: "/assets/acutis-logo.png",
    alt: "Istituto Tecnico Carlo Acutis",
    width: 200,
    height: 68,
    className: "logo logo-acutis",
  },
};

type LogoProps = {
  kind: LogoKind;
  className?: string;
  preview?: boolean;
};

export function Logo({ kind, className, preview }: LogoProps) {
  const logo = logos[kind];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      decoding="async"
      draggable={false}
      className={cn(logo.className, preview && "is-preview", className)}
    />
  );
}
