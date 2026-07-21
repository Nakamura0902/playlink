/**
 * 競技別設定（CLAUDE.md §21）
 * 得点板は競技を条件分岐で書き分けず、SportConfig を読んで描画・計算する。
 */
import type { SportId } from "@/types/domain";

export interface PeriodConfig {
  /** 区切りの呼称: クォーター/セット/前後半/イニング/ゲーム 等 */
  label: string;
  /** 標準の区切り数（例: バスケ4Q） */
  count: number;
  /** 1区切りの標準時間(分)。時間管理しない競技は null */
  durationMin: number | null;
  /** 時間ではなく点数で区切るか（バレー/卓球等） */
  pointBased: boolean;
}

export interface ScoringConfig {
  /** 加点ボタンの単位（例: バスケ [1,2,3]、サッカー [1]） */
  increments: number[];
  /** ポイント制競技の1セット目標点（例: バレー25、卓球11） */
  targetPoints?: number;
  /** デュース有無 */
  deuce?: boolean;
}

export interface FoulConfig {
  perTeam: boolean;
  perPlayer: boolean;
  /** 個人ファウルの退場基準（例: バスケ5） */
  disqualifyAt?: number;
}

export interface TimeoutConfig {
  perTeam: number;
}

export interface SubstitutionConfig {
  enabled: boolean;
  /** 交代人数上限（未指定=無制限） */
  limit?: number;
}

export interface ServeConfig {
  enabled: boolean;
}

export interface StandingsConfig {
  /** 順位計算方式 */
  method: "win_points" | "win_rate" | "set_ratio";
}

export interface SportConfig {
  id: SportId;
  name: string;
  /** 一覧・バッジ用の色（Tailwind クラスやCSSカラー） */
  accentColor: string;
  emoji: string;
  periods: PeriodConfig;
  scoring: ScoringConfig;
  fouls?: FoulConfig;
  timeouts?: TimeoutConfig;
  substitutions?: SubstitutionConfig;
  serve?: ServeConfig;
  standings?: StandingsConfig;
}
