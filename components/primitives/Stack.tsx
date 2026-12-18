import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Box } from "./Box";

type Gap = "xs" | "sm" | "md" | "lg" | "xl";

const gapClass: Record<Gap, string> = {
  xs: "gap-[var(--space-xs)]",
  sm: "gap-[var(--space-sm)]",
  md: "gap-[var(--space-md)]",
  lg: "gap-[var(--space-lg)]",
  xl: "gap-[var(--space-xl)]",
};

type StackProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  gap?: Gap;
  direction?: "column" | "row";
};

export function Stack({
  as = "div",
  children,
  className,
  gap = "md",
  direction = "column",
}: StackProps) {
  return (
    <Box
      as={as}
      className={cn(
        "flex",
        direction === "column" ? "flex-col" : "flex-row flex-wrap",
        gapClass[gap],
        className
      )}
    >
      {children}
    </Box>
  );
}

