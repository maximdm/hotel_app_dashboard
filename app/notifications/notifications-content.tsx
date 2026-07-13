"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Bell,
  BellOff,
  CheckCheck,
  Trash2,
  Search,
  CalendarDays,
  BedDouble,
  Users,
  AlertTriangle,
  Settings,
  Mail,
  MessageSquare,
  Clock,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NotificationType = "booking" | "housekeeping" | "guest" | "system" | "payment";

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const typeConfig: Record<NotificationType, { icon: React.ReactNode; label: string; color: string }> = {
  booking: { icon: <CalendarDays className="h-4 w-4" />, label: "Booking", color: "text-blue-500" },
  housekeeping: { icon: <BedDouble className="h-4 w-4" />, label: "Housekeeping", color: "text-emerald-500" },
  guest: { icon: <Users className="h-4 w-4" />, label: "Guest", color: "text-purple-500" },
  system: { icon: <AlertTriangle className="h-4 w-4" />, label: "System", color: "text-amber-500" },
  payment: { icon: <Star className="h-4 w-4" />, label: "Payment", color: "text-pink-500" },
};

function hoursAgo(h: number) {
  const d = new Date();
  d.setHours(d.getHours() - h);
  return d.toISOString();
}

function daysAgo(d: number) {
  const dt = new Date();
  dt.setDate(dt.getDate() - d);
  dt.setHours(10, 0, 0, 0);
  return dt.toISOString();
}

const initialNotifications: Notification[] = [
  { id: "n1", type: "booking", title: "New Booking Confirmed", message: "John Doe booked a Deluxe Suite for 3 nights starting today.", time: hoursAgo(1), read: false },
  { id: "n2", type: "housekeeping", title: "Room 102 Cleaning Complete", message: "Maria Garcia finished deep cleaning Room 102.", time: hoursAgo(2), read: false },
  { id: "n3", type: "guest", title: "VIP Guest Arrival", message: "Presidential Suite guest arriving at 3:00 PM. Prepare welcome amenities.", time: hoursAgo(3), read: false },
  { id: "n4", type: "payment", title: "Payment Received", message: "Payment of $1,890 received from Robert Chen for Room 305.", time: hoursAgo(4), read: false },
  { id: "n5", type: "system", title: "Maintenance Alert", message: "Room 104 HVAC system requires immediate attention.", time: hoursAgo(5), read: true },
  { id: "n6", type: "booking", title: "Check-out Completed", message: "Lisa Wong checked out of Room 112. Total: $720.", time: hoursAgo(6), read: true },
  { id: "n7", type: "housekeeping", title: "Inspection Due", message: "Room 201 needs inspection after maintenance work.", time: hoursAgo(8), read: true },
  { id: "n8", type: "guest", title: "Guest Complaint", message: "Guest in Room 402 reported noise issue. Follow up required.", time: hoursAgo(10), read: true },
  { id: "n9", type: "system", title: "Low Inventory Alert", message: "Towel inventory on Floor 3 is below threshold. Reorder needed.", time: daysAgo(1), read: true },
  { id: "n10", type: "booking", title: "Bulk Booking Received", message: "Corporate booking for 5 rooms on Floor 4 for next week.", time: daysAgo(1), read: true },
  { id: "n11", type: "payment", title: "Invoice Overdue", message: "Invoice #INV-2045 for Mike Johnson is 3 days overdue.", time: daysAgo(2), read: true },
  { id: "n12", type: "housekeeping", title: "Staff Schedule Updated", message: "Tom Chen shift changed to evening for this week.", time: daysAgo(2), read: true },
  { id: "n13", type: "system", title: "System Update Complete", message: "Dashboard system updated to version 2.4.1 successfully.", time: daysAgo(3), read: true },
  { id: "n14", type: "guest", title: "Review Submitted", message: "Sarah Wilson left a 5-star review for Room 302.", time: daysAgo(4), read: true },
  { id: "n15", type: "booking", title: "Cancellation Request", message: "Yuki Tanaka requested cancellation for Room 201 booking.", time: daysAgo(5), read: true },
];

function groupNotifications(notifications: Notification[]) {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterdayStart = new Date(todayStart);
  yesterdayStart.setDate(yesterdayStart.getDate() - 1);

  const groups: { label: string; items: Notification[] }[] = [];
  const today: Notification[] = [];
  const yesterday: Notification[] = [];
  const earlier: Notification[] = [];

  notifications.forEach((n) => {
    const t = new Date(n.time);
    if (t >= todayStart) today.push(n);
    else if (t >= yesterdayStart) yesterday.push(n);
    else earlier.push(n);
  });

  if (today.length) groups.push({ label: "Today", items: today });
  if (yesterday.length) groups.push({ label: "Yesterday", items: yesterday });
  if (earlier.length) groups.push({ label: "Earlier", items: earlier });
  return groups;
}

export function NotificationsContent() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteAllOpen, setDeleteAllOpen] = useState(false);
  const [deleteSingleId, setDeleteSingleId] = useState<string | null>(null);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
      if (typeFilter !== "all" && n.type !== typeFilter) return false;
      if (statusFilter === "unread" && n.read) return false;
      if (statusFilter === "read" && !n.read) return false;
      if (searchQuery && !n.title.toLowerCase().includes(searchQuery.toLowerCase()) && !n.message.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [notifications, typeFilter, statusFilter, searchQuery]);

  const grouped = useMemo(() => groupNotifications(filteredNotifications), [filteredNotifications]);

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    setDeleteSingleId(null);
  };

  const deleteAllRead = () => {
    setNotifications((prev) => prev.filter((n) => !n.read));
    setDeleteAllOpen(false);
  };

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground text-sm">
            Stay updated on bookings, guests, and hotel operations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" className="h-8 gap-1.5" onClick={markAllAsRead}>
              <CheckCheck className="h-4 w-4" />
              Mark all read
            </Button>
          )}
          {notifications.some((n) => n.read) && (
            <Button variant="outline" size="sm" className="h-8 gap-1.5" onClick={() => setDeleteAllOpen(true)}>
              <Trash2 className="h-4 w-4" />
              Clear read
            </Button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Total", value: notifications.length, icon: Bell, color: "text-blue-500" },
          { title: "Unread", value: unreadCount, icon: BellOff, color: "text-amber-500" },
          { title: "Bookings", value: notifications.filter((n) => n.type === "booking").length, icon: CalendarDays, color: "text-emerald-500" },
          { title: "Urgent", value: notifications.filter((n) => n.type === "system").length, icon: AlertTriangle, color: "text-red-500" },
        ].map((stat) => (
          <Card key={stat.title} className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="shadow-sm">
        <CardContent className="pt-6">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex-1 min-w-[200px]">
              <Label htmlFor="search" className="text-xs">Search</Label>
              <div className="relative mt-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search notifications..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="min-w-[140px]">
              <Label className="text-xs">Type</Label>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="booking">Booking</SelectItem>
                  <SelectItem value="housekeeping">Housekeeping</SelectItem>
                  <SelectItem value="guest">Guest</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                  <SelectItem value="payment">Payment</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="min-w-[140px]">
              <Label className="text-xs">Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="unread">Unread</SelectItem>
                  <SelectItem value="read">Read</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification List */}
      <div className="space-y-6">
        {grouped.map((group) => (
          <div key={group.label}>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
              <Clock className="h-3.5 w-3.5" />
              {group.label}
            </h3>
            <div className="space-y-2">
              {group.items.map((notification) => {
                const cfg = typeConfig[notification.type];
                const timeAgo = getTimeAgo(notification.time);
                return (
                  <Card
                    key={notification.id}
                    className={cn(
                      "shadow-sm transition-colors cursor-pointer",
                      !notification.read && "border-l-4 border-l-primary bg-primary/5"
                    )}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className={cn("mt-0.5 shrink-0", cfg.color)}>
                          {cfg.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={cn("font-semibold text-sm", !notification.read && "font-bold")}>
                              {notification.title}
                            </span>
                            <Badge variant="outline" className="text-[10px]">
                              {cfg.label}
                            </Badge>
                            {!notification.read && (
                              <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {notification.message}
                          </p>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-xs text-muted-foreground">{timeAgo}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {!notification.read && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              title="Mark as read"
                              onClick={(e) => {
                                e.stopPropagation();
                                markAsRead(notification.id);
                              }}
                            >
                              <CheckCheck className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            title="Delete"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteSingleId(notification.id);
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
        {filteredNotifications.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <BellOff className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>No notifications to show.</p>
          </div>
        )}
      </div>

      {/* Notification Preferences */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Settings className="h-4 w-4" />
            Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: "New Bookings", desc: "Get notified when a new reservation is made", icon: CalendarDays, defaultOn: true },
            { label: "Check-in / Check-out", desc: "Alerts for guest arrivals and departures", icon: Users, defaultOn: true },
            { label: "Housekeeping Updates", desc: "Room cleaning status changes", icon: BedDouble, defaultOn: true },
            { label: "Payment Alerts", desc: "Payment received, overdue invoices", icon: Star, defaultOn: true },
            { label: "System Alerts", desc: "Maintenance, inventory, and system updates", icon: AlertTriangle, defaultOn: false },
            { label: "Email Notifications", desc: "Receive notifications via email", icon: Mail, defaultOn: false },
            { label: "Guest Messages", desc: "Direct messages from guests", icon: MessageSquare, defaultOn: true },
          ].map((pref) => (
            <div key={pref.label}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <pref.icon className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="text-sm font-medium">{pref.label}</div>
                    <div className="text-xs text-muted-foreground">{pref.desc}</div>
                  </div>
                </div>
                <Switch defaultChecked={pref.defaultOn} />
              </div>
              <Separator className="mt-4" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Delete Single Confirmation */}
      <AlertDialog open={!!deleteSingleId} onOpenChange={(open) => !open && setDeleteSingleId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Notification</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this notification? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteSingleId && deleteNotification(deleteSingleId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete All Read Confirmation */}
      <AlertDialog open={deleteAllOpen} onOpenChange={setDeleteAllOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear All Read Notifications</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove all read notifications. Unread notifications will be kept.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={deleteAllRead}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Clear All
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function getTimeAgo(iso: string): string {
  const now = new Date();
  const then = new Date(iso);
  const diffMs = now.getTime() - then.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay === 1) return "Yesterday";
  if (diffDay < 7) return `${diffDay}d ago`;
  return then.toLocaleDateString();
}
