export const SITE_NAME = "중개고객노트";

export const SIGNUP_ANCHOR_ID = "signup";

export const PAYMENT_INTENT_VALUES = [
  "free_only",
  "krw_19000",
  "krw_59000",
  "krw_149000",
  "consult",
] as const;

export type PaymentIntent = (typeof PAYMENT_INTENT_VALUES)[number];

export const PAYMENT_INTENT_LABELS: Record<PaymentIntent, string> = {
  free_only: "무료면 사용",
  krw_19000: "월 19,000원 가능",
  krw_59000: "월 59,000원 가능",
  krw_149000: "월 149,000원 가능",
  consult: "상담 후 결정",
};
