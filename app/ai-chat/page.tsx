import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard-page-layout1/app-sidebar";
import { AppHeader } from "@/components/dashboard-page-layout1/app-header";
import { AiChatContent } from "./ai-chat-content";

export default function AiChatPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <AiChatContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
