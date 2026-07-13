"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
  CreditCard,
  DollarSign,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  ArrowUpRight,
  Download,
  Eye,
  TrendingUp,
  Banknote,
  Wallet,
  Landmark,
} from "lucide-react";
import { cn } from "@/lib/utils";

type PaymentStatus = "completed" | "pending" | "failed" | "refunded";
type PaymentMethod = "Credit Card" | "Debit Card" | "PayPal" | "Bank Transfer" | "Cash";

interface Payment {
  id: string;
  bookingId: string;
  guest: {
    name: string;
    email: string;
    avatar: string;
  };
  room: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  date: string;
  description: string;
}

function getDateStr(daysOffset: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

function getTodayDateStr() {
  return new Date().toISOString().split("T")[0];
}

const initialPayments: Payment[] = [
  {
    id: "TXN-001",
    bookingId: "BK-1041",
    guest: { name: "John Doe", email: "john.doe@email.com", avatar: "https://i.pravatar.cc/150?img=1" },
    room: "Deluxe Suite",
    amount: 1250,
    method: "Credit Card",
    status: "completed",
    date: getDateStr(-2),
    description: "3-night stay - Deluxe Suite",
  },
  {
    id: "TXN-002",
    bookingId: "BK-1042",
    guest: { name: "Jane Smith", email: "jane.smith@email.com", avatar: "https://i.pravatar.cc/150?img=2" },
    room: "Standard Double",
    amount: 480,
    method: "PayPal",
    status: "completed",
    date: getDateStr(-1),
    description: "2-night stay - Standard Double",
  },
  {
    id: "TXN-003",
    bookingId: "BK-1043",
    guest: { name: "Mike Johnson", email: "mike.j@email.com", avatar: "https://i.pravatar.cc/150?img=3" },
    room: "Presidential Suite",
    amount: 3200,
    method: "Bank Transfer",
    status: "pending",
    date: getTodayDateStr(),
    description: "5-night stay - Presidential Suite",
  },
  {
    id: "TXN-004",
    bookingId: "BK-1044",
    guest: { name: "Sarah Wilson", email: "sarah.w@email.com", avatar: "https://i.pravatar.cc/150?img=4" },
    room: "Ocean View Room",
    amount: 890,
    method: "Credit Card",
    status: "completed",
    date: getDateStr(-3),
    description: "2-night stay - Ocean View Room",
  },
  {
    id: "TXN-005",
    bookingId: "BK-1045",
    guest: { name: "David Brown", email: "david.b@email.com", avatar: "https://i.pravatar.cc/150?img=5" },
    room: "Family Suite",
    amount: 1680,
    method: "Debit Card",
    status: "completed",
    date: getDateStr(-4),
    description: "4-night stay - Family Suite",
  },
  {
    id: "TXN-006",
    bookingId: "BK-1046",
    guest: { name: "Emily Davis", email: "emily.d@email.com", avatar: "https://i.pravatar.cc/150?img=6" },
    room: "Standard Single",
    amount: 720,
    method: "Credit Card",
    status: "failed",
    date: getDateStr(-2),
    description: "3-night stay - Standard Single",
  },
  {
    id: "TXN-007",
    bookingId: "BK-1047",
    guest: { name: "Carlos Garcia", email: "carlos.g@email.com", avatar: "https://i.pravatar.cc/150?img=7" },
    room: "Deluxe Twin",
    amount: 1350,
    method: "Credit Card",
    status: "completed",
    date: getDateStr(-5),
    description: "3-night stay - Deluxe Twin",
  },
  {
    id: "TXN-008",
    bookingId: "BK-1048",
    guest: { name: "Anna Lee", email: "anna.l@email.com", avatar: "https://i.pravatar.cc/150?img=8" },
    room: "Suite Garden View",
    amount: 960,
    method: "PayPal",
    status: "pending",
    date: getTodayDateStr(),
    description: "2-night stay - Suite Garden View",
  },
  {
    id: "TXN-009",
    bookingId: "BK-1049",
    guest: { name: "Robert Taylor", email: "robert.t@email.com", avatar: "https://i.pravatar.cc/150?img=9" },
    room: "Presidential Suite",
    amount: 5600,
    method: "Bank Transfer",
    status: "completed",
    date: getDateStr(-7),
    description: "7-night stay - Presidential Suite",
  },
  {
    id: "TXN-010",
    bookingId: "BK-1050",
    guest: { name: "Lisa Wang", email: "lisa.w@email.com", avatar: "https://i.pravatar.cc/150?img=10" },
    room: "Standard Double",
    amount: 480,
    method: "Credit Card",
    status: "refunded",
    date: getDateStr(-10),
    description: "2-night stay - Standard Double (cancelled)",
  },
  {
    id: "TXN-011",
    bookingId: "BK-1051",
    guest: { name: "James Anderson", email: "james.a@email.com", avatar: "https://i.pravatar.cc/150?img=11" },
    room: "Deluxe King",
    amount: 2100,
    method: "Debit Card",
    status: "completed",
    date: getDateStr(-6),
    description: "5-night stay - Deluxe King",
  },
  {
    id: "TXN-012",
    bookingId: "BK-1052",
    guest: { name: "Maria Rodriguez", email: "maria.r@email.com", avatar: "https://i.pravatar.cc/150?img=12" },
    room: "Ocean View Suite",
    amount: 1080,
    method: "Credit Card",
    status: "completed",
    date: getTodayDateStr(),
    description: "3-night stay - Ocean View Suite",
  },
  {
    id: "TXN-013",
    bookingId: "BK-1053",
    guest: { name: "Thomas Miller", email: "tom.m@email.com", avatar: "https://i.pravatar.cc/150?img=13" },
    room: "Standard Twin",
    amount: 390,
    method: "Cash",
    status: "completed",
    date: getDateStr(-1),
    description: "2-night stay - Standard Twin",
  },
  {
    id: "TXN-014",
    bookingId: "BK-1054",
    guest: { name: "Nina Patel", email: "nina.p@email.com", avatar: "https://i.pravatar.cc/150?img=14" },
    room: "Deluxe Suite",
    amount: 1800,
    method: "Credit Card",
    status: "pending",
    date: getTodayDateStr(),
    description: "4-night stay - Deluxe Suite",
  },
  {
    id: "TXN-015",
    bookingId: "BK-1055",
    guest: { name: "Kevin Chen", email: "kevin.c@email.com", avatar: "https://i.pravatar.cc/150?img=15" },
    room: "Presidential Suite",
    amount: 4200,
    method: "Bank Transfer",
    status: "failed",
    date: getDateStr(-3),
    description: "5-night stay - Presidential Suite",
  },
];

const statusConfig: Record<PaymentStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; color: string }> = {
  completed: { label: "Completed", variant: "default", color: "text-emerald-500" },
  pending: { label: "Pending", variant: "secondary", color: "text-amber-500" },
  failed: { label: "Failed", variant: "destructive", color: "text-red-500" },
  refunded: { label: "Refunded", variant: "outline", color: "text-blue-500" },
};

const methodIcons: Record<PaymentMethod, React.ReactNode> = {
  "Credit Card": <CreditCard className="h-4 w-4" />,
  "Debit Card": <Wallet className="h-4 w-4" />,
  "PayPal": <DollarSign className="h-4 w-4" />,
  "Bank Transfer": <Landmark className="h-4 w-4" />,
  "Cash": <Banknote className="h-4 w-4" />,
};

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(amount);
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function PaymentsContent() {
  const [payments] = useState<Payment[]>(initialPayments);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [methodFilter, setMethodFilter] = useState<string>("all");
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);

  const stats = useMemo(() => {
    const total = payments.length;
    const completed = payments.filter((p) => p.status === "completed");
    const pending = payments.filter((p) => p.status === "pending");
    const failed = payments.filter((p) => p.status === "failed");
    const refunded = payments.filter((p) => p.status === "refunded");

    const totalRevenue = completed.reduce((sum, p) => sum + p.amount, 0);
    const pendingAmount = pending.reduce((sum, p) => sum + p.amount, 0);
    const failedAmount = failed.reduce((sum, p) => sum + p.amount, 0);

    return [
      {
        title: "Total Revenue",
        value: formatCurrency(totalRevenue),
        icon: DollarSign,
        color: "text-emerald-500",
        description: `${completed.length} successful transactions`,
      },
      {
        title: "Pending",
        value: formatCurrency(pendingAmount),
        icon: Clock,
        color: "text-amber-500",
        description: `${pending.length} awaiting confirmation`,
      },
      {
        title: "Failed",
        value: formatCurrency(failedAmount),
        icon: XCircle,
        color: "text-red-500",
        description: `${failed.length} failed attempts`,
      },
      {
        title: "Refunded",
        value: String(refunded.length),
        icon: ArrowUpRight,
        color: "text-blue-500",
        description: `${formatCurrency(refunded.reduce((s, p) => s + p.amount, 0))} returned`,
      },
    ];
  }, [payments]);

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      if (statusFilter !== "all" && payment.status !== statusFilter) return false;
      if (methodFilter !== "all" && payment.method !== methodFilter) return false;
      if (
        searchQuery &&
        !payment.id.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !payment.guest.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !payment.guest.email.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !payment.room.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !payment.bookingId.toLowerCase().includes(searchQuery.toLowerCase())
      )
        return false;
      return true;
    });
  }, [payments, statusFilter, methodFilter, searchQuery]);

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Payments</h1>
          <p className="text-muted-foreground text-sm">
            Track transactions, refunds, and payment statuses.
          </p>
        </div>
        <Button size="sm" className="h-8 gap-1.5" variant="outline">
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="shadow-sm">
        <CardContent className="pt-6">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex-1 min-w-[200px]">
              <Label htmlFor="search" className="text-xs">
                Search
              </Label>
              <div className="relative mt-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Transaction ID, guest, email, room..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="min-w-[140px]">
              <Label className="text-xs">Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="min-w-[160px]">
              <Label className="text-xs">Payment Method</Label>
              <Select value={methodFilter} onValueChange={setMethodFilter}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Methods</SelectItem>
                  <SelectItem value="Credit Card">Credit Card</SelectItem>
                  <SelectItem value="Debit Card">Debit Card</SelectItem>
                  <SelectItem value="PayPal">PayPal</SelectItem>
                  <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                  <SelectItem value="Cash">Cash</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payments Table */}
      <Card className="shadow-sm">
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction</TableHead>
                <TableHead>Guest</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayments.map((payment) => (
                <TableRow
                  key={payment.id}
                  className="cursor-pointer hover:bg-accent/50"
                  onClick={() => setSelectedPayment(payment)}
                >
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">{payment.id}</span>
                      <span className="text-xs text-muted-foreground">
                        {payment.bookingId}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={payment.guest.avatar} />
                        <AvatarFallback className="text-xs">
                          {payment.guest.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">
                          {payment.guest.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {payment.guest.email}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{payment.room}</span>
                  </TableCell>
                  <TableCell>
                    <span className="font-semibold text-sm">
                      {formatCurrency(payment.amount)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {methodIcons[payment.method]}
                      <span className="text-sm">{payment.method}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusConfig[payment.status].variant}>
                      {statusConfig[payment.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {formatDate(payment.date)}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPayment(payment);
                      }}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {filteredPayments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8}>
                    <div className="text-center py-12 text-muted-foreground">
                      No payments match the current filters.
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          {filteredPayments.length > 0 && (
            <div className="flex items-center justify-between border-t px-4 py-3">
              <p className="text-sm text-muted-foreground">
                Showing {filteredPayments.length} of {payments.length} transactions
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Total:</span>
                <span className="font-semibold text-foreground">
                  {formatCurrency(
                    filteredPayments.reduce((sum, p) => sum + p.amount, 0)
                  )}
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Payment Detail Dialog */}
      <Dialog
        open={!!selectedPayment}
        onOpenChange={(open) => !open && setSelectedPayment(null)}
      >
        <DialogContent className="sm:max-w-lg">
          {selectedPayment && (
            <>
              <DialogHeader>
                <DialogTitle>Payment Details</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={selectedPayment.guest.avatar} />
                    <AvatarFallback>
                      {selectedPayment.guest.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{selectedPayment.guest.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {selectedPayment.guest.email}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg border p-3">
                    <div className="text-xs text-muted-foreground mb-1">
                      Transaction ID
                    </div>
                    <div className="text-sm font-medium">{selectedPayment.id}</div>
                  </div>
                  <div className="rounded-lg border p-3">
                    <div className="text-xs text-muted-foreground mb-1">
                      Booking ID
                    </div>
                    <div className="text-sm font-medium">
                      {selectedPayment.bookingId}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg border p-3">
                    <div className="text-xs text-muted-foreground mb-1">Amount</div>
                    <div className="text-lg font-bold">
                      {formatCurrency(selectedPayment.amount)}
                    </div>
                  </div>
                  <div className="rounded-lg border p-3">
                    <div className="text-xs text-muted-foreground mb-1">Status</div>
                    <Badge
                      variant={statusConfig[selectedPayment.status].variant}
                      className="mt-0.5"
                    >
                      {statusConfig[selectedPayment.status].label}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg border p-3">
                    <div className="text-xs text-muted-foreground mb-1">
                      Payment Method
                    </div>
                    <div className="flex items-center gap-2 text-sm font-medium">
                      {methodIcons[selectedPayment.method]}
                      {selectedPayment.method}
                    </div>
                  </div>
                  <div className="rounded-lg border p-3">
                    <div className="text-xs text-muted-foreground mb-1">Date</div>
                    <div className="text-sm font-medium">
                      {formatDate(selectedPayment.date)}
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border p-3">
                  <div className="text-xs text-muted-foreground mb-1">Room</div>
                  <div className="text-sm font-medium">{selectedPayment.room}</div>
                </div>

                <div className="rounded-lg border p-3">
                  <div className="text-xs text-muted-foreground mb-1">Description</div>
                  <div className="text-sm">{selectedPayment.description}</div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
