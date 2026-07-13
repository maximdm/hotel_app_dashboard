import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard-page-layout1/app-sidebar";
import { AppHeader } from "@/components/dashboard-page-layout1/app-header";
import { StickyNotesContent } from "./sticky-notes-content";

export default function StickyNotesPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <StickyNotesContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
