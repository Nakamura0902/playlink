import type { ScoreCore } from "./types";

/**
 * 得点板のローカル永続化 + 端末間同期の簡易実装（CLAUDE.md §11 表示専用 / §14 オフライン）。
 * - localStorage に保存 → 通信断でも状態を保持（オフライン対応の起点）
 * - `storage` イベントで別タブ（表示専用モニタ）へ同期
 * 本番では Supabase Realtime に置き換える。
 */
const PREFIX = "playlink:scoreboard:";

export function storageKey(matchId: string): string {
  return `${PREFIX}${matchId}`;
}

export function saveCore(matchId: string, core: ScoreCore): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey(matchId), JSON.stringify(core));
  } catch {
    // ストレージ不可（プライベートモード等）でも動作継続
  }
}

export function loadCore(matchId: string): ScoreCore | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(storageKey(matchId));
    return raw ? (JSON.parse(raw) as ScoreCore) : null;
  } catch {
    return null;
  }
}

/** 別タブでの更新を購読（表示専用モニタ用）。解除関数を返す。 */
export function subscribeCore(matchId: string, onChange: (core: ScoreCore) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const key = storageKey(matchId);
  const handler = (e: StorageEvent) => {
    if (e.key !== key || !e.newValue) return;
    try {
      onChange(JSON.parse(e.newValue) as ScoreCore);
    } catch {
      // ignore malformed payloads
    }
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}
