import { z } from "zod";

/** ログイン入力（CLAUDE.md §13: クライアントは常に Zod 検証） */
export const loginSchema = z.object({
  email: z.string().min(1, "メールアドレスを入力してください").email("メールアドレスの形式が正しくありません"),
  password: z.string().min(8, "パスワードは8文字以上で入力してください"),
});
export type LoginInput = z.infer<typeof loginSchema>;

/** 新規登録入力 */
export const registerSchema = z
  .object({
    email: z.string().min(1, "メールアドレスを入力してください").email("メールアドレスの形式が正しくありません"),
    password: z.string().min(8, "パスワードは8文字以上で入力してください"),
    passwordConfirm: z.string().min(1, "確認用パスワードを入力してください"),
    agree: z.literal(true, { errorMap: () => ({ message: "利用規約への同意が必要です" }) }),
  })
  .refine((v) => v.password === v.passwordConfirm, {
    message: "パスワードが一致しません",
    path: ["passwordConfirm"],
  });
export type RegisterInput = z.infer<typeof registerSchema>;

/** オンボーディング入力 */
export const onboardingSchema = z.object({
  name: z.string().min(1, "ニックネームを入力してください").max(20, "20文字以内で入力してください"),
  area: z.string().min(1, "活動エリアを選択してください"),
  sports: z.array(z.string()).min(1, "好きな競技を1つ以上選択してください"),
  level: z.enum(["beginner", "casual", "intermediate", "advanced"]),
});
export type OnboardingInput = z.infer<typeof onboardingSchema>;
