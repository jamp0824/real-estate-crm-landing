# 중개고객노트 — 검증용 랜딩 PRD

> 목적: **예쁘게 보여주기 X, 신청자 확보 O**
> 중심축: **전환 흐름 + 사전 신청 폼**

---

## 1. 랜딩 페이지 섹션

각 섹션의 목적과 들어갈 핵심 요소입니다. CTA는 Hero / 가격 아래 / 마지막 3곳에 반복 배치합니다.

| # | 섹션 | 목적 | 핵심 요소 |
|---|------|------|-----------|
| 1 | Hero | 3초 안에 가치 전달 + 1차 CTA | 메인 카피, 서브 카피, CTA 버튼, 목업 미리보기(오늘 연락할 고객 화면) |
| 2 | 문제 제기 | "내 얘기다" 공감 | 중개사가 겪는 통증 3~4개 (연락 놓침, 엑셀 관리 한계, 조건 기억 안 남) |
| 3 | 해결 방법 | 한 줄 솔루션 선언 | "한 곳에서 관리" 핵심 메시지 + 대표 목업 1장 |
| 4 | 핵심 기능 4개 | 구체적 기능 인지 | 아이콘 + 제목 + 1줄 설명 카드 4개 |
| 5 | 사용 흐름 | "쉽다"는 인상 | 3단계 스텝 (등록 → 기록 → 오늘 확인) |
| 6 | 기존 방식 vs 사용 후 | 전환 동기 부여 | Before/After 비교 표 |
| 7 | 가격 가설 | WTP 노출 + 기대치 세팅 | 무료 체험 강조, 출시 후 가격 힌트 |
| 8 | **사전 신청 폼** | **전환(가장 중요)** | 폼 + "30일 무료 체험" 혜택 재강조 |
| 9 | FAQ | 신청 직전 불안 제거 | 아코디언 4~5개 |
| 10 | 마지막 CTA | 이탈 직전 마지막 푸시 | 메인 카피 반복 + CTA 버튼 |

---

## 2. 컴포넌트 목록

Next.js App Router + Tailwind + shadcn/ui 기준입니다.

```text
app/
  page.tsx                     // 섹션 조립
  layout.tsx
  api/signup/route.ts          // 폼 제출 핸들러 (Supabase or FastAPI 프록시)

components/
  layout/
    Header.tsx                 // 로고 + CTA 버튼 (sticky)
    Footer.tsx

  sections/
    HeroSection.tsx
    ProblemSection.tsx
    SolutionSection.tsx
    FeatureGrid.tsx            // FeatureCard 4개 렌더
    HowItWorks.tsx             // StepCard 3개
    ComparisonSection.tsx      // Before/After
    PricingSection.tsx
    SignupSection.tsx          // SignupForm 래핑
    FaqSection.tsx             // FaqItem 아코디언
    FinalCtaSection.tsx

  signup/
    SignupForm.tsx             // 핵심. react-hook-form + zod
    PaymentIntentRadio.tsx     // 월 결제 의향 라디오

  mockups/
    CustomerListMockup.tsx     // 고객 목록
    CustomerDetailMockup.tsx   // 고객 상세
    TodayContactMockup.tsx     // 오늘 연락할 고객 (Hero용)

  ui/                          // shadcn 기반 공용
    Button.tsx / Section.tsx / Container.tsx / Badge.tsx / Accordion.tsx
```

목업 3개는 실제 동작 없이 정적 더미 데이터만 박은 "화면처럼 보이는" 컴포넌트입니다. 개발 부담을 여기에 쓰면 안 됩니다.

---

## 3. 데이터 스키마

폼 항목 + 검증 목적에 필요한 추적 필드(유입 채널)를 추가했습니다. 유입 테스트를 할 거라 `referrer` / `utm_source`가 있어야 어느 채널에서 신청이 오는지 알 수 있습니다.

### Supabase (검증용 권장)

```sql
create table signups (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  phone         text not null,
  email         text not null,
  office_name   text,                 -- 사무소명
  region        text,                 -- 지역
  current_method text,                -- 현재 고객 관리 방식 (엑셀/수기/카톡 등)
  pain_point    text,                 -- 가장 불편한 점
  payment_intent text not null,       -- enum, 아래 참고
  referrer      text,                 -- 유입 출처 (수동/자동)
  utm_source    text,                 -- 캠페인 추적
  created_at    timestamptz not null default now()
);
```

### `payment_intent` 값

```text
free_only   무료면 사용
krw_19000   월 19,000원 가능
krw_59000   월 59,000원 가능
krw_149000  월 149,000원 가능
consult     상담 후 결정
```

### FastAPI + SQLAlchemy (MVP 전환 시)

```python
class Signup(Base):
    __tablename__ = "signups"

    id = Column(UUID, primary_key=True, default=uuid4)
    name = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    email = Column(String, nullable=False)
    office_name = Column(String)
    region = Column(String)
    current_method = Column(String)
    pain_point = Column(Text)
    payment_intent = Column(String, nullable=False)  # PaymentIntent enum
    referrer = Column(String)
    utm_source = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
```

> 이번 건 "신청자 수집"이 목적인 검증용이라, FastAPI 서버를 따로 띄우는 것보다 **Next.js `/api/signup` → Supabase 한 방**이 압도적으로 빠릅니다. 실제 CRM MVP로 넘어갈 때 FastAPI/SQLAlchemy로 옮기는 게 순서상 맞습니다. 스키마는 동일하니 그대로 매핑됩니다.

---

## 4. 구현 순서

랜딩 자체를 만드는 빌드 순서입니다. Hero가 메인 CTA를 들고 있으니 위에서부터 내려옵니다.

```text
1. 프로젝트 셋업       Next.js + Tailwind + shadcn/ui
2. 디자인 토큰         색/타이포/간격 (Linear·Vercel 톤: 여백 넉넉, 저채도, 폰트 한두 종)
3. 레이아웃            Header(sticky CTA) + Section/Container 공용
4. 정적 섹션          Hero → Problem → Solution → Feature → HowItWorks → Comparison → Pricing
5. 목업 3개            정적 더미 데이터로 화면처럼만
6. SignupForm         react-hook-form + zod 검증 (이번 프로젝트의 핵심)
7. 저장 연결          /api/signup → Supabase insert
8. 유입 추적          referrer / utm_source 자동 캡처
9. FAQ + 마지막 CTA
10. Vercel 배포 + 폼 동작 실제 제출 테스트
```

> 폼(6~7번)이 진짜 코어라, 여기서 시간을 아끼지 말고 나머지는 빠르게 쳐내는 배분을 추천합니다.

---

## 5. 카피

```text
[서비스명]
중개고객노트

[Hero]
메인:  오늘 연락할 손님을 놓치지 마세요.
서브:  고객 문의, 희망 조건, 상담 이력, 다음 연락일, 진행 상태까지
       공인중개사를 위한 부동산 고객관리 CRM에서 한 번에.
CTA:   무료로 사전 신청하기
보조:  출시 후 30일 무료 체험

[문제 제기]
- "어제 그 손님 조건이 뭐였더라?" 매번 기억에 의존하고 있나요?
- 연락하기로 한 날을 놓쳐 계약을 놓친 적, 있으시죠.
- 엑셀과 카톡, 메모장에 흩어진 고객 정보.
- 손님은 늘어나는데 관리는 점점 더 어려워집니다.

[해결 방법]
흩어진 고객 정보를 한 곳에. 오늘 할 일이 자동으로 정리됩니다.

[핵심 기능 4개]
1. 오늘 연락할 고객      다음 연락일이 된 손님을 매일 자동으로 모아 보여줍니다.
2. 고객별 희망 조건       지역·예산·매물 유형·전월세까지 손님마다 기록.
3. 상담 이력 관리         언제 무슨 얘기를 했는지 시간순으로 한눈에.
4. 진행 상태 파이프라인   문의 → 상담중 → 방문예정 → 계약까지 단계별 관리.

[사용 흐름]
1. 고객 등록     이름과 희망 조건을 입력하세요.
2. 이력 기록     상담 내용과 다음 연락일을 남기세요.
3. 매일 확인     오늘 연락할 고객만 골라서 보여드립니다.

[기존 방식 vs 사용 후]
엑셀·수기 메모          →  한 곳에서 통합 관리
연락 날짜 놓침          →  다음 연락일 자동 정리
손님 조건 기억 안 남     →  기록으로 즉시 확인
정보가 여기저기 흩어짐    →  고객별로 깔끔하게

[가격 가설]
지금 사전 신청하면 출시 후 30일 무료.
이후에도 부담 없는 가격으로 준비 중입니다.

[사전 신청 폼]
제목:  가장 먼저 써보실 분을 모십니다.
설명:  사전 신청자에게는 출시 후 30일 무료 체험을 드립니다.
필드:  이름 / 연락처 / 이메일 / 사무소명 / 지역 /
       현재 고객 관리 방식 / 가장 불편한 점 / 월 결제 의향
버튼:  무료로 사전 신청하기

[FAQ]
Q. 언제 출시되나요?
A. 현재 개발 중이며, 사전 신청자분께 출시 소식을 가장 먼저 알려드립니다.

Q. 사전 신청하면 뭐가 좋나요?
A. 출시 후 30일 무료 체험과 우선 사용 기회를 드립니다.

Q. 기존 엑셀 데이터를 옮길 수 있나요?
A. 출시 시점에 데이터 이전을 도와드릴 예정입니다.

Q. 모바일에서도 쓸 수 있나요?
A. PC와 모바일 모두에서 사용할 수 있도록 만들고 있습니다.

Q. 정말 무료인가요?
A. 사전 신청자는 30일간 무료로 모든 기능을 쓰실 수 있습니다.

[마지막 CTA]
오늘 연락할 손님, 더는 놓치지 마세요.
무료로 사전 신청하기
```

