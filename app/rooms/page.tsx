import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard-page-layout1/app-sidebar";
import { AppHeader } from "@/components/dashboard-page-layout1/app-header";
import { RoomsContent } from "./rooms-content";

export default function RoomsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <RoomsContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
