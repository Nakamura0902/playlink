import { redirect } from "next/navigation";

/** ルート。認証基盤導入までは暫定でホームへ誘導（将来はスプラッシュ/認証判定） */
export default function RootPage() {
  redirect("/home");
}
