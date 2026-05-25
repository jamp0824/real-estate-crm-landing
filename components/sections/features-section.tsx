import { Bell, BookOpen, UserRound } from "lucide-react";

import { Section } from "@/components/ui/section";

const features = [
  {
    icon: UserRound,
    title: "손님 정보를 카드 한 장에",
    description:
      "이름, 연락처, 희망 지역, 예산, 매물 조건까지 한 화면에 정리됩니다. 더 이상 카톡과 수첩을 오가며 찾을 필요 없습니다.",
    accent: "bg-blue-50 text-blue-600",
  },
  {
    icon: Bell,
    title: "오늘 연락할 손님 자동 알림",
    description:
      "다음 연락일을 설정해두면 당일 앱 열자마자 연락해야 할 손님 목록이 바로 보입니다. 중요한 연락을 절대 놓치지 않습니다.",
    accent: "bg-violet-50 text-violet-600",
  },
  {
    icon: BookOpen,
    title: "상담 이력 타임라인",
    description:
      '"그 손님 예산이 얼마였더라?" 상담할 때마다 메모를 남기면 언제, 어떤 매물을 안내했는지 한눈에 파악할 수 있습니다.',
    accent: "bg-emerald-50 text-emerald-600",
  },
] as const;

export function FeaturesSection() {
  return (
    <Section id="features" spacing="default" className="border-b border-border/40">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          이렇게 달라집니다
        </h2>
        <p className="mt-3 text-muted-foreground">
          복잡한 기능 없이, 중개 업무에 꼭 필요한 것만 담았습니다.
        </p>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-3">
        {features.map(({ icon: Icon, title, description, accent }) => (
          <li key={title} className="flex flex-col gap-4">
            <div className={`flex size-10 items-center justify-center rounded-xl ${accent}`}>
              <Icon className="size-5" aria-hidden />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-medium text-foreground">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
