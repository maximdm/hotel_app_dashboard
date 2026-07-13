"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const bookings = [
  {
    id: "BK-1041",
    guest: { name: "John Doe", avatar: "https://i.pravatar.cc/150?img=1" },
    room: "Deluxe Suite",
    amount: "$1,250",
    payment: "Credit Card",
    status: "Confirmed",
    checkIn: "2026-07-12"
  },
  {
    id: "BK-1042",
    guest: { name: "Jane Smith", avatar: "https://i.pravatar.cc/150?img=2" },
    room: "Standard Double",
    amount: "$480",
    payment: "PayPal",
    status: "Checked In",
    checkIn: "2026-07-11"
  },
  {
    id: "BK-1043",
    guest: { name: "Mike Johnson", avatar: "https://i.pravatar.cc/150?img=3" },
    room: "Presidential Suite",
    amount: "$3,200",
    payment: "Bank Transfer",
    status: "Pending",
    checkIn: "2026-07-13"
  },
  {
    id: "BK-1044",
    guest: { name: "Sarah Wilson", avatar: "https://i.pravatar.cc/150?img=4" },
    room: "Ocean View Room",
    amount: "$890",
    payment: "Credit Card",
    status: "Confirmed",
    checkIn: "2026-07-12"
  },
  {
    id: "BK-1045",
    guest: { name: "David Brown", avatar: "https://i.pravatar.cc/150?img=5" },
    room: "Family Suite",
    amount: "$1,680",
    payment: "Debit Card",
    status: "Cancelled",
    checkIn: "2026-07-14"
  },
  {
    id: "BK-1046",
    guest: { name: "Emily Davis", avatar: "https://i.pravatar.cc/150?img=6" },
    room: "Executive Room",
    amount: "$720",
    payment: "Credit Card",
    status: "Checked In",
    checkIn: "2026-07-10"
  }
];

export type Booking = (typeof bookings)[number];

export default function TableComponent() {
  const getStatusVariant = (status: Booking["status"]) => {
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
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  return (
    <div className="w-full overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Booking ID</TableHead>
            <TableHead>Guest</TableHead>
            <TableHead>Room Type</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Check-in</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((booking) => (
            <TableRow key={booking.id}>
              <TableCell className="font-mono text-sm">{booking.id}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar>
                    <AvatarImage src={booking.guest.avatar} alt={booking.guest.name} />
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
              <TableCell className="font-medium">{booking.amount}</TableCell>
              <TableCell>{booking.payment}</TableCell>
              <TableCell>
                <Badge variant={getStatusVariant(booking.status)}>{booking.status}</Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">{formatDate(booking.checkIn)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
