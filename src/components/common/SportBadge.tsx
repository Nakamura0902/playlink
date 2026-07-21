import { getSport } from "@/config/sports";
import { Badge } from "@/components/ui/badge";
import type { SportId } from "@/types/domain";

export function SportBadge({ sportId }: { sportId: SportId }) {
  const sport = getSport(sportId);
  return (
    <Badge variant="outline" className="border-transparent bg-secondary text-secondary-foreground">
      <span aria-hidden>{sport.emoji}</span>
      {sport.name}
    </Badge>
  );
}
