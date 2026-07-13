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
  DialogFooter,
} from "@/components/ui/dialog";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import {
  Users,
  UserCheck,
  Globe,
  UserPlus,
  Search,
  Grid3X3,
  List,
  Plus,
  Pencil,
  Trash2,
  Mail,
  Phone,
  FileText,
  CalendarDays,
} from "lucide-react";
import { cn } from "@/lib/utils";

type BookingStatus = "Confirmed" | "Checked In" | "Pending" | "Cancelled";

interface BookingRef {
  id: string;
  room: string;
  checkIn: string;
  checkOut: string;
  status: BookingStatus;
  amount: number;
}

interface Guest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  nationality?: string;
  idDocument?: string;
  notes?: string;
  bookings: BookingRef[];
}

function getTodayDateStr() {
  return new Date().toISOString().split("T")[0];
}

function getDateStr(daysOffset: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

const initialGuests: Guest[] = [
  {
    id: "g1",
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+1 555-0101",
    avatar: "https://i.pravatar.cc/150?img=1",
    nationality: "American",
    idDocument: "US-PASS-123456",
    notes: "VIP guest, prefers high floors",
    bookings: [
      { id: "BK-1041", room: "Deluxe Suite", checkIn: getTodayDateStr(), checkOut: getDateStr(3), status: "Checked In", amount: 1250 },
      { id: "BK-1020", room: "Standard Double", checkIn: getDateStr(-30), checkOut: getDateStr(-27), status: "Cancelled", amount: 480 },
    ],
  },
  {
    id: "g2",
    name: "Jane Smith",
    email: "jane.smith@email.com",
    phone: "+44 20-7946-0958",
    avatar: "https://i.pravatar.cc/150?img=2",
    nationality: "British",
    idDocument: "UK-PASS-789012",
    notes: undefined,
    bookings: [
      { id: "BK-1042", room: "Standard Double", checkIn: getDateStr(-1), checkOut: getDateStr(1), status: "Checked In", amount: 480 },
    ],
  },
  {
    id: "g3",
    name: "Mike Johnson",
    email: "mike.j@email.com",
    phone: "+1 555-0103",
    avatar: "https://i.pravatar.cc/150?img=3",
    nationality: "American",
    idDocument: "US-PASS-345678",
    notes: "Allergic to feather pillows",
    bookings: [
      { id: "BK-1043", room: "Presidential Suite", checkIn: getDateStr(1), checkOut: getDateStr(6), status: "Pending", amount: 3200 },
    ],
  },
  {
    id: "g4",
    name: "Sarah Wilson",
    email: "sarah.w@email.com",
    phone: "+61 2-9876-5432",
    avatar: "https://i.pravatar.cc/150?img=4",
    nationality: "Australian",
    idDocument: "AU-PASS-901234",
    notes: undefined,
    bookings: [
      { id: "BK-1044", room: "Ocean View Room", checkIn: getTodayDateStr(), checkOut: getDateStr(2), status: "Confirmed", amount: 890 },
    ],
  },
  {
    id: "g5",
    name: "David Brown",
    email: "david.b@email.com",
    phone: "+49 30-1234-5678",
    avatar: "https://i.pravatar.cc/150?img=5",
    nationality: "German",
    idDocument: "DE-PASS-567890",
    notes: "Late check-out requested",
    bookings: [
      { id: "BK-1045", room: "Family Suite", checkIn: getDateStr(2), checkOut: getDateStr(6), status: "Cancelled", amount: 1680 },
    ],
  },
  {
    id: "g6",
    name: "Emily Davis",
    email: "emily.d@email.com",
    phone: "+1 555-0106",
    avatar: "https://i.pravatar.cc/150?img=6",
    nationality: "American",
    idDocument: "US-PASS-234567",
    notes: "Celebrating anniversary",
    bookings: [
      { id: "BK-1046", room: "Executive Room", checkIn: getDateStr(-2), checkOut: getTodayDateStr(), status: "Checked In", amount: 720 },
    ],
  },
  {
    id: "g7",
    name: "Carlos Rivera",
    email: "carlos.r@email.com",
    phone: "+52 55-1234-5678",
    avatar: "https://i.pravatar.cc/150?img=7",
    nationality: "Mexican",
    idDocument: "MX-PASS-345678",
    notes: undefined,
    bookings: [
      { id: "BK-1047", room: "Deluxe Suite", checkIn: getTodayDateStr(), checkOut: getDateStr(3), status: "Confirmed", amount: 1350 },
    ],
  },
  {
    id: "g8",
    name: "Priya Patel",
    email: "priya.p@email.com",
    phone: "+91 22-1234-5678",
    avatar: "https://i.pravatar.cc/150?img=8",
    nationality: "Indian",
    idDocument: "IN-PASS-678901",
    notes: "Vegetarian meal preference",
    bookings: [
      { id: "BK-1048", room: "Ocean View Room", checkIn: getTodayDateStr(), checkOut: getDateStr(2), status: "Confirmed", amount: 960 },
    ],
  },
  {
    id: "g9",
    name: "Lars Erikson",
    email: "lars.e@email.com",
    phone: "+46 8-123-456-789",
    avatar: "https://i.pravatar.cc/150?img=9",
    nationality: "Swedish",
    idDocument: "SE-PASS-890123",
    notes: undefined,
    bookings: [
      { id: "BK-1049", room: "Presidential Suite", checkIn: getDateStr(4), checkOut: getDateStr(11), status: "Pending", amount: 5600 },
    ],
  },
  {
    id: "g10",
    name: "Yuki Tanaka",
    email: "yuki.t@email.com",
    phone: "+81 3-1234-5678",
    avatar: "https://i.pravatar.cc/150?img=10",
    nationality: "Japanese",
    idDocument: "JP-PASS-012345",
    notes: "Non-smoker room required",
    bookings: [
      { id: "BK-1050", room: "Standard Double", checkIn: getDateStr(5), checkOut: getDateStr(7), status: "Pending", amount: 480 },
    ],
  },
  {
    id: "g11",
    name: "Anna Kowalski",
    email: "anna.k@email.com",
    phone: "+48 22-123-45-67",
    avatar: "https://i.pravatar.cc/150?img=11",
    nationality: "Polish",
    idDocument: "PL-PASS-234567",
    notes: undefined,
    bookings: [
      { id: "BK-1051", room: "Family Suite", checkIn: getDateStr(5), checkOut: getDateStr(10), status: "Confirmed", amount: 2100 },
    ],
  },
  {
    id: "g12",
    name: "Omar Hassan",
    email: "omar.h@email.com",
    phone: "+972 2-123-4567",
    avatar: "https://i.pravatar.cc/150?img=12",
    nationality: "Israeli",
    idDocument: "IL-PASS-456789",
    notes: "Early check-in requested",
    bookings: [
      { id: "BK-1052", room: "Executive Room", checkIn: getDateStr(-3), checkOut: getTodayDateStr(), status: "Checked In", amount: 720 },
    ],
  },
];

const defaultFormState = {
  name: "",
  email: "",
  phone: "",
  nationality: "",
  idDocument: "",
  notes: "",
};

export function GuestsContent() {
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [searchQuery, setSearchQuery] = useState("");
  const [nationalityFilter, setNationalityFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [formData, setFormData] = useState(defaultFormState);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingGuest, setDeletingGuest] = useState<Guest | null>(null);

  const nationalities = useMemo(() => {
    const set = new Set(guests.map((g) => g.nationality).filter(Boolean));
    return Array.from(set).sort();
  }, [guests]);

  const stats = useMemo(() => {
    const total = guests.length;
    const withBookings = guests.filter((g) => g.bookings.length > 0).length;
    const natCount = new Set(guests.map((g) => g.nationality).filter(Boolean)).size;
    const thisMonth = guests.filter((g) => {
      const first = g.bookings[0];
      if (!first) return false;
      const d = new Date(first.checkIn);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;
    return [
      { title: "Total Guests", value: String(total), icon: Users, color: "text-blue-500" },
      { title: "With Bookings", value: String(withBookings), icon: UserCheck, color: "text-emerald-500" },
      { title: "Nationalities", value: String(natCount), icon: Globe, color: "text-purple-500" },
      { title: "New This Month", value: String(thisMonth), icon: UserPlus, color: "text-amber-500" },
    ];
  }, [guests]);

  const filteredGuests = useMemo(() => {
    return guests.filter((guest) => {
      if (nationalityFilter !== "all" && guest.nationality !== nationalityFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          guest.name.toLowerCase().includes(q) ||
          guest.email.toLowerCase().includes(q) ||
          guest.phone?.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [guests, nationalityFilter, searchQuery]);

  const openAddForm = () => {
    setEditingGuest(null);
    setFormData(defaultFormState);
    setFormOpen(true);
  };

  const openEditForm = (guest: Guest, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingGuest(guest);
    setFormData({
      name: guest.name,
      email: guest.email,
      phone: guest.phone ?? "",
      nationality: guest.nationality ?? "",
      idDocument: guest.idDocument ?? "",
      notes: guest.notes ?? "",
    });
    setFormOpen(true);
  };

  const openDeleteConfirm = (guest: Guest, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeletingGuest(guest);
    setDeleteOpen(true);
  };

  const handleFormSubmit = () => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    if (!name || !email) return;

    if (editingGuest) {
      setGuests((prev) =>
        prev.map((g) =>
          g.id === editingGuest.id
            ? {
                ...g,
                name,
                email,
                phone: formData.phone || undefined,
                nationality: formData.nationality || undefined,
                idDocument: formData.idDocument || undefined,
                notes: formData.notes || undefined,
              }
            : g
        )
      );
    } else {
      const newGuest: Guest = {
        id: `g${Date.now()}`,
        name,
        email,
        phone: formData.phone || undefined,
        nationality: formData.nationality || undefined,
        idDocument: formData.idDocument || undefined,
        notes: formData.notes || undefined,
        bookings: [],
      };
      setGuests((prev) => [...prev, newGuest]);
    }

    setFormOpen(false);
    setEditingGuest(null);
    setFormData(defaultFormState);
  };

  const handleDelete = () => {
    if (!deletingGuest) return;
    setGuests((prev) => prev.filter((g) => g.id !== deletingGuest.id));
    setDeleteOpen(false);
    setDeletingGuest(null);
    if (selectedGuest?.id === deletingGuest.id) setSelectedGuest(null);
  };

  const getBookingStatusVariant = (status: BookingStatus) => {
    switch (status) {
      case "Confirmed":
        return "default" as const;
      case "Checked In":
        return "secondary" as const;
      case "Pending":
        return "outline" as const;
      case "Cancelled":
        return "destructive" as const;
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
          <h1 className="text-2xl font-semibold tracking-tight">Guests</h1>
          <p className="text-muted-foreground text-sm">
            Manage guest profiles, contact details, and booking history.
          </p>
        </div>
        <Button size="sm" className="h-8 gap-1.5" onClick={openAddForm}>
          <Plus className="h-4 w-4" />
          Add Guest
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
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters & View Toggle */}
      <Card className="shadow-sm">
        <CardContent className="pt-6">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex-1 min-w-[200px]">
              <Label htmlFor="search" className="text-xs">Search</Label>
              <div className="relative mt-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Name, email, or phone..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="min-w-[160px]">
              <Label className="text-xs">Nationality</Label>
              <Select value={nationalityFilter} onValueChange={setNationalityFilter}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Nationalities</SelectItem>
                  {nationalities.map((n) => (
                    <SelectItem key={n} value={n!}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex rounded-md border">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="icon"
                className="h-9 w-9 rounded-r-none"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="icon"
                className="h-9 w-9 rounded-l-none"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grid View */}
      {viewMode === "grid" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredGuests.map((guest) => (
            <Card
              key={guest.id}
              className="group/card shadow-sm cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setSelectedGuest(guest)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={guest.avatar} alt={guest.name} />
                    <AvatarFallback>
                      {guest.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex gap-1 opacity-0 group-hover/card:opacity-100 transition-opacity">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7"
                      onClick={(e) => openEditForm(guest, e)}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 text-destructive hover:text-destructive"
                      onClick={(e) => openDeleteConfirm(guest, e)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-sm">{guest.name}</h3>
                  <p className="text-xs text-muted-foreground truncate">{guest.email}</p>
                  {guest.nationality && (
                    <Badge variant="outline" className="text-[10px] mt-1">
                      <Globe className="h-2.5 w-2.5 mr-1" />
                      {guest.nationality}
                    </Badge>
                  )}
                </div>
                <div className="mt-3 pt-3 border-t flex items-center justify-between text-xs text-muted-foreground">
                  <span>{guest.bookings.length} booking{guest.bookings.length !== 1 ? "s" : ""}</span>
                  {guest.bookings.length > 0 && (
                    <Badge variant={getBookingStatusVariant(guest.bookings[0].status)} className="text-[10px]">
                      {guest.bookings[0].status}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
          {filteredGuests.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              No guests match the current filters.
            </div>
          )}
        </div>
      )}

      {/* List View */}
      {viewMode === "list" && (
        <Card className="shadow-sm">
          <CardContent className="pt-6">
            <div className="w-full overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Guest</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Nationality</TableHead>
                    <TableHead>Bookings</TableHead>
                    <TableHead>Last Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredGuests.map((guest) => (
                    <TableRow
                      key={guest.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedGuest(guest)}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={guest.avatar} alt={guest.name} />
                            <AvatarFallback className="text-xs">
                              {guest.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{guest.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{guest.email}</TableCell>
                      <TableCell className="text-muted-foreground">{guest.phone ?? "—"}</TableCell>
                      <TableCell>
                        {guest.nationality ? (
                          <Badge variant="outline" className="text-[10px]">
                            <Globe className="h-2.5 w-2.5 mr-1" />
                            {guest.nationality}
                          </Badge>
                        ) : (
                          "—"
                        )}
                      </TableCell>
                      <TableCell>{guest.bookings.length}</TableCell>
                      <TableCell>
                        {guest.bookings.length > 0 ? (
                          <Badge variant={getBookingStatusVariant(guest.bookings[0].status)} className="text-[10px]">
                            {guest.bookings[0].status}
                          </Badge>
                        ) : (
                          "—"
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8"
                            onClick={(e) => openEditForm(guest, e)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={(e) => openDeleteConfirm(guest, e)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            {filteredGuests.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                No guests match the current filters.
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Guest Detail Dialog */}
      <Dialog open={!!selectedGuest} onOpenChange={(open) => !open && setSelectedGuest(null)}>
        <DialogContent className="sm:max-w-2xl">
          {selectedGuest && (
            <>
              <DialogHeader>
                <DialogTitle>Guest Profile</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={selectedGuest.avatar} alt={selectedGuest.name} />
                    <AvatarFallback className="text-lg">
                      {selectedGuest.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <h2 className="text-lg font-semibold">{selectedGuest.name}</h2>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="h-3.5 w-3.5" />
                      {selectedGuest.email}
                    </div>
                    {selectedGuest.phone && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-3.5 w-3.5" />
                        {selectedGuest.phone}
                      </div>
                    )}
                    {selectedGuest.nationality && (
                      <Badge variant="outline" className="text-xs mt-1">
                        <Globe className="h-2.5 w-2.5 mr-1" />
                        {selectedGuest.nationality}
                      </Badge>
                    )}
                  </div>
                </div>

                {(selectedGuest.idDocument || selectedGuest.notes) && (
                  <div className="rounded-lg border p-3 space-y-2">
                    {selectedGuest.idDocument && (
                      <div className="flex items-center gap-2 text-sm">
                        <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-muted-foreground">ID Document:</span>
                        <span className="font-mono text-xs">{selectedGuest.idDocument}</span>
                      </div>
                    )}
                    {selectedGuest.notes && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">Notes: </span>
                        <span>{selectedGuest.notes}</span>
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    Booking History
                  </h3>
                  {selectedGuest.bookings.length > 0 ? (
                    <div className="rounded-lg border overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Booking ID</TableHead>
                            <TableHead>Room</TableHead>
                            <TableHead>Check-in</TableHead>
                            <TableHead>Check-out</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {selectedGuest.bookings.map((b) => (
                            <TableRow key={b.id}>
                              <TableCell className="font-mono text-xs">{b.id}</TableCell>
                              <TableCell>{b.room}</TableCell>
                              <TableCell className="text-muted-foreground">{formatDate(b.checkIn)}</TableCell>
                              <TableCell className="text-muted-foreground">{formatDate(b.checkOut)}</TableCell>
                              <TableCell className="font-medium">${b.amount.toLocaleString()}</TableCell>
                              <TableCell>
                                <Badge variant={getBookingStatusVariant(b.status)} className="text-[10px]">
                                  {b.status}
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No bookings yet.</p>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5"
                    onClick={(e) => {
                      setSelectedGuest(null);
                      openEditForm(selectedGuest, e as React.MouseEvent);
                    }}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit Guest
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="gap-1.5"
                    onClick={(e) => {
                      setSelectedGuest(null);
                      openDeleteConfirm(selectedGuest, e as React.MouseEvent);
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete Guest
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Add / Edit Guest Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editingGuest ? "Edit Guest" : "Add Guest"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="guest-name">Name *</Label>
              <Input
                id="guest-name"
                value={formData.name}
                onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                placeholder="Full name"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="guest-email">Email *</Label>
              <Input
                id="guest-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                placeholder="email@example.com"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="guest-phone">Phone</Label>
                <Input
                  id="guest-phone"
                  value={formData.phone}
                  onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="+1 555-0100"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="guest-nationality">Nationality</Label>
                <Input
                  id="guest-nationality"
                  value={formData.nationality}
                  onChange={(e) => setFormData((p) => ({ ...p, nationality: e.target.value }))}
                  placeholder="e.g. American"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="guest-id">ID Document</Label>
              <Input
                id="guest-id"
                value={formData.idDocument}
                onChange={(e) => setFormData((p) => ({ ...p, idDocument: e.target.value }))}
                placeholder="Passport or ID number"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="guest-notes">Notes</Label>
              <Textarea
                id="guest-notes"
                value={formData.notes}
                onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                placeholder="Special requests, preferences..."
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleFormSubmit}>
              {editingGuest ? "Save Changes" : "Add Guest"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Guest</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {deletingGuest?.name}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
