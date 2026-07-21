/** 認証・オンボーディング用レイアウト（アプリシェル外・中央寄せ / CLAUDE.md §9.1） */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-primary px-4 py-8">
      {/* 装飾グラデーション（オレンジのアクセント光） */}
      <div
        className="pointer-events-none absolute -left-16 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-[#2563EB]/25 blur-3xl"
        aria-hidden
      />
      <div className="relative w-full max-w-sm">{children}</div>
    </div>
  );
}
