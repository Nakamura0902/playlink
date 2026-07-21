import { cn } from "@/lib/utils";

/** 参加状況バー（残り人数の可視化 / 満員に近いほど警告色） */
export function ParticipationBar({
  joined,
  capacity,
  className,
}: {
  joined: number;
  capacity: number;
  className?: string;
}) {
  const ratio = capacity > 0 ? Math.min(joined / capacity, 1) : 0;
  const remaining = Math.max(capacity - joined, 0);
  const tone = remaining === 0 ? "bg-destructive" : ratio >= 0.8 ? "bg-warning" : "bg-success";

  return (
    <div className={cn("space-y-1", className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">
          {joined}/{capacity}名
        </span>
        <span className={cn("font-semibold", remaining === 0 ? "text-destructive" : "text-foreground")}>
          {remaining === 0 ? "満員" : `残り${remaining}名`}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full transition-all", tone)}
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
    </div>
  );
}
