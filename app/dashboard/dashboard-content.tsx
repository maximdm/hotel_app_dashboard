"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BedDouble,
  DollarSign,
  TrendingUp,
  Users,
  ArrowUpRight,
  CalendarCheck,
  AlertCircle,
} from "lucide-react";
import LeadBySourceCardComponent from "@/components/chart13";
import LineChartComponent from "@/components/chart3";
import TableComponent from "@/components/table4";
import { useUser } from "@/components/user-provider";
import { type DateMode } from "@/components/date-range-filter";
import PresentationRevenueChart from "@/components/presentation-revenue-chart";

const stats = [
  {
    title: "Total Bookings",
    value: "1,248",
    change: "+12.5%",
    trend: "up" as const,
    icon: BedDouble,
  },
  {
    title: "Revenue",
    value: "$284,520",
    change: "+8.2%",
    trend: "up" as const,
    icon: DollarSign,
  },
  {
    title: "Occupancy Rate",
    value: "82.4%",
    change: "+3.1%",
    trend: "up" as const,
    icon: TrendingUp,
  },
  {
    title: "Total Guests",
    value: "2,847",
    change: "+15.3%",
    trend: "up" as const,
    icon: Users,
  },
];

const upcomingCheckins = [
  { name: "Room 401", guest: "Alice Johnson", time: "2:00 PM" },
  { name: "Room 215", guest: "Bob Smith", time: "3:30 PM" },
  { name: "Room 108", guest: "Carol White", time: "4:00 PM" },
  { name: "Room 302", guest: "David Brown", time: "5:15 PM" },
];

const alerts = [
  { message: "Room 512 maintenance scheduled", type: "warning" },
  { message: "VIP guest arriving at 6 PM", type: "info" },
  { message: "Pool cleaning completed", type: "success" },
];

export function DashboardContent() {
  const { user } = useUser();
  const [dateMode, setDateMode] = React.useState<DateMode>("month");
  const [referenceDate, setReferenceDate] = React.useState<Date>(new Date());

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {getGreeting()}, {user.name.split(" ")[0]}
          </h1>
          <p className="text-muted-foreground text-sm">
            Here&apos;s what&apos;s happening at Hotel Stop today.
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
              <stat.icon className="text-muted-foreground h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-muted-foreground flex items-center text-xs">
                <ArrowUpRight className="mr-1 h-3 w-3 text-emerald-500" />
                <span className="text-emerald-500 font-medium">
                  {stat.change}
                </span>
                <span className="ml-1">from last month</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <LeadBySourceCardComponent
          mode={dateMode}
          referenceDate={referenceDate}
          onModeChange={setDateMode}
          onDateChange={setReferenceDate}
        />
        <PresentationRevenueChart />
      </div>

      {/* Second Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <LineChartComponent />

        {/* Upcoming Check-ins */}
        <Card className="shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CalendarCheck className="h-4 w-4" />
              <CardTitle>Today&apos;s Check-ins</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingCheckins.map((checkin) => (
                <div
                  key={checkin.name}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{checkin.guest}</p>
                    <p className="text-muted-foreground text-xs">
                      {checkin.name}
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
      </div>

      {/* Alerts */}
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            <CardTitle>Recent Activity</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.map((alert, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-lg border p-3"
              >
                <div
                  className={`h-2 w-2 rounded-full ${
                    alert.type === "warning"
                      ? "bg-amber-500"
                      : alert.type === "success"
                        ? "bg-emerald-500"
                        : "bg-blue-500"
                  }`}
                />
                <span className="text-sm">{alert.message}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Bookings Table */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Recent Reservations</CardTitle>
        </CardHeader>
        <CardContent>
          <TableComponent />
        </CardContent>
      </Card>
    </div>
  );
}
