import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard-page-layout1/app-sidebar";
import { AppHeader } from "@/components/dashboard-page-layout1/app-header";
import { TodoContent } from "./todo-content";

export default function TodoPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <TodoContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
