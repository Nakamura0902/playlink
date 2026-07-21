"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/common/FormField";
import { registerSchema, type RegisterInput } from "./schema";
import { signUp } from "./api";

export function RegisterForm() {
  const router = useRouter();
  const [formError, setFormError] = React.useState<string | null>(null);
  const [sentTo, setSentTo] = React.useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema), mode: "onBlur" });

  const onSubmit = async (values: RegisterInput) => {
    setFormError(null);
    const result = await signUp(values.email, values.password);
    if (!result.ok) {
      setFormError(result.message ?? "登録に失敗しました");
      return;
    }
    if (result.needsEmailConfirmation) {
      setSentTo(values.email);
      return;
    }
    router.push("/onboarding");
    router.refresh();
  };

  // メール確認待ちの案内（次に何をすべきかを提示 / CLAUDE.md §12）
  if (sentTo) {
    return (
      <div className="space-y-3 text-center">
        <p className="text-4xl" aria-hidden>
          📧
        </p>
        <p className="font-bold">確認メールを送信しました</p>
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold">{sentTo}</span> 宛のメールにあるリンクを開くと登録が完了します。
        </p>
        <Button asChild variant="outline" className="w-full">
          <Link href="/login">ログイン画面へ</Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {formError && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">
          {formError}
        </p>
      )}
      <FormField label="メールアドレス" htmlFor="email" error={errors.email?.message}>
        <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register("email")} />
      </FormField>

      <FormField label="パスワード" htmlFor="password" error={errors.password?.message}>
        <Input id="password" type="password" autoComplete="new-password" placeholder="8文字以上" {...register("password")} />
      </FormField>

      <FormField label="パスワード（確認）" htmlFor="passwordConfirm" error={errors.passwordConfirm?.message}>
        <Input
          id="passwordConfirm"
          type="password"
          autoComplete="new-password"
          placeholder="もう一度入力"
          {...register("passwordConfirm")}
        />
      </FormField>

      <div className="space-y-1.5">
        <label className="flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-border accent-[hsl(var(--accent))]"
            {...register("agree")}
          />
          <span>
            <Link href="/legal/terms" className="font-semibold text-primary hover:underline">
              利用規約
            </Link>
            ・
            <Link href="/legal/privacy" className="font-semibold text-primary hover:underline">
              プライバシーポリシー
            </Link>
            に同意します
          </span>
        </label>
        {errors.agree && (
          <p role="alert" className="text-xs font-medium text-destructive">
            {errors.agree.message}
          </p>
        )}
      </div>

      <Button type="submit" variant="cta" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        登録して次へ
      </Button>
    </form>
  );
}
