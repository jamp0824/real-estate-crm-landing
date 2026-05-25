import Link from "next/link";

import { Section } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SIGNUP_ANCHOR_ID } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Bell, Phone } from "lucide-react";

const mockCustomers = [
  {
    name: "김○○",
    tag: "매수 희망",
    budget: "강남 5~7억",
    lastContact: "3일 전",
    status: "today",
    statusLabel: "오늘 연락",
  },
  {
    name: "박○○",
    tag: "전세 이사",
    budget: "마포 3억 이하",
    lastContact: "1주일 전",
    status: "today",
    statusLabel: "오늘 연락",
  },
  {
    name: "이○○",
    tag: "월세",
    budget: "서초 100만 이하",
    lastContact: "어제",
    status: "tomorrow",
    statusLabel: "내일 연락",
  },
];

export function HeroSection() {
  return (
    <Section
      id="hero"
      spacing="hero"
      className="border-b border-border/40 overflow-hidden"
      containerSize="default"
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
        {/* Left: Copy */}
        <div className="flex flex-col gap-6">
          <Badge variant="secondary" className="w-fit">
            공인중개사를 위한 고객관리
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl sm:leading-tight lg:text-5xl lg:leading-tight">
            오늘 연락할 손님을{" "}
            <span className="text-primary">놓치지 마세요.</span>
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            흩어진 중개 고객 메모를 한 곳에 정리하고, 오늘 연락할 고객을 바로
            확인하는 부동산 중개 고객 관리 노트
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={`#${SIGNUP_ANCHOR_ID}`}
              className={cn(buttonVariants({ size: "lg" }))}
            >
              무료로 사전 신청하기
            </Link>
            <p className="text-sm text-muted-foreground">출시 후 30일 무료 체험</p>
          </div>
        </div>

        {/* Right: Mock UI preview */}
        <div className="relative lg:block">
          <div className="mx-auto max-w-sm rounded-2xl border border-border bg-card shadow-xl shadow-foreground/5 overflow-hidden">
            {/* App header */}
            <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-3">
              <span className="text-sm font-semibold text-foreground">중개고객노트</span>
              <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                <Bell className="size-3" aria-hidden />
                오늘 연락 2명
              </span>
            </div>

            {/* Customer list */}
            <ul className="divide-y divide-border">
              {mockCustomers.map((c) => (
                <li key={c.name} className="flex items-start gap-3 px-4 py-3.5">
                  {/* Avatar placeholder */}
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground mt-0.5">
                    {c.name[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-foreground">{c.name}</span>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium",
                          c.status === "today"
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {c.statusLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {c.tag} · {c.budget}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground/70">
                      <Phone className="size-2.5" aria-hidden />
                      마지막 상담 {c.lastContact}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Bottom bar */}
            <div className="border-t border-border bg-muted/20 px-4 py-2.5">
              <p className="text-center text-xs text-muted-foreground">
                총 고객 24명 · 이번 달 계약 3건
              </p>
            </div>
          </div>

          {/* Decorative blur */}
          <div
            className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-primary/10 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-10 -left-10 size-32 rounded-full bg-primary/5 blur-2xl"
            aria-hidden
          />
        </div>
      </div>
    </Section>
  );
}
