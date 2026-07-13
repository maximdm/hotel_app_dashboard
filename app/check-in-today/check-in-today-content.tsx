"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  CalendarCheck,
  Clock,
  BedDouble,
  Users,
} from "lucide-react";

function getTodayDateStr() {
  return new Date().toISOString().split("T")[0];
}

function getDateStr(daysOffset: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

const todayCheckins = [
  {
    id: "BK-1041",
    guest: { name: "John Doe", avatar: "https://i.pravatar.cc/150?img=1" },
    room: "Deluxe Suite",
    roomNumber: "401",
    amount: "$1,250",
    nights: 3,
    checkInTime: "2:00 PM",
    status: "Confirmed" as const,
    specialRequests: "Late checkout requested",
  },
  {
    id: "BK-1044",
    guest: { name: "Sarah Wilson", avatar: "https://i.pravatar.cc/150?img=4" },
    room: "Ocean View Room",
    roomNumber: "215",
    amount: "$890",
    nights: 2,
    checkInTime: "3:00 PM",
    status: "Confirmed" as const,
    specialRequests: "Extra pillows",
  },
  {
    id: "BK-1047",
    guest: { name: "Carlos Rivera", avatar: "https://i.pravatar.cc/150?img=7" },
    room: "Deluxe Suite",
    roomNumber: "108",
    amount: "$1,350",
    nights: 3,
    checkInTime: "4:00 PM",
    status: "Confirmed" as const,
    specialRequests: undefined,
  },
  {
    id: "BK-1048",
    guest: { name: "Priya Patel", avatar: "https://i.pravatar.cc/150?img=8" },
    room: "Ocean View Room",
    roomNumber: "302",
    amount: "$960",
    nights: 2,
    checkInTime: "3:30 PM",
    status: "Pending" as const,
    specialRequests: "Airport shuttle needed",
  },
];

const stats = [
  {
    title: "Expected Check-ins",
    value: todayCheckins.length.toString(),
    icon: CalendarCheck,
    color: "text-emerald-500",
  },
  {
    title: "Total Nights",
    value: todayCheckins.reduce((acc, b) => acc + b.nights, 0).toString(),
    icon: Clock,
    color: "text-blue-500",
  },
  {
    title: "Rooms Prepared",
    value: todayCheckins.filter((b) => b.status === "Confirmed").length.toString(),
    icon: BedDouble,
    color: "text-purple-500",
  },
  {
    title: "Total Guests",
    value: todayCheckins.length.toString(),
    icon: Users,
    color: "text-amber-500",
  },
];

export function CheckInTodayContent() {
  const formatDate = () => {
    return new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "default";
      case "Pending":
        return "outline";
      default:
        return "outline";
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Check-in Today
          </h1>
          <p className="text-muted-foreground text-sm">
            {formatDate()} &mdash; {todayCheckins.length} guests expected
          </p>
        </div>
      </div>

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
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Today&apos;s Check-ins</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {todayCheckins.map((checkin) => (
              <div
                key={checkin.id}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage
                      src={checkin.guest.avatar}
                      alt={checkin.guest.name}
                    />
                    <AvatarFallback>
                      {checkin.guest.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">
                      {checkin.guest.name}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      Room {checkin.roomNumber} &middot; {checkin.room} &middot;{" "}
                      {checkin.nights} nights
                    </p>
                    {checkin.specialRequests && (
                      <p className="text-muted-foreground mt-1 text-xs italic">
                        Note: {checkin.specialRequests}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium">
                    {checkin.checkInTime}
                  </span>
                  <Badge variant={getStatusVariant(checkin.status)}>
                    {checkin.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Check-in Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Guest</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Check-in Time</TableHead>
                <TableHead>Nights</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {todayCheckins.map((checkin) => (
                <TableRow key={checkin.id}>
                  <TableCell className="font-mono text-sm">
                    {checkin.id}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage
                          src={checkin.guest.avatar}
                          alt={checkin.guest.name}
                        />
                        <AvatarFallback className="text-xs">
                          {checkin.guest.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span>{checkin.guest.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    Room {checkin.roomNumber} &middot; {checkin.room}
                  </TableCell>
                  <TableCell className="font-medium">
                    {checkin.checkInTime}
                  </TableCell>
                  <TableCell>{checkin.nights}</TableCell>
                  <TableCell className="font-medium">{checkin.amount}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(checkin.status)}>
                      {checkin.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
