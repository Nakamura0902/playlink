"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, Check } from "lucide-react";
import { SPORT_LIST } from "@/config/sports";
import { AREAS, LEVEL_OPTIONS } from "@/config/onboarding";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/common/FormField";
import { cn } from "@/lib/utils";
import { onboardingSchema, type OnboardingInput } from "./schema";
import { saveOnboarding } from "./api";

const STEP_TITLES = ["プロフィール", "活動エリア", "好きな競技", "経験レベル"] as const;
const STEP_FIELDS: (keyof OnboardingInput)[][] = [["name"], ["area"], ["sports"], ["level"]];

/** 初期プロフィール設定（ステップ形式 / CLAUDE.md §9.1, §5.1） */
export function OnboardingStepper() {
  const router = useRouter();
  const [step, setStep] = React.useState(0);

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<OnboardingInput>({
    resolver: zodResolver(onboardingSchema),
    mode: "onChange",
    defaultValues: { name: "", area: "", sports: [], level: undefined },
  });

  const area = watch("area");
  const sports = watch("sports") ?? [];
  const level = watch("level");

  const toggleSport = (id: string) => {
    const next = sports.includes(id) ? sports.filter((s) => s !== id) : [...sports, id];
    setValue("sports", next, { shouldValidate: true });
  };

  const next = async () => {
    const valid = await trigger(STEP_FIELDS[step]);
    if (!valid) return;
    setStep((s) => Math.min(s + 1, STEP_TITLES.length - 1));
  };

  const [saveError, setSaveError] = React.useState<string | null>(null);

  const onSubmit = async (values: OnboardingInput) => {
    setSaveError(null);
    const result = await saveOnboarding({
      name: values.name,
      area: values.area,
      sports: values.sports,
      level: values.level,
    });
    // 未ログイン（ゲスト閲覧）でも体験を止めず、保存できない旨だけ伝える
    if (!result.ok && result.message !== "ログインが必要です") {
      setSaveError(result.message ?? "保存に失敗しました");
      return;
    }
    router.push("/home");
    router.refresh();
  };

  const isLast = step === STEP_TITLES.length - 1;

  return (
    <div className="rounded-2xl bg-card p-6 shadow-xl">
      {/* 進捗 */}
      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">{STEP_TITLES[step]}</span>
          <span>
            {step + 1} / {STEP_TITLES.length}
          </span>
        </div>
        <div className="flex gap-1">
          {STEP_TITLES.map((_, i) => (
            <div
              key={i}
              className={cn("h-1.5 flex-1 rounded-full", i <= step ? "bg-accent" : "bg-muted")}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {saveError && (
          <p role="alert" className="mb-3 rounded-lg bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">
            {saveError}
          </p>
        )}
        {step === 0 && (
          <FormField label="ニックネーム" htmlFor="name" error={errors.name?.message}>
            <Input id="name" placeholder="例: 健太" {...register("name")} />
          </FormField>
        )}

        {step === 1 && (
          <FormField label="活動エリア" error={errors.area?.message}>
            <div className="grid grid-cols-2 gap-2">
              {AREAS.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setValue("area", a, { shouldValidate: true })}
                  className={cn(
                    "rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors",
                    area === a
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border hover:bg-secondary",
                  )}
                >
                  {a}
                </button>
              ))}
            </div>
          </FormField>
        )}

        {step === 2 && (
          <FormField label="好きな競技（複数選択可）" error={errors.sports?.message}>
            <div className="grid grid-cols-2 gap-2">
              {SPORT_LIST.map((s) => {
                const active = sports.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => toggleSport(s.id)}
                    aria-pressed={active}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors",
                      active ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-secondary",
                    )}
                  >
                    <span aria-hidden>{s.emoji}</span>
                    {s.name}
                  </button>
                );
              })}
            </div>
          </FormField>
        )}

        {step === 3 && (
          <FormField label="経験レベル" error={errors.level?.message}>
            <div className="space-y-2">
              {LEVEL_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setValue("level", opt.value, { shouldValidate: true })}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-colors",
                    level === opt.value ? "border-primary bg-primary/5" : "border-border hover:bg-secondary",
                  )}
                >
                  <span>
                    <span className="block text-sm font-semibold">{opt.label}</span>
                    <span className="block text-xs text-muted-foreground">{opt.hint}</span>
                  </span>
                  {level === opt.value && <Check className="h-5 w-5 text-primary" />}
                </button>
              ))}
            </div>
          </FormField>
        )}

        {/* ナビゲーション */}
        <div className="mt-6 flex items-center gap-2">
          {step > 0 && (
            <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)}>
              <ChevronLeft className="h-4 w-4" />
              戻る
            </Button>
          )}
          {isLast ? (
            <Button type="submit" variant="cta" size="lg" className="flex-1" disabled={isSubmitting}>
              はじめる
            </Button>
          ) : (
            <Button type="button" variant="primary" size="lg" className="flex-1" onClick={next}>
              次へ
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
