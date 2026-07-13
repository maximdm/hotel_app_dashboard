import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard-page-layout1/app-sidebar";
import { AppHeader } from "@/components/dashboard-page-layout1/app-header";
import { CheckOutTodayContent } from "./check-out-today-content";

export default function CheckOutTodayPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <CheckOutTodayContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
