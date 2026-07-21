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
import { loginSchema, type LoginInput } from "./schema";
import { signIn } from "./api";

export function LoginForm() {
  const router = useRouter();
  const [formError, setFormError] = React.useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema), mode: "onBlur" });

  const onSubmit = async (values: LoginInput) => {
    setFormError(null);
    const result = await signIn(values.email, values.password);
    if (!result.ok) {
      setFormError(result.message ?? "ログインに失敗しました");
      return;
    }
    router.push("/home");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {formError && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">
          {formError}
        </p>
      )}
      <FormField label="メールアドレス" htmlFor="email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          {...register("email")}
        />
      </FormField>

      <FormField label="パスワード" htmlFor="password" error={errors.password?.message}>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="8文字以上"
          {...register("password")}
        />
      </FormField>

      <div className="text-right">
        <Link href="/reset-password" className="text-xs font-semibold text-primary hover:underline">
          パスワードをお忘れですか？
        </Link>
      </div>

      <Button type="submit" variant="cta" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        ログイン
      </Button>
    </form>
  );
}
