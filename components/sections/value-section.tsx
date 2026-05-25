import { FileSpreadsheet, MessageSquareOff, Search } from "lucide-react";

import { Section } from "@/components/ui/section";

const valueCards = [
  {
    icon: MessageSquareOff,
    title: "고객 메모가 카톡, 수첩, 엑셀에 흩어짐",
    description:
      "상담 내용과 조건이 여러 곳에 남아 있어, 손님별로 한눈에 보기 어렵습니다.",
  },
  {
    icon: FileSpreadsheet,
    title: "오늘 누구에게 연락해야 할지 놓침",
    description:
      "다음 연락일을 기억에만 의존하다 보면, 꼭 연락해야 할 날을 지나치기 쉽습니다.",
  },
  {
    icon: Search,
    title: "고객별 조건과 히스토리를 다시 찾기 어려움",
    description:
      '"그 손님 예산이 얼마였더라?" 매번 메시지와 메모를 뒤져야 합니다.',
  },
] as const;

export function ValueSection() {
  return (
    <Section id="value" spacing="default" className="border-b border-border/40">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          이런 불편, 익숙하시죠?
        </h2>
        <p className="mt-3 text-muted-foreground">
          중개고객노트는 흩어진 정보를 모아 오늘 할 일을 정리합니다.
        </p>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-6">
        {valueCards.map(({ icon: Icon, title, description }) => (
          <li
            key={title}
            className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md hover:shadow-foreground/5"
          >
            <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
              <Icon className="size-5" aria-hidden />
            </div>
            <h3 className="text-sm font-medium leading-snug text-foreground">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
