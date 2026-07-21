"use client";

import * as React from "react";
import Link from "next/link";
import { Sheet, SheetContent, SheetClose } from "@/components/ui/sheet";
import { CREATE_ACTIONS } from "@/config/navigation";

/** 作成ボトムシート（CLAUDE.md §8.1）。open 状態は親から制御 */
export function CreateSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" title="作成する" className="pb-safe">
        <ul className="grid gap-1 p-4 pt-2">
          {CREATE_ACTIONS.map((action) => (
            <li key={action.href}>
              <SheetClose asChild>
                <Link
                  href={action.href}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <action.icon className="h-5 w-5" />
                  </span>
                  {action.label}
                </Link>
              </SheetClose>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  );
}
