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
  CalendarX2,
  Clock,
  BedDouble,
  CreditCard,
} from "lucide-react";

function getDateStr(daysOffset: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

const todayCheckouts = [
  {
    id: "BK-1038",
    guest: { name: "Robert Chen", avatar: "https://i.pravatar.cc/150?img=13" },
    room: "Presidential Suite",
    roomNumber: "505",
    amount: "$1,890",
    nights: 4,
    checkOutTime: "11:00 AM",
    status: "Checked In" as const,
    paymentMethod: "Credit Card",
  },
  {
    id: "BK-1039",
    guest: { name: "Lisa Wong", avatar: "https://i.pravatar.cc/150?img=14" },
    room: "Standard Double",
    roomNumber: "112",
    amount: "$720",
    nights: 2,
    checkOutTime: "11:30 AM",
    status: "Checked In" as const,
    paymentMethod: "PayPal",
  },
  {
    id: "BK-1040",
    guest: { name: "James Miller", avatar: "https://i.pravatar.cc/150?img=15" },
    room: "Family Suite",
    roomNumber: "408",
    amount: "$2,450",
    nights: 5,
    checkOutTime: "12:00 PM",
    status: "Checked In" as const,
    paymentMethod: "Bank Transfer",
  },
  {
    id: "BK-1046",
    guest: { name: "Emily Davis", avatar: "https://i.pravatar.cc/150?img=6" },
    room: "Executive Room",
    roomNumber: "303",
    amount: "$720",
    nights: 2,
    checkOutTime: "10:00 AM",
    status: "Checked In" as const,
    paymentMethod: "Credit Card",
  },
  {
    id: "BK-1052",
    guest: { name: "Omar Hassan", avatar: "https://i.pravatar.cc/150?img=12" },
    room: "Executive Room",
    roomNumber: "210",
    amount: "$1,080",
    nights: 3,
    checkOutTime: "11:00 AM",
    status: "Checked In" as const,
    paymentMethod: "Debit Card",
  },
];

const stats = [
  {
    title: "Expected Check-outs",
    value: todayCheckouts.length.toString(),
    icon: CalendarX2,
    color: "text-amber-500",
  },
  {
    title: "Total Revenue",
    value: `$${todayCheckouts
      .reduce((acc, b) => acc + parseInt(b.amount.replace(/[$,]/g, "")), 0)
      .toLocaleString()}`,
    icon: CreditCard,
    color: "text-emerald-500",
  },
  {
    title: "Rooms to Release",
    value: todayCheckouts.length.toString(),
    icon: BedDouble,
    color: "text-blue-500",
  },
  {
    title: "Avg. Stay",
    value: `${Math.round(
      todayCheckouts.reduce((acc, b) => acc + b.nights, 0) /
        todayCheckouts.length
    )} nights`,
    icon: Clock,
    color: "text-purple-500",
  },
];

export function CheckOutTodayContent() {
  const formatDate = () => {
    return new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Check-out Today
          </h1>
          <p className="text-muted-foreground text-sm">
            {formatDate()} &mdash; {todayCheckouts.length} guests departing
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
          <CardTitle>Today&apos;s Departures</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {todayCheckouts.map((checkout) => (
              <div
                key={checkout.id}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage
                      src={checkout.guest.avatar}
                      alt={checkout.guest.name}
                    />
                    <AvatarFallback>
                      {checkout.guest.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">
                      {checkout.guest.name}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      Room {checkout.roomNumber} &middot; {checkout.room} &middot;{" "}
                      {checkout.nights} nights
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-sm font-semibold">
                      {checkout.amount}
                    </span>
                    <p className="text-muted-foreground text-xs">
                      {checkout.paymentMethod}
                    </p>
                  </div>
                  <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium">
                    {checkout.checkOutTime}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Departure Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Guest</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Check-out Time</TableHead>
                <TableHead>Nights</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Payment</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {todayCheckouts.map((checkout) => (
                <TableRow key={checkout.id}>
                  <TableCell className="font-mono text-sm">
                    {checkout.id}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage
                          src={checkout.guest.avatar}
                          alt={checkout.guest.name}
                        />
                        <AvatarFallback className="text-xs">
                          {checkout.guest.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span>{checkout.guest.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    Room {checkout.roomNumber} &middot; {checkout.room}
                  </TableCell>
                  <TableCell className="font-medium">
                    {checkout.checkOutTime}
                  </TableCell>
                  <TableCell>{checkout.nights}</TableCell>
                  <TableCell className="font-medium">
                    {checkout.amount}
                  </TableCell>
                  <TableCell>{checkout.paymentMethod}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
