import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

interface ContainerProps extends ComponentProps<"div"> {
  size?: "default" | "narrow" | "wide";
}

const sizeClasses = {
  default: "max-w-5xl",
  narrow: "max-w-3xl",
  wide: "max-w-6xl",
} as const;

function Container({
  className,
  size = "default",
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-8",
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
}

export { Container };
