import { FeaturesSection } from "@/components/sections/features-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ValueSection } from "@/components/sections/value-section";
import { SignupForm } from "@/components/signup/signup-form";
import { Section } from "@/components/ui/section";
import { SIGNUP_ANCHOR_ID } from "@/lib/constants";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <ValueSection />
      <FeaturesSection />
      <Section
        id={SIGNUP_ANCHOR_ID}
        spacing="default"
        containerSize="narrow"
        className="bg-muted/30"
      >
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            가장 먼저 써보실 분을 모십니다
          </h2>
          <p className="mt-3 text-muted-foreground">
            사전 신청자에게는 출시 후 30일 무료 체험을 드립니다.
          </p>
        </div>
        <SignupForm />
      </Section>
    </main>
  );
}
