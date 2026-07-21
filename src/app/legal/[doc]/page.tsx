import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const DOCS: Record<string, { title: string; body: string }> = {
  terms: {
    title: "利用規約",
    body: "本規約はデモ用のプレースホルダです。正式な利用規約は公開前に整備します。PLAYLINK は社会人スポーツの募集・参加・運営を支援するサービスです。",
  },
  privacy: {
    title: "プライバシーポリシー",
    body: "本ポリシーはデモ用のプレースホルダです。取得する情報・利用目的・第三者提供・現在地/通知の取り扱い（オプトイン）などを公開前に明記します。",
  },
};

export function generateStaticParams() {
  return Object.keys(DOCS).map((doc) => ({ doc }));
}

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }) {
  const { doc } = await params;
  return { title: DOCS[doc]?.title ?? "ドキュメント" };
}

export default async function LegalPage({ params }: { params: Promise<{ doc: string }> }) {
  const { doc } = await params;
  const content = DOCS[doc];
  if (!content) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Link href="/register" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        戻る
      </Link>
      <h1 className="text-2xl font-black">{content.title}</h1>
      <p className="mt-4 leading-relaxed text-foreground/90">{content.body}</p>
    </div>
  );
}
