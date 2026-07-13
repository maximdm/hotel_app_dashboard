import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard-page-layout1/app-sidebar";
import { AppHeader } from "@/components/dashboard-page-layout1/app-header";
import { CheckInTodayContent } from "./check-in-today-content";

export default function CheckInTodayPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <CheckInTodayContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
