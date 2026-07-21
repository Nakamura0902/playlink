import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function SectionHeader({
  title,
  moreHref,
  moreLabel = "すべて見る",
}: {
  title: string;
  moreHref?: string;
  moreLabel?: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-base font-bold">{title}</h2>
      {moreHref && (
        <Link
          href={moreHref}
          className="flex items-center gap-0.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
        >
          {moreLabel}
          <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
