import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type BoxProps<T extends ElementType = "div"> = {
  as?: T;
  children?: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, "as" | "children" | "className">;

export function Box<T extends ElementType = "div">({
  as,
  children,
  className,
  ...rest
}: BoxProps<T>) {
  const Comp = (as || "div") as ElementType;
  return (
    <Comp className={cn(className)} {...rest}>
      {children}
    </Comp>
  );
}
