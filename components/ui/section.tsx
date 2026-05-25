import type { ComponentProps } from "react";

import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

interface SectionProps extends ComponentProps<"section"> {
  containerSize?: "default" | "narrow" | "wide";
  spacing?: "default" | "compact" | "hero";
  contained?: boolean;
}

const spacingClasses = {
  default: "py-20 sm:py-24",
  compact: "py-14 sm:py-16",
  hero: "py-24 sm:py-32",
} as const;

function Section({
  className,
  containerSize = "default",
  spacing = "default",
  contained = true,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(spacingClasses[spacing], className)}
      {...props}
    >
      {contained ? (
        <Container size={containerSize}>{children}</Container>
      ) : (
        children
      )}
    </section>
  );
}

export { Section };
