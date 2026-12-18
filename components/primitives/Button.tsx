"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";

const variantClass: Record<Variant, string> = {
  primary:
    "bg-[var(--brand-magenta)] text-[color:var(--brand-white)] border-transparent hover:bg-[var(--brand-magenta-hover)] focus-visible:bg-[var(--brand-magenta-hover)]",
  secondary:
    "bg-transparent text-[color:var(--brand-white)] border-white/55 hover:border-[color:var(--brand-white)] hover:bg-white/10 focus-visible:border-[color:var(--brand-white)] focus-visible:bg-white/10",
};

const baseClass = cn(
  "inline-flex min-h-[3.25rem] flex-1 items-center justify-center rounded-full border-2 px-[1.4rem] py-[0.9rem]",
  "font-[family-name:var(--font-family-brand)] text-[length:var(--text-button)] font-bold text-center",
  "transition-[transform,background-color,border-color,color] duration-150 ease-out",
  "active:scale-[0.98]",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--brand-cyan)]"
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: Variant;
};

export function Button({
  children,
  className,
  variant = "primary",
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        baseClass,
        "disabled:pointer-events-none disabled:opacity-55",
        variantClass[variant],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: Variant;
  disabled?: boolean;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  disabled,
  target,
  rel,
  onClick,
}: ButtonLinkProps) {
  if (disabled) {
    return (
      <span
        aria-disabled="true"
        title="Link di conferma in arrivo"
        className={cn(
          baseClass,
          "cursor-not-allowed opacity-55 no-underline",
          variantClass[variant],
          className
        )}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      className={cn(baseClass, "no-underline", variantClass[variant], className)}
    >
      {children}
    </a>
  );
}
