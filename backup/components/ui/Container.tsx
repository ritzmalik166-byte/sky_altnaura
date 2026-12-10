import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type ContainerProps<T extends ElementType> = {
  as?: T;
} & ComponentPropsWithoutRef<T>;

/**
 * Page width wrapper. The design is built on a 1440px frame with 80px
 * side gutters (1280px content). Gutters shrink on tablet and mobile.
 */
export function Container<T extends ElementType = "div">({
  as,
  className,
  ...props
}: ContainerProps<T>) {
  const Component = as ?? "div";
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-[1440px] px-5 md:px-10 xl:px-20",
        className,
      )}
      {...props}
    />
  );
}
