"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { signOut } from "./api";

export function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = React.useState(false);

  return (
    <Button
      variant="outline"
      className="w-full text-destructive"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        await signOut();
        router.push("/welcome");
        router.refresh();
      }}
    >
      <LogOut className="h-4 w-4" />
      ログアウト
    </Button>
  );
}
