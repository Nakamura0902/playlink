import {
  Home,
  Search,
  Users,
  User,
  Calendar,
  Trophy,
  Building2,
  BookOpen,
  MessageSquare,
  Bell,
  Settings,
  HelpCircle,
  Gamepad2,
  Plus,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
}

/** モバイル下部ナビ（中央「作成」は丸型強調ボタン / CLAUDE.md §8.1） */
export const MOBILE_NAV_LEFT: NavItem[] = [
  { label: "ホーム", href: "/home", icon: Home },
  { label: "探す", href: "/events", icon: Search },
];

export const MOBILE_NAV_RIGHT: NavItem[] = [
  { label: "チーム", href: "/teams", icon: Users },
  { label: "自分", href: "/mypage", icon: User },
];

export const MOBILE_CREATE = { label: "作成", icon: Plus };

/** 作成ボトムシートの項目（CLAUDE.md §8.1） */
export const CREATE_ACTIONS: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "イベントを作成", href: "/events/create", icon: Calendar },
  { label: "試合を作成", href: "/matches/create", icon: Gamepad2 },
  { label: "チームを作成", href: "/teams/create", icon: Users },
  { label: "大会を作成", href: "/tournaments/create", icon: Trophy },
  { label: "ルールを作成", href: "/rules/create", icon: BookOpen },
];

/** タブレット・PC サイドバー（CLAUDE.md §8.2） */
export const SIDEBAR_MAIN: NavItem[] = [
  { label: "ホーム", href: "/home", icon: Home },
  { label: "イベント", href: "/events", icon: Calendar },
  { label: "チーム", href: "/teams", icon: Users },
  { label: "試合・スコア", href: "/matches", icon: Gamepad2 },
  { label: "大会", href: "/tournaments", icon: Trophy },
  { label: "施設", href: "/facilities", icon: Building2 },
  { label: "ルール", href: "/rules", icon: BookOpen },
  { label: "メッセージ", href: "/messages", icon: MessageSquare, badge: 2 },
  { label: "お知らせ", href: "/notifications", icon: Bell },
  { label: "マイページ", href: "/mypage", icon: User },
];

export const SIDEBAR_FOOTER: NavItem[] = [
  { label: "設定", href: "/settings", icon: Settings },
  { label: "ヘルプ・サポート", href: "/help", icon: HelpCircle },
];
