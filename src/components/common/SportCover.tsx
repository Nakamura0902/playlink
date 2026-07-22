import { getSport } from "@/config/sports";
import type { SportId } from "@/types/domain";
import { cn } from "@/lib/utils";

/**
 * 競技カバー画像のフォールバック表示。
 * 実画像が無くてもデモが崩れないよう、競技カラーのグラデ + 絵文字で表現する。
 */
export function SportCover({
  sportId,
  className,
  emojiClassName,
}: {
  sportId: SportId;
  className?: string;
  emojiClassName?: string;
}) {
  const sport = getSport(sportId);
  return (
    <div
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{
        // 淡いウォッシュに留めて、色数を主張させない（シック基調）
        background: `linear-gradient(135deg, ${sport.accentColor}14 0%, ${sport.accentColor}33 100%)`,
      }}
      role="img"
      aria-label={sport.name}
    >
      <span className={cn("text-3xl", emojiClassName)} aria-hidden>
        {sport.emoji}
      </span>
    </div>
  );
}
