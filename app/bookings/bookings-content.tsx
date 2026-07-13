"use client";

import { useState } from "react";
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
  ArrowUpRight,
  CalendarDays,
  CalendarCheck,
  CalendarX2,
  BedDouble,
  Search,
} from "lucide-react";

function getTodayDateStr() {
  return new Date().toISOString().split("T")[0];
}

function getDateStr(daysOffset: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

const allBookings = [
  {
    id: "BK-1041",
    guest: { name: "John Doe", avatar: "https://i.pravatar.cc/150?img=1" },
    room: "Deluxe Suite",
    amount: "$1,250",
    payment: "Credit Card",
    status: "Confirmed" as const,
    checkIn: getTodayDateStr(),
    checkOut: getDateStr(3),
  },
  {
    id: "BK-1042",
    guest: { name: "Jane Smith", avatar: "https://i.pravatar.cc/150?img=2" },
    room: "Standard Double",
    amount: "$480",
    payment: "PayPal",
    status: "Checked In" as const,
    checkIn: getDateStr(-1),
    checkOut: getDateStr(1),
  },
  {
    id: "BK-1043",
    guest: { name: "Mike Johnson", avatar: "https://i.pravatar.cc/150?img=3" },
    room: "Presidential Suite",
    amount: "$3,200",
    payment: "Bank Transfer",
    status: "Pending" as const,
    checkIn: getDateStr(1),
    checkOut: getDateStr(6),
  },
  {
    id: "BK-1044",
    guest: { name: "Sarah Wilson", avatar: "https://i.pravatar.cc/150?img=4" },
    room: "Ocean View Room",
    amount: "$890",
    payment: "Credit Card",
    status: "Confirmed" as const,
    checkIn: getTodayDateStr(),
    checkOut: getDateStr(2),
  },
  {
    id: "BK-1045",
    guest: { name: "David Brown", avatar: "https://i.pravatar.cc/150?img=5" },
    room: "Family Suite",
    amount: "$1,680",
    payment: "Debit Card",
    status: "Cancelled" as const,
    checkIn: getDateStr(2),
    checkOut: getDateStr(6),
  },
  {
    id: "BK-1046",
    guest: { name: "Emily Davis", avatar: "https://i.pravatar.cc/150?img=6" },
    room: "Executive Room",
    amount: "$720",
    payment: "Credit Card",
    status: "Checked In" as const,
    checkIn: getDateStr(-2),
    checkOut: getTodayDateStr(),
  },
  {
    id: "BK-1047",
    guest: { name: "Carlos Rivera", avatar: "https://i.pravatar.cc/150?img=7" },
    room: "Deluxe Suite",
    amount: "$1,350",
    payment: "Credit Card",
    status: "Confirmed" as const,
    checkIn: getTodayDateStr(),
    checkOut: getDateStr(3),
  },
  {
    id: "BK-1048",
    guest: { name: "Priya Patel", avatar: "https://i.pravatar.cc/150?img=8" },
    room: "Ocean View Room",
    amount: "$960",
    payment: "PayPal",
    status: "Confirmed" as const,
    checkIn: getTodayDateStr(),
    checkOut: getDateStr(2),
  },
  {
    id: "BK-1049",
    guest: { name: "Lars Erikson", avatar: "https://i.pravatar.cc/150?img=9" },
    room: "Presidential Suite",
    amount: "$5,600",
    payment: "Bank Transfer",
    status: "Pending" as const,
    checkIn: getDateStr(4),
    checkOut: getDateStr(11),
  },
  {
    id: "BK-1050",
    guest: { name: "Yuki Tanaka", avatar: "https://i.pravatar.cc/150?img=10" },
    room: "Standard Double",
    amount: "$480",
    payment: "Credit Card",
    status: "Pending" as const,
    checkIn: getDateStr(5),
    checkOut: getDateStr(7),
  },
  {
    id: "BK-1051",
    guest: { name: "Anna Kowalski", avatar: "https://i.pravatar.cc/150?img=11" },
    room: "Family Suite",
    amount: "$2,100",
    payment: "Debit Card",
    status: "Confirmed" as const,
    checkIn: getDateStr(5),
    checkOut: getDateStr(10),
  },
  {
    id: "BK-1052",
    guest: { name: "Omar Hassan", avatar: "https://i.pravatar.cc/150?img=12" },
    room: "Executive Room",
    amount: "$720",
    payment: "Credit Card",
    status: "Checked In" as const,
    checkIn: getDateStr(-3),
    checkOut: getDateStr(0),
  },
];

const stats = [
  {
    title: "Total Bookings",
    value: allBookings.length.toString(),
    icon: CalendarDays,
    color: "text-blue-500",
  },
  {
    title: "Confirmed",
    value: allBookings.filter((b) => b.status === "Confirmed").length.toString(),
    icon: CalendarCheck,
    color: "text-emerald-500",
  },
  {
    title: "Checked In",
    value: allBookings.filter((b) => b.status === "Checked In").length.toString(),
    icon: BedDouble,
    color: "text-purple-500",
  },
  {
    title: "Pending",
    value: allBookings.filter((b) => b.status === "Pending").length.toString(),
    icon: CalendarX2,
    color: "text-amber-500",
  },
];

export function BookingsContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredBookings = allBookings.filter((booking) => {
    const matchesSearch =
      booking.guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.room.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusVariant = (status: string) => {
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            All Bookings
          </h1>
          <p className="text-muted-foreground text-sm">
            View and manage all hotel reservations.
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
          <div className="flex items-center justify-between">
            <CardTitle>Bookings</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="text-muted-foreground absolute left-2.5 top-2.5 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search bookings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-input bg-background ring-ring/50 placeholder:text-muted-foreground focus:ring-ring flex h-9 w-64 rounded-md border px-3 py-1 pl-8 text-sm shadow-sm transition-colors focus:ring-1 focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border-input bg-background ring-ring/50 focus:ring-ring flex h-9 rounded-md border px-3 py-1 text-sm shadow-sm transition-colors focus:ring-1 focus:outline-none"
              >
                <option value="all">All Status</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Checked In">Checked In</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="w-full overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booking ID</TableHead>
                  <TableHead>Guest</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Check-in</TableHead>
                  <TableHead>Check-out</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-mono text-sm">
                      {booking.id}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar>
                          <AvatarImage
                            src={booking.guest.avatar}
                            alt={booking.guest.name}
                          />
                          <AvatarFallback>
                            {booking.guest.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span>{booking.guest.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{booking.room}</TableCell>
                    <TableCell className="font-medium">
                      {booking.amount}
                    </TableCell>
                    <TableCell>{booking.payment}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(booking.status)}>
                        {booking.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(booking.checkIn)}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(booking.checkOut)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
