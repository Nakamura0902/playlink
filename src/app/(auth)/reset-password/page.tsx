import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/common/FormField";

export const metadata = { title: "パスワード再設定" };

/** パスワード再設定（UIのみ / 送信は Supabase Auth 導入時に接続） */
export default function ResetPasswordPage() {
  return (
    <div className="rounded-2xl bg-card p-6 shadow-xl">
      <div className="mb-6 text-center">
        <h1 className="text-xl font-black">パスワード再設定</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          登録メールアドレスに再設定リンクを送信します
        </p>
      </div>

      <form className="space-y-4" action="/login">
        <FormField label="メールアドレス" htmlFor="email">
          <Input id="email" type="email" required placeholder="you@example.com" />
        </FormField>
        <Button type="submit" variant="cta" size="lg" className="w-full">
          再設定リンクを送信
        </Button>
      </form>

      <p className="mt-6 text-center text-sm">
        <Link href="/login" className="font-semibold text-primary hover:underline">
          ログインに戻る
        </Link>
      </p>
    </div>
  );
}
