import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "ink" | "muted" | "cyan" | "white";
type Variant =
  | "eyebrow"
  | "date"
  | "title"
  | "subtitle"
  | "section"
  | "label"
  | "value"
  | "body";

const variantClass: Record<Variant, string> = {
  eyebrow:
    "text-[length:var(--text-eyebrow)] font-light uppercase tracking-[0.14em] text-[color:var(--brand-cyan)]",
  date: "text-[length:var(--text-date)] font-extrabold leading-[0.98] tracking-[-0.02em] text-[color:var(--brand-white)] max-w-[12ch] tabular-nums",
  title:
    "text-[length:var(--text-title)] font-bold leading-[1.15] tracking-[-0.01em] text-[color:var(--brand-ink)]",
  subtitle:
    "text-[length:var(--text-subtitle)] font-light leading-[1.45] text-[color:var(--brand-muted)] max-w-[38ch]",
  section:
    "text-[length:var(--text-title)] font-bold leading-[1.15] tracking-[-0.01em] text-[color:var(--brand-white)]",
  label:
    "text-[length:var(--text-label)] font-light uppercase tracking-[0.08em] text-[color:var(--brand-cyan)]",
  value:
    "text-[length:var(--text-value)] font-bold leading-[1.2] text-[color:var(--brand-ink)]",
  body: "text-[length:var(--text-body)] font-light leading-[1.4] text-[color:var(--brand-muted)]",
};

const toneClass: Record<Tone, string> = {
  ink: "text-[color:var(--brand-ink)]",
  muted: "text-[color:var(--brand-muted)]",
  cyan: "text-[color:var(--brand-cyan)]",
  white: "text-[color:var(--brand-white)]",
};

type TextProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  variant?: Variant;
  tone?: Tone;
};

export function Text({
  as,
  children,
  className,
  variant = "body",
  tone,
}: TextProps) {
  const Comp =
    as ||
    (variant === "date"
      ? "h1"
      : variant === "title" || variant === "section"
        ? "h2"
        : variant === "label"
          ? "span"
          : "p");

  return (
    <Comp
      className={cn(
        "m-0 font-[family-name:var(--font-family-brand)]",
        variantClass[variant],
        tone && toneClass[tone],
        className
      )}
    >
      {children}
    </Comp>
  );
}
