import { isToday } from "date-fns";
import { AppHeader } from "@/components/layout/AppHeader";
import { SearchBar } from "@/components/common/SearchBar";
import { SectionHeader } from "@/components/common/SectionHeader";
import { EventCard } from "@/components/common/EventCard";
import { ScheduleItemRow } from "@/components/common/ScheduleItemRow";
import { TeamRow } from "@/components/common/TeamRow";
import { MatchRow } from "@/components/common/MatchRow";
import { EmptyState } from "@/components/common/states";
import { HomeHero } from "@/features/home/HomeHero";
import {
  ANNOUNCEMENTS,
  CURRENT_USER,
  EVENTS,
  FOLLOWING_TEAMS,
  MY_SCHEDULE,
  MY_TEAMS,
  RECENT_MATCHES,
} from "@/mocks/data";
import { formatEventDate } from "@/lib/format";

export const metadata = { title: "ホーム" };

export default function HomePage() {
  const todayEvents = EVENTS.filter((e) => isToday(new Date(e.startsAt)));
  const recommended = EVENTS.slice(0, 4);
  const teams = [...MY_TEAMS, ...FOLLOWING_TEAMS];

  return (
    <>
      <AppHeader title="ホーム" />

      <div className="mx-auto max-w-6xl px-4 py-4 lg:grid lg:grid-cols-3 lg:gap-6 lg:py-6">
        {/* メインカラム（モバイル優先順: 検索→今日→予定→おすすめ / CLAUDE.md §9.2） */}
        <div className="space-y-6 lg:col-span-2">
          <div className="lg:hidden">
            <p className="text-sm text-muted-foreground">こんにちは</p>
            <p className="text-lg font-bold">{CURRENT_USER.name} さん</p>
          </div>

          <SearchBar />
          <HomeHero />

          <section className="space-y-3">
            <SectionHeader title="今日参加できるイベント" moreHref="/events" />
            {todayEvents.length > 0 ? (
              <div className="space-y-3">
                {todayEvents.map((event) => (
                  <EventCard key={event.id} event={event} variant="row" />
                ))}
              </div>
            ) : (
              <EmptyState
                title="今日のイベントはまだありません"
                description="別の日程やエリアで探してみましょう。"
                action={{ label: "イベントを探す" }}
              />
            )}
          </section>

          <section className="space-y-3">
            <SectionHeader title="あなたの予定" moreHref="/mypage" moreLabel="予定を見る" />
            {MY_SCHEDULE.length > 0 ? (
              <div className="space-y-2">
                {MY_SCHEDULE.map((item) => (
                  <ScheduleItemRow key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <EmptyState title="予定はありません" description="イベントに参加すると予定に表示されます。" />
            )}
          </section>

          <section className="space-y-3">
            <SectionHeader title="おすすめイベント" moreHref="/events" />
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
              {recommended.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </section>
        </div>

        {/* サイドカラム（デスクトップは右、モバイルは下） */}
        <aside className="mt-6 space-y-6 lg:mt-0">
          <section className="space-y-3">
            <SectionHeader title="チーム" moreHref="/teams" />
            <div className="space-y-2">
              {teams.map((team) => (
                <TeamRow key={team.id} team={team} />
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <SectionHeader title="最近の試合" moreHref="/matches" />
            <div className="space-y-2">
              {RECENT_MATCHES.map((match) => (
                <MatchRow key={match.id} match={match} />
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <SectionHeader title="お知らせ" moreHref="/notifications" />
            <ul className="divide-y divide-border rounded-xl border border-border bg-card">
              {ANNOUNCEMENTS.map((a) => (
                <li key={a.id} className="flex items-center gap-3 p-3 text-sm">
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {formatEventDate(a.date).replace(/\s.*/, "")}
                  </span>
                  <span className="truncate">{a.title}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </>
  );
}
