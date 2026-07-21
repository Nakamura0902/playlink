import { cn } from "@/lib/utils";

/** PLAYLINK ワードマーク（ネイビー "P" マーク + ロゴタイプ / CLAUDE.md §8） */
export function BrandLogo({
  className,
  showTagline = false,
}: {
  className?: string;
  showTagline?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-lg font-black text-primary-foreground"
        aria-hidden
      >
        P
      </span>
      <div className="leading-none">
        <span className="block text-lg font-black tracking-tight text-primary">PLAYLINK</span>
        {showTagline && (
          <span className="mt-0.5 block text-[10px] text-muted-foreground">
            社会人のためのスポーツプラットフォーム
          </span>
        )}
      </div>
    </div>
  );
}
