import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard-page-layout1/app-sidebar";
import { AppHeader } from "@/components/dashboard-page-layout1/app-header";
import { OccupiedRoomsContent } from "./occupied-rooms-content";

export default function OccupiedRoomsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <OccupiedRoomsContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
