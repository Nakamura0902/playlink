import Link from "next/link";
import { MapPin, ChevronRight, LayoutGrid } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { SectionHeader } from "@/components/common/SectionHeader";
import { getSport } from "@/config/sports";
import { formatFee } from "@/lib/format";
import { FACILITY_LIST } from "@/mocks/data";

export const metadata = { title: "施設" };

export default function FacilitiesPage() {
  return (
    <>
      <AppHeader title="施設" />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-4">
        <SectionHeader title="施設一覧" />
        <div className="space-y-2">
          {FACILITY_LIST.map((f) => (
            <Link
              key={f.id}
              href={`/facilities/${f.id}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:bg-secondary/50"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-secondary text-2xl" aria-hidden>
                🏟️
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{f.name}</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {f.area}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <LayoutGrid className="h-3.5 w-3.5" />
                    {f.courtCount}コート
                  </span>
                  <span>{formatFee(f.pricePerHour)}/時</span>
                  <span className="flex gap-0.5">
                    {f.sportIds.slice(0, 4).map((s) => (
                      <span key={s} aria-hidden>
                        {getSport(s).emoji}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
