"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowUpRight,
  CalendarCheck,
  CalendarX2,
  Users,
  BedDouble,
} from "lucide-react";
import { KanbanCalendar, type KanbanItem } from "@/components/kanban-calendar";

const stats = [
  {
    title: "Check-ins Today",
    value: "14",
    change: "+3",
    icon: CalendarCheck,
    color: "text-emerald-500",
  },
  {
    title: "Check-outs Today",
    value: "8",
    change: "+1",
    icon: CalendarX2,
    color: "text-amber-500",
  },
  {
    title: "Occupied Rooms",
    value: "82",
    change: "+5",
    icon: BedDouble,
    color: "text-blue-500",
  },
  {
    title: "Expected Guests",
    value: "34",
    change: "+8",
    icon: Users,
    color: "text-purple-500",
  },
];

function getTodayDateStr() {
  return new Date().toISOString().split("T")[0];
}

function getDateStr(daysOffset: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

const initialReservations: KanbanItem[] = [
  { id: "BK-1041", title: "John Doe — Deluxe Suite", subtitle: "3 nights", time: `${getTodayDateStr()}T14:00:00`, color: "default" },
  { id: "BK-1042", title: "Jane Smith — Standard Double", subtitle: "2 nights", time: `${getTodayDateStr()}T15:00:00`, color: "default" },
  { id: "BK-1043", title: "Mike Johnson — Presidential Suite", subtitle: "5 nights", time: `${getDateStr(1)}T14:00:00`, color: "secondary" },
  { id: "BK-1044", title: "Sarah Wilson — Ocean View", subtitle: "2 nights", time: `${getDateStr(1)}T16:00:00`, color: "secondary" },
  { id: "BK-1045", title: "David Brown — Family Suite", subtitle: "4 nights", time: `${getDateStr(2)}T14:00:00`, color: "outline" },
  { id: "BK-1046", title: "Emily Davis — Executive Room", subtitle: "1 night", time: `${getDateStr(2)}T12:00:00`, color: "outline" },
  { id: "BK-1047", title: "Carlos Rivera — Deluxe Suite", subtitle: "3 nights", time: `${getDateStr(3)}T14:00:00`, color: "default" },
  { id: "BK-1048", title: "Priya Patel — Ocean View", subtitle: "2 nights", time: `${getDateStr(3)}T15:30:00`, color: "default" },
  { id: "BK-1049", title: "Lars Erikson — Presidential Suite", subtitle: "7 nights", time: `${getDateStr(4)}T14:00:00`, color: "secondary" },
  { id: "BK-1050", title: "Yuki Tanaka — Standard Double", subtitle: "2 nights", time: `${getDateStr(5)}T13:00:00`, color: "outline" },
  { id: "BK-1051", title: "Anna Kowalski — Family Suite", subtitle: "5 nights", time: `${getDateStr(5)}T15:00:00`, color: "default" },
  { id: "BK-1052", title: "Omar Hassan — Executive Room", subtitle: "3 nights", time: `${getDateStr(6)}T14:00:00`, color: "secondary" },
];

const upcomingCheckins = [
  { name: "Room 401", guest: "John Doe", time: "2:00 PM", nights: 3 },
  { name: "Room 215", guest: "Jane Smith", time: "3:00 PM", nights: 2 },
  { name: "Room 108", guest: "Carlos Rivera", time: "4:00 PM", nights: 3 },
  { name: "Room 302", guest: "Priya Patel", time: "3:30 PM", nights: 2 },
];

const upcomingCheckouts = [
  { name: "Room 305", guest: "Robert Chen", time: "11:00 AM", total: "$1,890" },
  { name: "Room 112", guest: "Lisa Wong", time: "11:30 AM", total: "$720" },
  { name: "Room 408", guest: "James Miller", time: "12:00 PM", total: "$2,450" },
];

export function ReservationsContent() {
  const [reservations, setReservations] = useState<KanbanItem[]>(initialReservations);

  const handleAdd = (item: KanbanItem) => {
    setReservations((prev) => [...prev, item]);
  };

  const handleRemove = (id: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "default";
      case "Checked In":
        return "secondary";
      case "Pending":
        return "outline";
      case "Cancelled":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Reservations
          </h1>
          <p className="text-muted-foreground text-sm">
            Manage bookings, check-ins, and check-outs.
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-muted-foreground flex items-center text-xs">
                <ArrowUpRight className="mr-1 h-3 w-3 text-emerald-500" />
                <span className="text-emerald-500 font-medium">
                  {stat.change}
                </span>
                <span className="ml-1">since yesterday</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Check-ins / Check-outs */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Today&apos;s Check-ins</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingCheckins.map((checkin) => (
                <div
                  key={checkin.name}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{checkin.guest}</p>
                    <p className="text-muted-foreground text-xs">
                      {checkin.name} &middot; {checkin.nights} nights
                    </p>
                  </div>
                  <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium">
                    {checkin.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Today&apos;s Check-outs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingCheckouts.map((checkout) => (
                <div
                  key={checkout.name}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{checkout.guest}</p>
                    <p className="text-muted-foreground text-xs">
                      {checkout.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold">
                      {checkout.total}
                    </span>
                    <p className="text-muted-foreground text-xs">
                      {checkout.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Kanban Calendar */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Weekly Reservations</CardTitle>
        </CardHeader>
        <CardContent>
          <KanbanCalendar
            items={reservations}
            onAdd={handleAdd}
            onRemove={handleRemove}
            addLabel="New Reservation"
          />
        </CardContent>
      </Card>
    </div>
  );
}
