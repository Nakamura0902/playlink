"use client";

import * as React from "react";
import { Check, CalendarPlus, MessageSquare } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { formatEventDate, formatFee } from "@/lib/format";
import type { SportEvent, ParticipationStatus } from "@/types/domain";

/**
 * イベント参加のアクションバー + 参加確認シート（CLAUDE.md §9.4 / §9.5）。
 * ユーザー状態に応じて主要ボタンを切り替える。デモのためローカル状態で遷移。
 */
export function JoinActionBar({ event }: { event: SportEvent }) {
  const [status, setStatus] = React.useState<ParticipationStatus>("none");
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [ruleChecked, setRuleChecked] = React.useState(false);
  const [cancelChecked, setCancelChecked] = React.useState(false);

  const canConfirm = ruleChecked && cancelChecked;

  const confirm = () => {
    setStatus(event.joinPolicy === "instant" ? "confirmed" : "pending");
    setConfirmOpen(false);
    setRuleChecked(false);
    setCancelChecked(false);
  };

  return (
    <>
      {/* スティッキーアクションバー（モバイルは画面下部固定 / CLAUDE.md §9.4） */}
      <div className="sticky bottom-0 z-30 -mx-4 border-t border-border bg-card/95 px-4 py-3 pb-safe backdrop-blur md:static md:mx-0 md:rounded-xl md:border">
        {status === "none" && (
          <Button variant="cta" size="lg" className="w-full" onClick={() => setConfirmOpen(true)}>
            このイベントに参加する
            <span className="font-normal">・{formatFee(event.feeYen)}</span>
          </Button>
        )}

        {status === "pending" && (
          <div className="space-y-2">
            <Button variant="secondary" size="lg" className="w-full" disabled>
              承認待ち
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              主催者の承認をお待ちください
            </p>
          </div>
        )}

        {status === "confirmed" && (
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2 rounded-lg bg-success/10 py-2.5 text-sm font-semibold text-success">
              <Check className="h-5 w-5" />
              参加予定です
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm">
                <MessageSquare className="h-4 w-4" />
                イベントチャット
              </Button>
              <Button variant="outline" size="sm">
                <CalendarPlus className="h-4 w-4" />
                カレンダーに追加
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* 参加確認シート（CLAUDE.md §9.5） */}
      <Sheet open={confirmOpen} onOpenChange={setConfirmOpen}>
        <SheetContent side="bottom" title="このイベントに参加しますか？" className="pb-safe">
          <div className="space-y-4 p-5 pt-3">
            <dl className="space-y-2 rounded-xl bg-secondary/60 p-3 text-sm">
              <Row label="イベント" value={event.title} />
              <Row label="開催日時" value={formatEventDate(event.startsAt)} />
              <Row label="場所" value={event.facility.name} />
              <Row label="参加費" value={formatFee(event.feeYen)} strong />
            </dl>

            <div className="rounded-xl border border-border p-3 text-sm">
              <p className="font-semibold">キャンセル条件</p>
              <p className="mt-1 text-muted-foreground">
                開催24時間前まで無料。それ以降は参加費の50%が発生します。
              </p>
            </div>

            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={ruleChecked}
                onChange={(e) => setRuleChecked(e.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 rounded border-border accent-[hsl(var(--accent))]"
              />
              重要ルールを確認しました
            </label>
            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={cancelChecked}
                onChange={(e) => setCancelChecked(e.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 rounded border-border accent-[hsl(var(--accent))]"
              />
              キャンセル条件に同意します
            </label>

            <Button
              variant="cta"
              size="lg"
              className="w-full"
              disabled={!canConfirm}
              onClick={confirm}
            >
              参加を確定する
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="shrink-0 text-muted-foreground">{label}</dt>
      <dd className={strong ? "font-bold" : "font-medium"}>{value}</dd>
    </div>
  );
}
