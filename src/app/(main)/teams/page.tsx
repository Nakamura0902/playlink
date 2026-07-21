import Link from "next/link";
import { Plus } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { SectionHeader } from "@/components/common/SectionHeader";
import { TeamRow } from "@/components/common/TeamRow";
import { EmptyState } from "@/components/common/states";
import { Button } from "@/components/ui/button";
import { MY_TEAMS, FOLLOWING_TEAMS } from "@/mocks/data";

export const metadata = { title: "チーム" };

export default function TeamsPage() {
  return (
    <>
      <AppHeader title="チーム" />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-4">
        <div className="flex justify-end">
          <Button asChild variant="cta" size="sm">
            <Link href="/teams/create">
              <Plus className="h-4 w-4" />
              チームを作成
            </Link>
          </Button>
        </div>

        <section className="space-y-3">
          <SectionHeader title="所属チーム" />
          {MY_TEAMS.length > 0 ? (
            <div className="space-y-2">
              {MY_TEAMS.map((team) => (
                <TeamRow key={team.id} team={team} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="まだチームに所属していません"
              description="チームを作成するか、気になるチームをフォローしましょう。"
              action={{ label: "チームを作成" }}
            />
          )}
        </section>

        <section className="space-y-3">
          <SectionHeader title="フォロー中のチーム" />
          <div className="space-y-2">
            {FOLLOWING_TEAMS.map((team) => (
              <TeamRow key={team.id} team={team} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
