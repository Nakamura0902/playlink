import { differenceInMinutes, format, isToday, isTomorrow } from "date-fns";
import { ja } from "date-fns/locale";

/** 参加費表示（0円は「無料」） */
export function formatFee(yen: number): string {
  return yen === 0 ? "無料" : `${yen.toLocaleString("ja-JP")}円`;
}

export function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)}m` : `${km.toFixed(1)}km`;
}

/** 開催日時ラベル（今日/明日を優先表示） */
export function formatEventDate(iso: string): string {
  const d = new Date(iso);
  if (isToday(d)) return `今日 ${format(d, "HH:mm")}`;
  if (isTomorrow(d)) return `明日 ${format(d, "HH:mm")}`;
  return format(d, "M月d日(E) HH:mm", { locale: ja });
}

export function formatTimeRange(startIso: string, endIso: string): string {
  const s = new Date(startIso);
  const e = new Date(endIso);
  return `${format(s, "HH:mm")}〜${format(e, "HH:mm")}`;
}

/** 開始までの残り時間（詳細画面用） */
export function timeUntil(iso: string): string | null {
  const mins = differenceInMinutes(new Date(iso), new Date());
  if (mins < 0) return null;
  if (mins < 60) return `開始まであと${mins}分`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `開始まであと${hours}時間`;
  return `開始まであと${Math.floor(hours / 24)}日`;
}

/** 秒→ mm:ss（得点板タイマー） */
export function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
