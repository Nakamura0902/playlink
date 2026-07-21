import { Hammer } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { EmptyState } from "@/components/common/states";

/** 未実装ページの暫定表示（フェーズ進行で置き換え / CLAUDE.md §18） */
export function ComingSoon({ title, phase }: { title: string; phase?: string }) {
  return (
    <>
      <AppHeader title={title} />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <EmptyState
          icon={Hammer}
          title={`「${title}」は準備中です`}
          description={phase ? `${phase} で実装予定です。` : "近日実装予定です。"}
        />
      </div>
    </>
  );
}
