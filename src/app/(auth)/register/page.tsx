import Link from "next/link";
import { RegisterForm } from "@/features/auth/RegisterForm";

export const metadata = { title: "新規登録" };

export default function RegisterPage() {
  return (
    <div className="rounded-2xl bg-card p-6 shadow-xl">
      <div className="mb-6 text-center">
        <h1 className="text-xl font-black">アカウント作成</h1>
        <p className="mt-1 text-sm text-muted-foreground">数分ではじめられます</p>
      </div>

      <RegisterForm />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        すでにアカウントをお持ちですか？{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          ログイン
        </Link>
      </p>
    </div>
  );
}
