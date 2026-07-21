import { notFound } from "next/navigation";
import { MapPin, LayoutGrid, Clock, Check } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { SportBadge } from "@/components/common/SportBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatFee } from "@/lib/format";
import { getFacilityDetail, type FacilityAvailabilitySlot } from "@/mocks/data";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: getFacilityDetail(id)?.name ?? "施設詳細" };
}

const SLOT_STYLE: Record<FacilityAvailabilitySlot["status"], { label: string; cls: string }> = {
  available: { label: "空きあり", cls: "border-success/40 bg-success/10 text-success" },
  few: { label: "残りわずか", cls: "border-warning/40 bg-warning/10 text-[hsl(var(--foreground))]" },
  full: { label: "満", cls: "border-border bg-secondary text-muted-foreground" },
};

export default async function FacilityDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const f = getFacilityDetail(id);
  if (!f) notFound();

  return (
    <>
      <AppHeader title="施設" />
      <div className="mx-auto max-w-3xl px-4 py-4">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex h-32 items-center justify-center bg-gradient-to-br from-primary to-primary-deep text-5xl" aria-hidden>
            🏟️
          </div>
          <div className="space-y-4 p-4">
            <div>
              <h1 className="text-lg font-black">{f.name}</h1>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {f.address}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 font-semibold">
                <LayoutGrid className="h-4 w-4" />
                {f.courtCount}コート
              </span>
              <span className="rounded-full bg-secondary px-3 py-1 font-semibold">{formatFee(f.pricePerHour)}/時</span>
            </div>

            <p className="text-sm leading-relaxed text-foreground/90">{f.description}</p>

            {/* 対応競技 */}
            <div>
              <p className="mb-1.5 text-sm font-bold">対応競技</p>
              <div className="flex flex-wrap gap-1.5">
                {f.sportIds.map((s) => (
                  <SportBadge key={s} sportId={s} />
                ))}
              </div>
            </div>

            {/* 設備 */}
            <div>
              <p className="mb-1.5 text-sm font-bold">設備</p>
              <div className="flex flex-wrap gap-1.5">
                {f.amenities.map((a) => (
                  <Badge key={a} variant="outline">
                    <Check className="h-3 w-3" />
                    {a}
                  </Badge>
                ))}
              </div>
            </div>

            {/* 本日の空き状況 */}
            <div>
              <p className="mb-1.5 flex items-center gap-1 text-sm font-bold">
                <Clock className="h-4 w-4" />
                本日の空き状況
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {f.availability.map((slot) => {
                  const st = SLOT_STYLE[slot.status];
                  return (
                    <div key={slot.time} className={`rounded-lg border px-2 py-2 text-center ${st.cls}`}>
                      <p className="text-xs font-semibold">{slot.time}</p>
                      <p className="text-[10px]">{st.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 -mx-4 mt-4 border-t border-border bg-card/95 px-4 py-3 pb-safe backdrop-blur md:static md:mx-0 md:rounded-xl md:border">
          <Button variant="cta" size="lg" className="w-full" disabled>
            予約する（Phase 6 で対応予定）
          </Button>
        </div>
      </div>
    </>
  );
}
