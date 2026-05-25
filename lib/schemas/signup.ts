import { z } from "zod";

import { PAYMENT_INTENT_VALUES } from "@/lib/constants";

export const signupSchema = z.object({
  name: z.string().min(1, "이름을 입력해 주세요."),
  phone: z
    .string()
    .min(1, "연락처를 입력해 주세요.")
    .regex(/^[\d\s\-+()]+$/, "올바른 연락처 형식이 아닙니다."),
  email: z.string().email("올바른 이메일을 입력해 주세요."),
  office_name: z.string().optional(),
  region: z.string().optional(),
  current_method: z.string().optional(),
  pain_point: z.string().optional(),
  payment_intent: z.enum(PAYMENT_INTENT_VALUES, {
    message: "월 결제 의향을 선택해 주세요.",
  }),
  referrer: z.string().optional(),
  utm_source: z.string().optional(),
});

export type SignupFormValues = z.infer<typeof signupSchema>;

export const signupApiSchema = signupSchema;
