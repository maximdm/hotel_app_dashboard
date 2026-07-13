import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard-page-layout1/app-sidebar";
import { AppHeader } from "@/components/dashboard-page-layout1/app-header";
import { FreeRoomsContent } from "./free-rooms-content";

export default function FreeRoomsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <FreeRoomsContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
