import { AppHeader } from "@/components/layout/AppHeader";
import { EventCreateForm } from "@/features/events/EventCreateForm";

export const metadata = { title: "イベントを作成" };

export default function EventCreatePage() {
  return (
    <>
      <AppHeader title="イベントを作成" />
      <div className="mx-auto max-w-2xl px-4 py-4">
        <EventCreateForm />
      </div>
    </>
  );
}
