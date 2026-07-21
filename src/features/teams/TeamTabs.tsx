"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScheduleItemRow } from "@/components/common/ScheduleItemRow";
import { MatchRow } from "@/components/common/MatchRow";
import { EmptyState } from "@/components/common/states";
import { ROLE_LABELS } from "@/config/roles";
import type { TeamDetail } from "@/mocks/data";

/** チーム詳細タブ（CLAUDE.md §9.7） */
export function TeamTabs({ team }: { team: TeamDetail }) {
  return (
    <Tabs defaultValue="home" className="w-full">
      <TabsList className="w-full">
        <TabsTrigger value="home">ホーム</TabsTrigger>
        <TabsTrigger value="schedule">予定</TabsTrigger>
        <TabsTrigger value="members">メンバー</TabsTrigger>
        <TabsTrigger value="record">成績</TabsTrigger>
        <TabsTrigger value="matches">試合記録</TabsTrigger>
        <TabsTrigger value="chat">チャット</TabsTrigger>
      </TabsList>

      <div className="py-4">
        <TabsContent value="home" className="space-y-4">
          <p className="text-sm leading-relaxed text-foreground/90">{team.description}</p>
          {team.nextSchedule && (
            <div>
              <p className="mb-2 text-sm font-bold">次回の予定</p>
              <ScheduleItemRow item={team.nextSchedule} />
            </div>
          )}
          <RecordGrid team={team} />
        </TabsContent>

        <TabsContent value="schedule">
          {team.nextSchedule ? (
            <ScheduleItemRow item={team.nextSchedule} />
          ) : (
            <EmptyState title="予定はありません" />
          )}
        </TabsContent>

        <TabsContent value="members" className="space-y-2">
          {team.members.map((m) => (
            <div key={m.id} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
              <Avatar className="h-9 w-9">
                <AvatarFallback>{m.name.slice(0, 1)}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{m.name}</p>
                {m.position && <p className="text-xs text-muted-foreground">{m.position}</p>}
              </div>
              <Badge variant={m.role === "player" ? "outline" : "primary"}>{ROLE_LABELS[m.role]}</Badge>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="record">
          <RecordGrid team={team} />
        </TabsContent>

        <TabsContent value="matches" className="space-y-2">
          {team.recentMatches.length > 0 ? (
            team.recentMatches.map((match) => <MatchRow key={match.id} match={match} />)
          ) : (
            <EmptyState title="試合記録がありません" />
          )}
        </TabsContent>

        <TabsContent value="chat">
          <EmptyState title="チームチャットは準備中です" description="Phase 2 で実装予定です。" />
        </TabsContent>
      </div>
    </Tabs>
  );
}

function RecordGrid({ team }: { team: TeamDetail }) {
  const { record } = team;
  const stats = [
    { label: "試合数", value: `${record.played}` },
    { label: "勝利", value: `${record.won}` },
    { label: "勝率", value: `${record.winRate}%` },
    { label: "平均得点", value: `${record.avgFor}` },
    { label: "平均失点", value: `${record.avgAgainst}` },
    { label: "敗北", value: `${record.lost}` },
  ];
  return (
    <div className="grid grid-cols-3 gap-2">
      {stats.map((s) => (
        <div key={s.label} className="rounded-xl border border-border bg-card p-3 text-center">
          <p className="text-xs text-muted-foreground">{s.label}</p>
          <p className="mt-1 text-xl font-black tabular-nums">{s.value}</p>
        </div>
      ))}
    </div>
  );
}
