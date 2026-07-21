"use client";

import { createClient } from "@/lib/supabase/client";
import type { SkillLevel } from "@/types/domain";

/**
 * 認証・プロフィール操作（Supabase Auth / CLAUDE.md §11）。
 * UI へデータ取得を直書きせず、ここに集約する（§7）。
 * エラーは握りつぶさず、呼び出し側へ返す（§12）。
 */

export interface AuthResult {
  ok: boolean;
  /** ユーザー向けメッセージ（表示用） */
  message?: string;
  /** メール確認待ち（セッション未発行） */
  needsEmailConfirmation?: boolean;
}

/** Supabase のエラーを日本語のユーザー向け文言に変換 */
function toUserMessage(raw: string): string {
  const map: Record<string, string> = {
    "Invalid login credentials": "メールアドレスまたはパスワードが正しくありません",
    "Email not confirmed": "メールアドレスの確認が完了していません。確認メールをご確認ください",
    "User already registered": "このメールアドレスは既に登録されています",
    "Password should be at least 6 characters": "パスワードが短すぎます",
  };
  return map[raw] ?? raw;
}

export async function signIn(email: string, password: string): Promise<AuthResult> {
  const supabase = createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, message: toUserMessage(error.message) };
  return { ok: true };
}

export async function signUp(email: string, password: string): Promise<AuthResult> {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo:
        typeof window !== "undefined" ? `${window.location.origin}/auth/callback` : undefined,
    },
  });
  if (error) return { ok: false, message: toUserMessage(error.message) };
  // メール確認が必要な場合はセッションが発行されない
  return { ok: true, needsEmailConfirmation: !data.session };
}

export async function signOut(): Promise<void> {
  const supabase = createClient();
  await supabase.auth.signOut();
}

export interface OnboardingProfile {
  name: string;
  area: string;
  sports: string[];
  level: SkillLevel;
}

/**
 * オンボーディング内容を保存。
 * 未ログイン（ゲスト閲覧）の場合は保存せず ok:false を返し、呼び出し側で判断する。
 */
export async function saveOnboarding(input: OnboardingProfile): Promise<AuthResult> {
  const supabase = createClient();
  const { data: auth } = await supabase.auth.getUser();
  const user = auth.user;
  if (!user) return { ok: false, message: "ログインが必要です" };

  const { error: profileError } = await supabase
    .from("profiles")
    .update({ display_name: input.name, home_area: input.area })
    .eq("id", user.id);
  if (profileError) return { ok: false, message: profileError.message };

  if (input.sports.length > 0) {
    const rows = input.sports.map((sport_id) => ({
      user_id: user.id,
      sport_id,
      level: input.level,
    }));
    const { error: sportsError } = await supabase.from("user_sports").upsert(rows);
    if (sportsError) return { ok: false, message: sportsError.message };
  }

  return { ok: true };
}
