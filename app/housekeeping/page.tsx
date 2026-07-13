import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard-page-layout1/app-sidebar";
import { AppHeader } from "@/components/dashboard-page-layout1/app-header";
import { HousekeepingContent } from "./housekeeping-content";

export default function HousekeepingPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <HousekeepingContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
