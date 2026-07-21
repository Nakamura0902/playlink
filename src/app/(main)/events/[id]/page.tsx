import { notFound } from "next/navigation";
import { Clock, MapPin, Star, ShieldCheck, Users } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { SportCover } from "@/components/common/SportCover";
import { SportBadge } from "@/components/common/SportBadge";
import { LevelBadge, JoinPolicyBadge } from "@/components/common/StatusBadge";
import { ParticipationBar } from "@/components/common/ParticipationBar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { JoinActionBar } from "@/features/events/JoinActionBar";
import { getEventById } from "@/mocks/data";
import { formatEventDate, formatFee, formatTimeRange, formatDistance, timeUntil } from "@/lib/format";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = getEventById(id);
  return { title: event?.title ?? "イベント詳細" };
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = getEventById(id);
  if (!event) notFound();

  const remaining = timeUntil(event.startsAt);

  return (
    <>
      <AppHeader title="イベント詳細" />

      <div className="mx-auto max-w-3xl px-4 py-4">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <SportCover sportId={event.sportId} className="h-44 w-full" emojiClassName="text-6xl" />
          <div className="space-y-4 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <SportBadge sportId={event.sportId} />
              <LevelBadge level={event.level} />
              <JoinPolicyBadge policy={event.joinPolicy} />
            </div>

            <div>
              <h1 className="text-xl font-black">{event.title}</h1>
              {event.tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {event.tags.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* 日時・場所 */}
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span className="font-semibold">{formatEventDate(event.startsAt)}</span>
                <span className="text-muted-foreground">
                  {formatTimeRange(event.startsAt, event.endsAt)}
                </span>
                {remaining && <Badge variant="warning">{remaining}</Badge>}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span className="font-semibold">{event.facility.name}</span>
                <span className="text-muted-foreground">・{formatDistance(event.distanceKm)}</span>
              </p>
              <p className="pl-6 text-xs text-muted-foreground">{event.facility.address}</p>
            </div>

            {/* 参加状況・参加費 */}
            <div className="flex items-center gap-4 rounded-xl bg-secondary/60 p-3">
              <div className="flex-1">
                <p className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <Users className="h-3.5 w-3.5" /> 参加状況
                </p>
                <ParticipationBar joined={event.joinedCount} capacity={event.capacity} />
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">参加費</p>
                <p className="text-lg font-black text-primary">{formatFee(event.feeYen)}</p>
              </div>
            </div>

            {/* 主催者 */}
            <div className="flex items-center gap-3 rounded-xl border border-border p-3">
              <Avatar>
                <AvatarFallback>{event.organizer.name.slice(0, 1)}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-sm font-semibold">
                  {event.organizer.name}
                  {event.organizer.verified && (
                    <ShieldCheck className="h-4 w-4 text-info" aria-label="本人確認済み" />
                  )}
                </p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                  {event.organizer.rating.toFixed(1)}・主催者
                </p>
              </div>
            </div>

            {/* 説明 */}
            <section>
              <h2 className="mb-1 text-sm font-bold">イベント説明</h2>
              <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/90">
                {event.description}
              </p>
            </section>

            {/* 重要ルール（公式ルールとの差分は Phase 1 で拡張） */}
            <section className="rounded-xl border border-warning/40 bg-warning/5 p-3">
              <h2 className="text-sm font-bold">重要ルール</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                本日のみ公式ルールを一部変更しています（試合時間 8分×4 / タイムアウトなし）。詳細はルールページで確認できます。
              </p>
            </section>
          </div>
        </div>

        {/* 参加アクション（デスクトップはページ内、モバイルは下部固定） */}
        <div className="mt-4">
          <JoinActionBar event={event} />
        </div>
      </div>
    </>
  );
}
