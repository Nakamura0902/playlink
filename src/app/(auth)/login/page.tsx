import Link from "next/link";
import { LoginForm } from "@/features/auth/LoginForm";

export const metadata = { title: "ログイン" };

export default function LoginPage() {
  return (
    <div className="rounded-2xl bg-card p-6 shadow-xl">
      <div className="mb-6 text-center">
        <h1 className="text-xl font-black">おかえりなさい</h1>
        <p className="mt-1 text-sm text-muted-foreground">PLAYLINK にログイン</p>
      </div>

      <LoginForm />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        アカウントをお持ちでないですか？{" "}
        <Link href="/register" className="font-semibold text-primary hover:underline">
          新規登録
        </Link>
      </p>
    </div>
  );
}
