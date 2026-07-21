import { Calendar } from "lucide-react";
import { formatEventDate } from "@/lib/format";
import type { ScheduleItem } from "@/types/domain";

const KIND_LABEL: Record<ScheduleItem["kind"], string> = {
  event: "イベント",
  team_practice: "チーム練習",
  match: "試合",
};

export function ScheduleItemRow({ item }: { item: ScheduleItem }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Calendar className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{item.title}</p>
        <p className="truncate text-xs text-muted-foreground">
          {formatEventDate(item.startsAt)}・{item.facilityName}
        </p>
      </div>
      <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
        {KIND_LABEL[item.kind]}
      </span>
    </div>
  );
}
