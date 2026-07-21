/** デモ用チャットデータ（架空） */
export type ConversationKind = "event" | "team" | "tournament" | "direct";

export interface ChatMessage {
  id: string;
  senderName: string;
  text: string;
  at: string; // "HH:mm"
  isMe: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  kind: ConversationKind;
  emoji: string;
  subtitle: string;
  unread: number;
  messages: ChatMessage[];
}

export const CONVERSATIONS: Conversation[] = [
  {
    id: "c_chitose_hoops",
    title: "CHITOSE HOOPS",
    kind: "team",
    emoji: "🏀",
    subtitle: "チーム・15名",
    unread: 2,
    messages: [
      { id: "m1", senderName: "佐藤 大輔", text: "明日の練習は19時からです！みんな遅れないように〜", at: "17:10", isMe: false },
      { id: "m2", senderName: "田中 健太", text: "了解です！", at: "17:12", isMe: true },
      { id: "m3", senderName: "鈴木 翔", text: "シュート練習のメニューもやりますか？", at: "17:30", isMe: false },
      { id: "m4", senderName: "田中 健太", text: "やりましょう！あと、新しい練習着も持ってきます", at: "17:34", isMe: true },
    ],
  },
  {
    id: "c_yuru_basket",
    title: "社会人ゆるバスケ (7/19)",
    kind: "event",
    emoji: "🏀",
    subtitle: "イベント・7人参加中",
    unread: 0,
    messages: [
      { id: "m1", senderName: "田中 健太", text: "よろしくお願いします！", at: "18:30", isMe: true },
      { id: "m2", senderName: "山田 太郎", text: "初参加ですがよろしくです！", at: "18:31", isMe: false },
      { id: "m3", senderName: "高橋 愛", text: "楽しみです〜😊", at: "18:32", isMe: false },
      { id: "m4", senderName: "田中 健太", text: "当日は18:45までに集合でお願いします！", at: "18:33", isMe: true },
    ],
  },
  {
    id: "c_chitose_cup",
    title: "千歳カップ 2026 運営",
    kind: "tournament",
    emoji: "🏆",
    subtitle: "大会・運営チャット",
    unread: 5,
    messages: [
      { id: "m1", senderName: "大会事務局", text: "組み合わせを公開しました。ご確認ください。", at: "12:00", isMe: false },
      { id: "m2", senderName: "田中 健太", text: "確認しました！Aコートの担当お願いします。", at: "12:15", isMe: true },
    ],
  },
];

export function getConversation(id: string): Conversation | undefined {
  return CONVERSATIONS.find((c) => c.id === id);
}
