"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, Check, Save } from "lucide-react";
import { SPORT_LIST, getSport } from "@/config/sports";
import { LEVEL_OPTIONS } from "@/config/onboarding";
import { FACILITIES } from "@/mocks/data";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/common/FormField";
import { formatFee } from "@/lib/format";
import { cn } from "@/lib/utils";
import {
  eventCreateSchema,
  EVENT_CREATE_STEPS,
  DRAFT_KEY,
  type EventCreateInput,
} from "./create-schema";

const GENDER_OPTIONS = [
  { value: "any", label: "指定なし" },
  { value: "mixed", label: "男女混合" },
  { value: "male", label: "男性" },
  { value: "female", label: "女性" },
] as const;

const defaults: EventCreateInput = {
  sportId: "",
  title: "",
  description: "",
  visibility: "public",
  date: "",
  startTime: "",
  endTime: "",
  facilityId: "",
  meetingPoint: "",
  capacity: 10,
  feeYen: 500,
  level: "beginner",
  gender: "any",
  joinPolicy: "instant",
  beginnerFriendly: false,
  soloWelcome: false,
  gearRental: false,
  matchTime: "",
  ruleNotes: "",
};

export function EventCreateForm() {
  const router = useRouter();
  const [step, setStep] = React.useState(0);
  const [saved, setSaved] = React.useState(false);

  const form = useForm<EventCreateInput>({
    resolver: zodResolver(eventCreateSchema),
    mode: "onChange",
    defaultValues: defaults,
  });
  const { register, handleSubmit, trigger, setValue, watch, reset, formState } = form;
  const values = watch();

  // 下書きの復元（CLAUDE.md §17 自動保存 / 戻る操作で入力を失わない）
  const restored = React.useRef(false);
  React.useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) reset({ ...defaults, ...JSON.parse(raw) });
    } catch {
      // ignore
    }
  }, [reset]);

  // 変更のたびに下書きを自動保存
  React.useEffect(() => {
    const sub = watch((v) => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(v));
        setSaved(true);
      } catch {
        // ignore
      }
    });
    return () => sub.unsubscribe();
  }, [watch]);

  const next = async () => {
    const ok = await trigger(EVENT_CREATE_STEPS[step]!.fields);
    if (ok) setStep((s) => Math.min(s + 1, EVENT_CREATE_STEPS.length - 1));
  };

  const onSubmit = (_data: EventCreateInput) => {
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
    router.push("/events?created=1");
  };

  const isLast = step === EVENT_CREATE_STEPS.length - 1;

  return (
    <div>
      {/* ステップ進捗 */}
      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-bold">{EVENT_CREATE_STEPS[step]!.title}</span>
          <span className="flex items-center gap-2 text-muted-foreground">
            {saved && (
              <span className="flex items-center gap-1 text-success">
                <Save className="h-3.5 w-3.5" /> 下書き保存済み
              </span>
            )}
            {step + 1} / {EVENT_CREATE_STEPS.length}
          </span>
        </div>
        <div className="flex gap-1">
          {EVENT_CREATE_STEPS.map((_, i) => (
            <div key={i} className={cn("h-1.5 flex-1 rounded-full", i <= step ? "bg-accent" : "bg-muted")} />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Step1 基本情報 */}
        {step === 0 && (
          <>
            <FormField label="競技" error={formState.errors.sportId?.message}>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SPORT_LIST.map((s) => (
                  <SegButton
                    key={s.id}
                    active={values.sportId === s.id}
                    onClick={() => setValue("sportId", s.id, { shouldValidate: true })}
                  >
                    <span aria-hidden>{s.emoji}</span> {s.name}
                  </SegButton>
                ))}
              </div>
            </FormField>
            <FormField label="イベント名" htmlFor="title" error={formState.errors.title?.message}>
              <Input id="title" placeholder="例: 社会人ゆるバスケ" {...register("title")} />
            </FormField>
            <FormField label="説明" htmlFor="description" error={formState.errors.description?.message}>
              <Textarea id="description" placeholder="どんなイベントか、雰囲気やレベル感を書きましょう" {...register("description")} />
            </FormField>
            <FormField label="公開範囲">
              <div className="grid grid-cols-2 gap-2">
                <SegButton active={values.visibility === "public"} onClick={() => setValue("visibility", "public")}>
                  公開
                </SegButton>
                <SegButton active={values.visibility === "unlisted"} onClick={() => setValue("visibility", "unlisted")}>
                  限定公開
                </SegButton>
              </div>
            </FormField>
          </>
        )}

        {/* Step2 日時・場所 */}
        {step === 1 && (
          <>
            <FormField label="開催日" htmlFor="date" error={formState.errors.date?.message}>
              <Input id="date" type="date" {...register("date")} />
            </FormField>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="開始時間" htmlFor="startTime" error={formState.errors.startTime?.message}>
                <Input id="startTime" type="time" {...register("startTime")} />
              </FormField>
              <FormField label="終了時間" htmlFor="endTime" error={formState.errors.endTime?.message}>
                <Input id="endTime" type="time" {...register("endTime")} />
              </FormField>
            </div>
            <FormField label="施設" error={formState.errors.facilityId?.message}>
              <div className="space-y-2">
                {FACILITIES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setValue("facilityId", f.id, { shouldValidate: true })}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left text-sm transition-colors",
                      values.facilityId === f.id ? "border-primary bg-primary/5" : "border-border hover:bg-secondary",
                    )}
                  >
                    <span>
                      <span className="block font-semibold">{f.name}</span>
                      <span className="block text-xs text-muted-foreground">{f.area}</span>
                    </span>
                    {values.facilityId === f.id && <Check className="h-4 w-4 text-primary" />}
                  </button>
                ))}
              </div>
            </FormField>
            <FormField label="集合場所（任意）" htmlFor="meetingPoint">
              <Input id="meetingPoint" placeholder="例: 体育館入口" {...register("meetingPoint")} />
            </FormField>
          </>
        )}

        {/* Step3 募集条件 */}
        {step === 2 && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="募集人数" htmlFor="capacity" error={formState.errors.capacity?.message}>
                <Input id="capacity" type="number" min={2} {...register("capacity", { valueAsNumber: true })} />
              </FormField>
              <FormField label="参加費（円）" htmlFor="feeYen" error={formState.errors.feeYen?.message}>
                <Input id="feeYen" type="number" min={0} step={100} {...register("feeYen", { valueAsNumber: true })} />
              </FormField>
            </div>
            <FormField label="レベル">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {LEVEL_OPTIONS.map((o) => (
                  <SegButton key={o.value} active={values.level === o.value} onClick={() => setValue("level", o.value)}>
                    {o.label}
                  </SegButton>
                ))}
              </div>
            </FormField>
            <FormField label="性別条件">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {GENDER_OPTIONS.map((o) => (
                  <SegButton key={o.value} active={values.gender === o.value} onClick={() => setValue("gender", o.value)}>
                    {o.label}
                  </SegButton>
                ))}
              </div>
            </FormField>
            <FormField label="参加方式">
              <div className="grid grid-cols-2 gap-2">
                <SegButton active={values.joinPolicy === "instant"} onClick={() => setValue("joinPolicy", "instant")}>
                  即時参加
                </SegButton>
                <SegButton active={values.joinPolicy === "approval"} onClick={() => setValue("joinPolicy", "approval")}>
                  承認制
                </SegButton>
              </div>
            </FormField>
            <div className="space-y-2">
              <CheckRow label="初心者歓迎" checked={!!values.beginnerFriendly} onChange={(v) => setValue("beginnerFriendly", v)} />
              <CheckRow label="1人参加歓迎" checked={!!values.soloWelcome} onChange={(v) => setValue("soloWelcome", v)} />
              <CheckRow label="用具貸出あり" checked={!!values.gearRental} onChange={(v) => setValue("gearRental", v)} />
            </div>
          </>
        )}

        {/* Step4 ルール */}
        {step === 3 && (
          <>
            <FormField label="試合時間（任意）" htmlFor="matchTime">
              <Input id="matchTime" placeholder="例: 8分×4クォーター" {...register("matchTime")} />
            </FormField>
            <FormField label="ローカルルール・補足（任意）" htmlFor="ruleNotes">
              <Textarea id="ruleNotes" placeholder="例: タイムアウトなし / 女性得点+1 など" {...register("ruleNotes")} />
            </FormField>
            <p className="text-xs text-muted-foreground">
              公式ルールとの差分表示や保存済みルールの適用は今後のフェーズで対応します。
            </p>
          </>
        )}

        {/* Step5 確認 */}
        {step === 4 && <ConfirmPreview values={values} />}

        {/* ナビゲーション */}
        <div className="flex items-center gap-2 pt-2">
          {step > 0 && (
            <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)}>
              <ChevronLeft className="h-4 w-4" />
              戻る
            </Button>
          )}
          {isLast ? (
            <Button type="submit" variant="cta" size="lg" className="flex-1">
              公開する
            </Button>
          ) : (
            <Button type="button" variant="primary" size="lg" className="flex-1" onClick={next}>
              次へ
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

function SegButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors",
        active ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-secondary",
      )}
    >
      {children}
    </button>
  );
}

function CheckRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5 text-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-5 w-5 rounded border-border accent-[hsl(var(--accent))]"
      />
      {label}
    </label>
  );
}

function ConfirmPreview({ values }: { values: EventCreateInput }) {
  const sport = values.sportId ? getSport(values.sportId as Parameters<typeof getSport>[0]) : null;
  const facility = FACILITIES.find((f) => f.id === values.facilityId);
  const rows: [string, string][] = [
    ["競技", sport ? `${sport.emoji} ${sport.name}` : "—"],
    ["イベント名", values.title || "—"],
    ["日時", values.date ? `${values.date} ${values.startTime}〜${values.endTime}` : "—"],
    ["場所", facility?.name ?? "—"],
    ["募集人数", `${values.capacity}名`],
    ["参加費", formatFee(Number(values.feeYen))],
    ["参加方式", values.joinPolicy === "instant" ? "即時参加" : "承認制"],
  ];
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">内容を確認して公開してください。</p>
      <dl className="divide-y divide-border rounded-xl border border-border">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm">
            <dt className="shrink-0 text-muted-foreground">{k}</dt>
            <dd className="text-right font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
