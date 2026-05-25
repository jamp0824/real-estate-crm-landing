"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import {
  PAYMENT_INTENT_LABELS,
  PAYMENT_INTENT_VALUES,
} from "@/lib/constants";
import {
  signupSchema,
  type SignupFormValues,
} from "@/lib/schemas/signup";
import { cn } from "@/lib/utils";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-sm text-destructive">{message}</p>;
}

export function SignupForm() {
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      office_name: "",
      region: "",
      current_method: "",
      pain_point: "",
      payment_intent: undefined,
      referrer: "",
      utm_source: "",
    },
  });

  const onSubmit = async (data: SignupFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    console.log("[signup]", data);
    setIsSuccess(true);
    reset();
  };

  if (isSuccess) {
    return (
      <div
        role="status"
        className="rounded-xl border border-border bg-card px-6 py-10 text-center ring-1 ring-foreground/10"
      >
        <p className="text-lg font-medium text-foreground">
          신청이 접수되었습니다
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          출시 소식을 가장 먼저 알려드리겠습니다.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setIsSuccess(false)}
        >
          다시 신청하기
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="name">
            이름 <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          <FieldError message={errors.name?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">
            연락처 <span className="text-destructive">*</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="010-0000-0000"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
          <FieldError message={errors.phone?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            이메일 <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          <FieldError message={errors.email?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="office_name">사무소명</Label>
          <Input
            id="office_name"
            aria-invalid={!!errors.office_name}
            {...register("office_name")}
          />
          <FieldError message={errors.office_name?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="region">지역</Label>
          <Input
            id="region"
            placeholder="예: 서울 강남"
            aria-invalid={!!errors.region}
            {...register("region")}
          />
          <FieldError message={errors.region?.message} />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="current_method">현재 고객 관리 방식</Label>
          <Input
            id="current_method"
            placeholder="예: 엑셀, 카톡, 수기 메모"
            aria-invalid={!!errors.current_method}
            {...register("current_method")}
          />
          <FieldError message={errors.current_method?.message} />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="pain_point">가장 불편한 점</Label>
          <Textarea
            id="pain_point"
            rows={3}
            placeholder="가장 불편하게 느끼는 점을 알려주세요."
            aria-invalid={!!errors.pain_point}
            {...register("pain_point")}
          />
          <FieldError message={errors.pain_point?.message} />
        </div>
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">
          월 결제 의향 <span className="text-destructive">*</span>
        </legend>
        <Controller
          name="payment_intent"
          control={control}
          render={({ field }) => (
            <RadioGroup
              value={field.value ?? ""}
              onValueChange={field.onChange}
              className="gap-3"
              aria-invalid={!!errors.payment_intent}
            >
              {PAYMENT_INTENT_VALUES.map((value) => (
                <div
                  key={value}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border border-border px-3 py-2.5 transition-colors",
                    field.value === value && "border-primary/40 bg-muted/50"
                  )}
                >
                  <RadioGroupItem value={value} id={`payment-${value}`} />
                  <Label
                    htmlFor={`payment-${value}`}
                    className="flex-1 cursor-pointer font-normal"
                  >
                    {PAYMENT_INTENT_LABELS[value]}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          )}
        />
        <FieldError message={errors.payment_intent?.message} />
      </fieldset>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "제출 중…" : "무료로 사전 신청하기"}
      </Button>
    </form>
  );
}
