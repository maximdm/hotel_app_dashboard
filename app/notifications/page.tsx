import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard-page-layout1/app-sidebar";
import { AppHeader } from "@/components/dashboard-page-layout1/app-header";
import { NotificationsContent } from "./notifications-content";

export default function NotificationsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <NotificationsContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
