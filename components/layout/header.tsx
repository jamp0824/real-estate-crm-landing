import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const SIGNUP_ANCHOR = "#signup";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <Container className="flex h-14 items-center justify-between sm:h-16">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-foreground sm:text-base"
        >
          중개고객노트
        </Link>
        <Link
          href={SIGNUP_ANCHOR}
          className={cn(buttonVariants({ size: "sm" }))}
        >
          무료로 사전 신청하기
        </Link>
      </Container>
    </header>
  );
}
