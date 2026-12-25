import { AssistantChat } from "@/components/assistant/assistant-chat";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireRole } from "@/lib/session";

export default async function CustomerLayout({ children }) {
  const user = await requireRole("customer");
  return (
    <DashboardShell user={user}>
      {/* Space at the end of the page, so the chat button never covers the last row */}
      <div className="pb-20">{children}</div>
      <AssistantChat />
    </DashboardShell>
  );
}
