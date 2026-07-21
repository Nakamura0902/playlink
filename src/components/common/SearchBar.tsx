"use client";

import { useRouter } from "next/navigation";
import * as React from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

/** 検索バー（ホーム/イベント共通。送信で /events へ遷移） */
export function SearchBar({
  placeholder = "競技・場所・チームを検索",
  className,
  defaultValue = "",
}: {
  placeholder?: string;
  className?: string;
  defaultValue?: string;
}) {
  const router = useRouter();
  const [value, setValue] = React.useState(defaultValue);

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const q = value.trim();
        router.push(q ? `/events?q=${encodeURIComponent(q)}` : "/events");
      }}
      className={cn("relative", className)}
    >
      <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label="検索"
        className="h-11 w-full rounded-full border border-border bg-card pl-10 pr-4 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </form>
  );
}
