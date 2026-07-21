import { OnboardingStepper } from "@/features/auth/OnboardingStepper";

export const metadata = { title: "初期設定" };

export default function OnboardingPage() {
  return (
    <div>
      <div className="mb-5 text-center text-primary-foreground">
        <h1 className="text-xl font-black">はじめまして！</h1>
        <p className="mt-1 text-sm text-primary-foreground/70">
          あなたに合うイベントを表示するために教えてください
        </p>
      </div>
      <OnboardingStepper />
    </div>
  );
}
