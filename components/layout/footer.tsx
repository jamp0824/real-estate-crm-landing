import Link from "next/link";

import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <Container className="flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} 중개고객노트</p>
        <Link
          href="#signup"
          className="font-medium text-foreground transition-colors hover:text-foreground/80"
        >
          사전 신청하기
        </Link>
      </Container>
    </footer>
  );
}
