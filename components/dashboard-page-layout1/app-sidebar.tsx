"use client";

import * as React from "react";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  BedDouble,
  Settings2,
  CreditCard,
  BarChart3,
  Star,
  Mail,
  Bell,
  SprayCan,
  Sparkles,
  ListTodo,
  StickyNote,
} from "lucide-react";

import { NavMain } from "./nav-main";
import { NavProjects } from "./nav-projects";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";

const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
      isActive: true,
    },
    {
      title: "Reservations",
      url: "/reservations",
      icon: CalendarDays,
      items: [
        { title: "All Bookings", url: "/bookings" },
        { title: "Check-in Today", url: "/check-in-today" },
        { title: "Check-out Today", url: "/check-out-today" },
      ],
    },
    {
      title: "Guests",
      url: "/guests",
      icon: Users,
    },
    {
      title: "Rooms",
      url: "/rooms",
      icon: BedDouble,
      items: [
        { title: "All Rooms", url: "/rooms" },
        { title: "Free Rooms", url: "/rooms/free" },
        { title: "Occupied Rooms", url: "/rooms/occupied" },
      ],
    },
    {
      title: "Housekeeping",
      url: "/housekeeping",
      icon: SprayCan,
    },
    {
      title: "Payments",
      url: "/payments",
      icon: CreditCard,
    },
    {
      title: "Analytics",
      url: "/analytics",
      icon: BarChart3,
    },
    {
      title: "Reviews",
      url: "/reviews",
      icon: Star,
    },
    {
      title: "AI Chat",
      url: "/ai-chat",
      icon: Sparkles,
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings2,
    },
  ],
  projects: [
    {
      name: "To-Do",
      url: "/todo",
      icon: ListTodo,
      items: [
        { title: "Tasks", url: "/todo" },
        { title: "Sticky Notes", url: "/sticky-notes" },
      ],
    },
    {
      name: "Email Inbox",
      url: "/email",
      icon: Mail,
    },
    {
      name: "Notifications",
      url: "/notifications",
      icon: Bell,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/dashboard">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <BedDouble className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Hotel Stop</span>
                  <span className="truncate text-xs">Hotel Dashboard</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <ScrollArea className="h-full">
          <NavMain items={data.navMain} />
          <NavProjects projects={data.projects} />
        </ScrollArea>
      </SidebarContent>
    </Sidebar>
  );
}
