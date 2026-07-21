import { CheckCircle2 } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { SearchBar } from "@/components/common/SearchBar";
import { EventsExplorer } from "@/features/events/EventsExplorer";
import { EVENTS } from "@/mocks/data";

export const metadata = { title: "イベントを探す" };

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; created?: string }>;
}) {
  const { q, created } = await searchParams;

  return (
    <>
      <AppHeader title="イベントを探す" />
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-4">
        {created && (
          <div className="flex items-center gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm font-semibold text-success">
            <CheckCircle2 className="h-5 w-5" />
            イベントを公開しました（デモ）。実データ保存は Supabase 接続時に対応します。
          </div>
        )}
        <SearchBar defaultValue={q ?? ""} />
        <EventsExplorer events={EVENTS} initialQuery={q ?? ""} />
      </div>
    </>
  );
}
