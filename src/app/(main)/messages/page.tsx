import Link from "next/link";
import { AppHeader } from "@/components/layout/AppHeader";
import { CONVERSATIONS } from "@/mocks/chat";

export const metadata = { title: "メッセージ" };

export default function MessagesPage() {
  return (
    <>
      <AppHeader title="メッセージ" />
      <div className="mx-auto max-w-3xl px-4 py-4">
        <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {CONVERSATIONS.map((c) => {
            const last = c.messages[c.messages.length - 1];
            return (
              <li key={c.id}>
                <Link href={`/messages/${c.id}`} className="flex items-center gap-3 p-3 hover:bg-secondary/50">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-xl" aria-hidden>
                    {c.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold">{c.title}</p>
                      {last && <span className="shrink-0 text-[10px] text-muted-foreground">{last.at}</span>}
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      {last ? `${last.isMe ? "自分: " : ""}${last.text}` : c.subtitle}
                    </p>
                  </div>
                  {c.unread > 0 && (
                    <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
                      {c.unread}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
