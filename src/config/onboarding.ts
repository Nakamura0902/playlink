import type { SkillLevel } from "@/types/domain";

/** 活動エリア候補（北海道千歳市周辺想定 / CLAUDE.md §22） */
export const AREAS: string[] = [
  "千歳市",
  "恵庭市",
  "苫小牧市",
  "北広島市",
  "札幌市",
  "その他",
];

export const LEVEL_OPTIONS: { value: SkillLevel; label: string; hint: string }[] = [
  { value: "beginner", label: "初心者", hint: "はじめたばかり / ブランクあり" },
  { value: "casual", label: "エンジョイ", hint: "楽しくプレーしたい" },
  { value: "intermediate", label: "中級", hint: "経験あり・基本は問題なし" },
  { value: "advanced", label: "上級", hint: "競技経験が豊富" },
];
