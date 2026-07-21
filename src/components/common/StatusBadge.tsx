import { Badge } from "@/components/ui/badge";
import type { JoinPolicy, SkillLevel } from "@/types/domain";

const LEVEL_LABEL: Record<SkillLevel, string> = {
  beginner: "初心者歓迎",
  casual: "エンジョイ",
  intermediate: "中級",
  advanced: "上級",
};

export function LevelBadge({ level }: { level: SkillLevel }) {
  const variant = level === "beginner" ? "success" : level === "advanced" ? "destructive" : "info";
  return <Badge variant={variant}>{LEVEL_LABEL[level]}</Badge>;
}

export function JoinPolicyBadge({ policy }: { policy: JoinPolicy }) {
  return policy === "instant" ? (
    <Badge variant="accent">即時参加OK</Badge>
  ) : (
    <Badge variant="warning">承認制</Badge>
  );
}
