"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/states";
import { cn } from "@/lib/utils";
import { FORMAT_LABEL, type Tournament } from "@/mocks/tournaments";

/** 大会詳細タブ（CLAUDE.md §9.15） */
export function TournamentTabs({ tournament }: { tournament: Tournament }) {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="w-full">
        <TabsTrigger value="overview">概要</TabsTrigger>
        <TabsTrigger value="standings">順位表</TabsTrigger>
        <TabsTrigger value="schedule">日程・結果</TabsTrigger>
      </TabsList>

      <div className="py-4">
        <TabsContent value="overview" className="space-y-3">
          <p className="text-sm leading-relaxed text-foreground/90">{tournament.description}</p>
          <dl className="divide-y divide-border rounded-xl border border-border">
            {[
              ["形式", FORMAT_LABEL[tournament.format]],
              ["開催日", tournament.date],
              ["参加チーム", `${tournament.teamCount}チーム`],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between px-3 py-2.5 text-sm">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </TabsContent>

        <TabsContent value="standings">
          {tournament.standings.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/50 text-xs text-muted-foreground">
                    <th className="px-2 py-2 text-center font-semibold">#</th>
                    <th className="px-2 py-2 text-left font-semibold">チーム</th>
                    <th className="px-2 py-2 text-center font-semibold">試</th>
                    <th className="px-2 py-2 text-center font-semibold">勝</th>
                    <th className="px-2 py-2 text-center font-semibold">敗</th>
                    <th className="px-2 py-2 text-center font-semibold">勝点</th>
                    <th className="px-2 py-2 text-center font-semibold">得失</th>
                  </tr>
                </thead>
                <tbody>
                  {tournament.standings.map((s) => (
                    <tr key={s.name} className="border-b border-border last:border-0">
                      <td className="px-2 py-2.5 text-center">
                        <span
                          className={cn(
                            "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
                            s.rank <= 2 ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground",
                          )}
                        >
                          {s.rank}
                        </span>
                      </td>
                      <td className="px-2 py-2.5 font-semibold">{s.name}</td>
                      <td className="px-2 py-2.5 text-center tabular-nums">{s.played}</td>
                      <td className="px-2 py-2.5 text-center tabular-nums">{s.won}</td>
                      <td className="px-2 py-2.5 text-center tabular-nums">{s.lost}</td>
                      <td className="px-2 py-2.5 text-center font-bold tabular-nums">{s.points}</td>
                      <td className="px-2 py-2.5 text-center tabular-nums">
                        {s.diff > 0 ? `+${s.diff}` : s.diff}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState title="順位表はまだありません" description="試合が進むと順位が表示されます。" />
          )}
        </TabsContent>

        <TabsContent value="schedule" className="space-y-2">
          {tournament.matches.length > 0 ? (
            tournament.matches.map((m) => (
              <div key={m.id} className="rounded-xl border border-border bg-card p-3">
                <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                  <Badge variant="outline">{m.round}</Badge>
                  <span>
                    {m.court}・{m.time}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex-1 truncate text-sm font-semibold">{m.homeName}</span>
                  {m.status === "finished" ? (
                    <span className="shrink-0 tabular-nums text-lg font-black">
                      {m.homeScore} <span className="text-muted-foreground">-</span> {m.awayScore}
                    </span>
                  ) : (
                    <Badge variant="info" className="shrink-0">
                      {m.status === "live" ? "進行中" : "予定"}
                    </Badge>
                  )}
                  <span className="flex-1 truncate text-right text-sm font-semibold">{m.awayName}</span>
                </div>
              </div>
            ))
          ) : (
            <EmptyState title="試合日程はまだありません" />
          )}
        </TabsContent>
      </div>
    </Tabs>
  );
}
