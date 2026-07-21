import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MoreVertical } from "lucide-react";
import { ChatPanel } from "@/components/common/ChatPanel";
import { getConversation } from "@/mocks/chat";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: getConversation(id)?.title ?? "チャット" };
}

export default async function MessageThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const conv = getConversation(id);
  if (!conv) notFound();

  return (
    <div className="flex h-dvh flex-col md:h-[calc(100dvh-0px)]">
      {/* スレッドヘッダー */}
      <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-card/95 px-3 backdrop-blur">
        <Link href="/messages" aria-label="戻る" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <span className="text-xl" aria-hidden>
          {conv.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{conv.title}</p>
          <p className="truncate text-xs text-muted-foreground">{conv.subtitle}</p>
        </div>
        <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary" aria-label="メニュー">
          <MoreVertical className="h-5 w-5" />
        </button>
      </header>

      <ChatPanel initialMessages={conv.messages} className="flex-1 overflow-hidden px-3 py-2" />
    </div>
  );
}
