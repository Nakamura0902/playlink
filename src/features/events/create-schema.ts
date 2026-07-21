import { z } from "zod";

/** イベント作成入力（CLAUDE.md §9.6 / §13 Zod 検証） */
export const eventCreateSchema = z.object({
  // Step1 基本情報
  sportId: z.string().min(1, "競技を選択してください"),
  title: z.string().min(1, "イベント名を入力してください").max(60, "60文字以内で入力してください"),
  description: z.string().max(1000, "1000文字以内で入力してください").default(""),
  visibility: z.enum(["public", "unlisted"]).default("public"),
  // Step2 日時・場所
  date: z.string().min(1, "開催日を選択してください"),
  startTime: z.string().min(1, "開始時間を入力してください"),
  endTime: z.string().min(1, "終了時間を入力してください"),
  facilityId: z.string().min(1, "施設を選択してください"),
  meetingPoint: z.string().max(100).default(""),
  // Step3 募集条件
  capacity: z
    .number({ invalid_type_error: "数値を入力してください" })
    .int()
    .min(2, "2人以上で設定してください")
    .max(999),
  feeYen: z
    .number({ invalid_type_error: "数値を入力してください" })
    .int()
    .min(0, "0以上で入力してください")
    .max(100000),
  level: z.enum(["beginner", "casual", "intermediate", "advanced"]),
  gender: z.enum(["any", "male", "female", "mixed"]),
  joinPolicy: z.enum(["instant", "approval"]),
  beginnerFriendly: z.boolean().default(false),
  soloWelcome: z.boolean().default(false),
  gearRental: z.boolean().default(false),
  // Step4 ルール（簡易）
  matchTime: z.string().max(60).default(""),
  ruleNotes: z.string().max(500).default(""),
});

export type EventCreateInput = z.input<typeof eventCreateSchema>;
export type EventCreateOutput = z.output<typeof eventCreateSchema>;

/** ステップごとの検証対象フィールド */
export const EVENT_CREATE_STEPS: {
  title: string;
  fields: (keyof EventCreateInput)[];
}[] = [
  { title: "基本情報", fields: ["sportId", "title", "description", "visibility"] },
  { title: "日時・場所", fields: ["date", "startTime", "endTime", "facilityId", "meetingPoint"] },
  {
    title: "募集条件",
    fields: ["capacity", "feeYen", "level", "gender", "joinPolicy"],
  },
  { title: "ルール", fields: ["matchTime", "ruleNotes"] },
  { title: "確認", fields: [] },
];

export const DRAFT_KEY = "playlink:draft:event";
