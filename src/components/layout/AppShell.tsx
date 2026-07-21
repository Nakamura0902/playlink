import { DesktopSidebar } from "./DesktopSidebar";
import { MobileBottomNavigation } from "./MobileBottomNavigation";

/**
 * 認証後メインのレイアウト骨格（CLAUDE.md §9）。
 * - md 未満: 下部ナビ + 上部固定ヘッダー（各ページで AppHeader を配置）
 * - md 以上: 常時サイドバー
 * 機能・データは共通、見せ方のみ端末最適化。
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh bg-background">
      <DesktopSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        {/* 下部ナビ分の余白をモバイルで確保 */}
        <main className="flex-1 pb-24 md:pb-0">{children}</main>
      </div>
      <MobileBottomNavigation />
    </div>
  );
}
