"use client";

import * as React from "react";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/mocks/chat";

/** 再利用チャットパネル（イベント/チーム/大会共通 / CLAUDE.md §9.16, §16） */
export function ChatPanel({
  initialMessages,
  className,
}: {
  initialMessages: ChatMessage[];
  className?: string;
}) {
  const [messages, setMessages] = React.useState<ChatMessage[]>(initialMessages);
  const [text, setText] = React.useState("");
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    const body = text.trim();
    if (!body) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `local_${Date.now()}`,
        senderName: "田中 健太",
        text: body,
        at: new Date().toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" }),
        isMe: true,
      },
    ]);
    setText("");
  };

  return (
    <div className={cn("flex h-full flex-col", className)}>
      <div className="flex-1 space-y-3 overflow-y-auto p-1">
        {messages.map((m) => (
          <div key={m.id} className={cn("flex", m.isMe ? "justify-end" : "justify-start")}>
            <div className={cn("max-w-[78%]", m.isMe ? "items-end" : "items-start")}>
              {!m.isMe && <p className="mb-0.5 px-1 text-xs text-muted-foreground">{m.senderName}</p>}
              <div className="flex items-end gap-1.5">
                {m.isMe && <span className="mb-0.5 text-[10px] text-muted-foreground">{m.at}</span>}
                <p
                  className={cn(
                    "whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm",
                    m.isMe
                      ? "rounded-br-sm bg-primary text-primary-foreground"
                      : "rounded-bl-sm bg-secondary text-foreground",
                  )}
                >
                  {m.text}
                </p>
                {!m.isMe && <span className="mb-0.5 text-[10px] text-muted-foreground">{m.at}</span>}
              </div>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="flex items-center gap-2 border-t border-border bg-card p-2 pb-safe"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="メッセージを入力"
          aria-label="メッセージ"
          className="h-11 flex-1 rounded-full border border-border bg-background px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          aria-label="送信"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform active:scale-95 disabled:opacity-40"
        >
          <Send className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
}
