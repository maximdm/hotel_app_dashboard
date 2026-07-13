"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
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
import { Checkbox } from "@/components/ui/checkbox";
import {
  ArrowUpRight,
  BedDouble,
  CheckCircle2,
  Wrench,
  Search,
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight,
  Users,
  Wifi,
  Coffee,
  Bath,
  Star,
  Eye,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";

type RoomStatus = "Available" | "Occupied" | "Maintenance" | "Reserved";
type RoomType = "Standard" | "Deluxe" | "Suite" | "Presidential";

interface Room {
  id: string;
  number: string;
  floor: number;
  type: RoomType;
  status: RoomStatus;
  price: number;
  capacity: number;
  amenities: string[];
  image: string;
  guest?: string;
  checkIn?: string;
  checkOut?: string;
}

const allAmenities = ["WiFi", "Coffee", "Bath", "Star"];

const roomImages: Record<RoomType, string[]> = {
  Standard: [
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop",
  ],
  Deluxe: [
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop",
  ],
  Suite: [
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&h=400&fit=crop",
  ],
  Presidential: [
    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop",
  ],
};

function getTodayDateStr() {
  return new Date().toISOString().split("T")[0];
}

function getDateStr(daysOffset: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

const initialRooms: Room[] = [
  { id: "101", number: "101", floor: 1, type: "Standard", status: "Available", price: 120, capacity: 2, amenities: ["WiFi", "Coffee"], image: roomImages.Standard[0] },
  { id: "102", number: "102", floor: 1, type: "Standard", status: "Occupied", price: 120, capacity: 2, amenities: ["WiFi", "Coffee"], image: roomImages.Standard[1], guest: "John Doe", checkIn: getTodayDateStr(), checkOut: getDateStr(3) },
  { id: "103", number: "103", floor: 1, type: "Deluxe", status: "Available", price: 200, capacity: 2, amenities: ["WiFi", "Coffee", "Bath"], image: roomImages.Deluxe[0] },
  { id: "104", number: "104", floor: 1, type: "Deluxe", status: "Maintenance", price: 200, capacity: 2, amenities: ["WiFi", "Coffee", "Bath"], image: roomImages.Deluxe[1] },
  { id: "201", number: "201", floor: 2, type: "Standard", status: "Occupied", price: 130, capacity: 2, amenities: ["WiFi", "Coffee"], image: roomImages.Standard[2], guest: "Jane Smith", checkIn: getDateStr(1), checkOut: getDateStr(4) },
  { id: "202", number: "202", floor: 2, type: "Deluxe", status: "Available", price: 210, capacity: 3, amenities: ["WiFi", "Coffee", "Bath"], image: roomImages.Deluxe[2] },
  { id: "203", number: "203", floor: 2, type: "Suite", status: "Occupied", price: 350, capacity: 4, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: roomImages.Suite[0], guest: "Mike Johnson", checkIn: getTodayDateStr(), checkOut: getDateStr(5) },
  { id: "204", number: "204", floor: 2, type: "Suite", status: "Reserved", price: 350, capacity: 4, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: roomImages.Suite[1] },
  { id: "301", number: "301", floor: 3, type: "Deluxe", status: "Available", price: 220, capacity: 2, amenities: ["WiFi", "Coffee", "Bath"], image: roomImages.Deluxe[0] },
  { id: "302", number: "302", floor: 3, type: "Suite", status: "Occupied", price: 360, capacity: 4, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: roomImages.Suite[2], guest: "Sarah Wilson", checkIn: getDateStr(2), checkOut: getDateStr(6) },
  { id: "303", number: "303", floor: 3, type: "Standard", status: "Maintenance", price: 130, capacity: 2, amenities: ["WiFi", "Coffee"], image: roomImages.Standard[0] },
  { id: "304", number: "304", floor: 3, type: "Presidential", status: "Available", price: 800, capacity: 6, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: roomImages.Presidential[0] },
  { id: "401", number: "401", floor: 4, type: "Standard", status: "Available", price: 140, capacity: 2, amenities: ["WiFi", "Coffee"], image: roomImages.Standard[1] },
  { id: "402", number: "402", floor: 4, type: "Deluxe", status: "Occupied", price: 230, capacity: 3, amenities: ["WiFi", "Coffee", "Bath"], image: roomImages.Deluxe[1], guest: "David Brown", checkIn: getTodayDateStr(), checkOut: getDateStr(2) },
  { id: "403", number: "403", floor: 4, type: "Suite", status: "Available", price: 380, capacity: 4, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: roomImages.Suite[0] },
  { id: "404", number: "404", floor: 4, type: "Presidential", status: "Occupied", price: 850, capacity: 6, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: roomImages.Presidential[1], guest: "Emily Davis", checkIn: getDateStr(1), checkOut: getDateStr(7) },
  { id: "501", number: "501", floor: 5, type: "Standard", status: "Reserved", price: 150, capacity: 2, amenities: ["WiFi", "Coffee"], image: roomImages.Standard[2] },
  { id: "502", number: "502", floor: 5, type: "Deluxe", status: "Available", price: 240, capacity: 3, amenities: ["WiFi", "Coffee", "Bath"], image: roomImages.Deluxe[0] },
  { id: "503", number: "503", floor: 5, type: "Suite", status: "Maintenance", price: 400, capacity: 4, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: roomImages.Suite[1] },
  { id: "504", number: "504", floor: 5, type: "Presidential", status: "Available", price: 900, capacity: 6, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: roomImages.Presidential[2] },
];

const defaultFormState = {
  number: "",
  floor: "1",
  type: "Standard" as RoomType,
  status: "Available" as RoomStatus,
  price: "",
  capacity: "2",
  amenities: [] as string[],
};

const statusColors: Record<RoomStatus, string> = {
  Available: "bg-emerald-500/10 border-emerald-500/30",
  Occupied: "bg-amber-500/10 border-amber-500/30",
  Maintenance: "bg-red-500/10 border-red-500/30",
  Reserved: "bg-blue-500/10 border-blue-500/30",
};

const statusBadge: Record<RoomStatus, "default" | "secondary" | "destructive" | "outline"> = {
  Available: "default",
  Occupied: "secondary",
  Maintenance: "destructive",
  Reserved: "outline",
};

const typeBadge: Record<RoomType, "default" | "secondary" | "destructive" | "outline"> = {
  Standard: "outline",
  Deluxe: "secondary",
  Suite: "default",
  Presidential: "secondary",
};

const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="h-3 w-3" />,
  Coffee: <Coffee className="h-3 w-3" />,
  Bath: <Bath className="h-3 w-3" />,
  Star: <Star className="h-3 w-3" />,
};

export function RoomsContent() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [floorFilter, setFloorFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const [formOpen, setFormOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [formData, setFormData] = useState(defaultFormState);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingRoom, setDeletingRoom] = useState<Room | null>(null);

  const availableFloors = useMemo(() => {
    const floors = new Set(rooms.map((r) => r.floor));
    return Array.from(floors).sort((a, b) => a - b);
  }, [rooms]);

  const stats = useMemo(() => {
    const total = rooms.length;
    const available = rooms.filter((r) => r.status === "Available").length;
    const occupied = rooms.filter((r) => r.status === "Occupied").length;
    const maintenance = rooms.filter((r) => r.status === "Maintenance").length;
    return [
      { title: "Total Rooms", value: String(total), icon: BedDouble, color: "text-blue-500" },
      { title: "Available", value: String(available), icon: CheckCircle2, color: "text-emerald-500" },
      { title: "Occupied", value: String(occupied), icon: Users, color: "text-amber-500" },
      { title: "Maintenance", value: String(maintenance), icon: Wrench, color: "text-red-500" },
    ];
  }, [rooms]);

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      if (floorFilter !== "all" && room.floor !== parseInt(floorFilter)) return false;
      if (typeFilter !== "all" && room.type !== typeFilter) return false;
      if (statusFilter !== "all" && room.status !== statusFilter) return false;
      if (searchQuery && !room.number.includes(searchQuery) && !room.guest?.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [rooms, floorFilter, typeFilter, statusFilter, searchQuery]);

  const groupedByFloor = useMemo(() => {
    const groups: Record<number, Room[]> = {};
    filteredRooms.forEach((room) => {
      if (!groups[room.floor]) groups[room.floor] = [];
      groups[room.floor].push(room);
    });
    return Object.entries(groups)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([floor, rooms]) => ({ floor: Number(floor), rooms }));
  }, [filteredRooms]);

  const openGallery = (room: Room) => {
    setSelectedRoom(room);
    setGalleryIndex(0);
  };

  const nextImage = () => {
    if (!selectedRoom) return;
    const images = roomImages[selectedRoom.type];
    setGalleryIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    if (!selectedRoom) return;
    const images = roomImages[selectedRoom.type];
    setGalleryIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const openAddForm = () => {
    setEditingRoom(null);
    setFormData(defaultFormState);
    setFormOpen(true);
  };

  const openEditForm = (room: Room, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingRoom(room);
    setFormData({
      number: room.number,
      floor: String(room.floor),
      type: room.type,
      status: room.status,
      price: String(room.price),
      capacity: String(room.capacity),
      amenities: [...room.amenities],
    });
    setFormOpen(true);
  };

  const openDeleteConfirm = (room: Room, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeletingRoom(room);
    setDeleteOpen(true);
  };

  const handleFormSubmit = () => {
    const roomNumber = formData.number.trim();
    if (!roomNumber || !formData.price) return;

    const price = parseInt(formData.price, 10);
    if (isNaN(price) || price <= 0) return;

    const capacity = parseInt(formData.capacity, 10) || 2;
    const floor = parseInt(formData.floor, 10) || 1;
    const type = formData.type;

    if (editingRoom) {
      setRooms((prev) =>
        prev.map((r) =>
          r.id === editingRoom.id
            ? {
                ...r,
                number: roomNumber,
                floor,
                type,
                status: formData.status,
                price,
                capacity,
                amenities: formData.amenities,
                image: roomImages[type][0],
              }
            : r
        )
      );
    } else {
      const newRoom: Room = {
        id: roomNumber,
        number: roomNumber,
        floor,
        type,
        status: formData.status,
        price,
        capacity,
        amenities: formData.amenities,
        image: roomImages[type][0],
      };
      setRooms((prev) => [...prev, newRoom]);
    }

    setFormOpen(false);
    setEditingRoom(null);
    setFormData(defaultFormState);
  };

  const handleDelete = () => {
    if (!deletingRoom) return;
    setRooms((prev) => prev.filter((r) => r.id !== deletingRoom.id));
    setDeleteOpen(false);
    setDeletingRoom(null);
  };

  const toggleAmenity = (amenity: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Rooms</h1>
          <p className="text-muted-foreground text-sm">
            Manage room inventory, availability, and gallery.
          </p>
        </div>
        <Button size="sm" className="h-8 gap-1.5" onClick={openAddForm}>
          <Plus className="h-4 w-4" />
          Add Room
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
                  placeholder="Room number or guest..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="min-w-[140px]">
              <Label className="text-xs">Floor</Label>
              <Select value={floorFilter} onValueChange={setFloorFilter}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Floors</SelectItem>
                  {availableFloors.map((f) => (
                    <SelectItem key={f} value={String(f)}>
                      Floor {f}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="min-w-[140px]">
              <Label className="text-xs">Type</Label>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Standard">Standard</SelectItem>
                  <SelectItem value="Deluxe">Deluxe</SelectItem>
                  <SelectItem value="Suite">Suite</SelectItem>
                  <SelectItem value="Presidential">Presidential</SelectItem>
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
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Occupied">Occupied</SelectItem>
                  <SelectItem value="Maintenance">Maintenance</SelectItem>
                  <SelectItem value="Reserved">Reserved</SelectItem>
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

      {/* Room Gallery - Grid View */}
      {viewMode === "grid" && (
        <div className="space-y-6">
          {groupedByFloor.map(({ floor, rooms }) => (
            <div key={floor}>
              <h3 className="text-sm font-semibold text-muted-foreground mb-3">
                Floor {floor}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {rooms.map((room) => (
                  <Card
                    key={room.id}
                    className={cn(
                      "group/card shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow",
                      statusColors[room.status]
                    )}
                    onClick={() => openGallery(room)}
                  >
                    <div className="relative h-40 overflow-hidden">
                      <Image
                        src={room.image}
                        alt={`Room ${room.number}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      />
                      <div className="absolute top-2 left-2 flex gap-1.5">
                        <Badge variant={statusBadge[room.status]} className="text-[10px]">
                          {room.status}
                        </Badge>
                        <Badge variant={typeBadge[room.type]} className="text-[10px]">
                          {room.type}
                        </Badge>
                      </div>
                      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover/card:opacity-100 transition-opacity">
                        <Button
                          size="icon"
                          variant="secondary"
                          className="h-7 w-7"
                          onClick={(e) => openEditForm(room, e)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="destructive"
                          className="h-7 w-7"
                          onClick={(e) => openDeleteConfirm(room, e)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm">Room {room.number}</span>
                        <span className="text-sm font-bold text-primary">${room.price}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {room.capacity}
                        </span>
                        <span>·</span>
                        <span>{room.type}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {room.amenities.map((a) => (
                          <span key={a} className="text-muted-foreground" title={a}>
                            {amenityIcons[a]}
                          </span>
                        ))}
                      </div>
                      {room.guest && (
                        <div className="mt-2 pt-2 border-t text-xs">
                          <span className="text-muted-foreground">Guest: </span>
                          <span className="font-medium">{room.guest}</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
          {filteredRooms.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No rooms match the current filters.
            </div>
          )}
        </div>
      )}

      {/* Room List View */}
      {viewMode === "list" && (
        <Card className="shadow-sm">
          <CardContent className="pt-6">
            <div className="space-y-2">
              {filteredRooms.map((room) => (
                <div
                  key={room.id}
                  className={cn(
                    "group/row flex items-center gap-4 rounded-lg border p-3 cursor-pointer hover:bg-accent/50 transition-colors",
                    statusColors[room.status]
                  )}
                  onClick={() => openGallery(room)}
                >
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-md">
                    <Image
                      src={room.image}
                      alt={`Room ${room.number}`}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-semibold text-sm">Room {room.number}</span>
                      <Badge variant={statusBadge[room.status]} className="text-[10px]">
                        {room.status}
                      </Badge>
                      <Badge variant={typeBadge[room.type]} className="text-[10px]">
                        {room.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>Floor {room.floor}</span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {room.capacity}
                      </span>
                      {room.guest && (
                        <span>
                          Guest: <span className="font-medium text-foreground">{room.guest}</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="text-right mr-2">
                      <div className="text-sm font-bold text-primary">${room.price}</div>
                      <div className="text-[10px] text-muted-foreground">per night</div>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover/row:opacity-100 transition-opacity">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={(e) => openEditForm(room, e)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={(e) => openDeleteConfirm(room, e)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              {filteredRooms.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  No rooms match the current filters.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Room Detail / Gallery Dialog */}
      <Dialog open={!!selectedRoom} onOpenChange={(open) => !open && setSelectedRoom(null)}>
        <DialogContent className="sm:max-w-2xl">
          {selectedRoom && (
            <>
              <DialogHeader>
                <DialogTitle>
                  Room {selectedRoom.number} — {selectedRoom.type}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="relative h-64 rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={roomImages[selectedRoom.type][galleryIndex]}
                    alt={`Room ${selectedRoom.number}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 672px"
                  />
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8"
                    onClick={prevImage}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                    onClick={nextImage}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {roomImages[selectedRoom.type].map((_, i) => (
                      <button
                        key={i}
                        className={cn(
                          "h-2 w-2 rounded-full transition-colors",
                          i === galleryIndex ? "bg-primary" : "bg-white/50"
                        )}
                        onClick={() => setGalleryIndex(i)}
                      />
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant={statusBadge[selectedRoom.status]}>{selectedRoom.status}</Badge>
                      <Badge variant={typeBadge[selectedRoom.type]}>{selectedRoom.type}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Floor {selectedRoom.floor} · Capacity {selectedRoom.capacity} guests
                    </div>
                    <div className="text-lg font-bold text-primary">${selectedRoom.price}/night</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Amenities</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedRoom.amenities.map((a) => (
                        <Badge key={a} variant="outline" className="text-xs gap-1">
                          {amenityIcons[a]}
                          {a}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                {selectedRoom.guest && (
                  <div className="rounded-lg border p-3">
                    <div className="text-sm font-medium mb-1">Current Guest</div>
                    <div className="text-sm">{selectedRoom.guest}</div>
                    <div className="text-xs text-muted-foreground">
                      Check-in: {selectedRoom.checkIn} · Check-out: {selectedRoom.checkOut}
                    </div>
                  </div>
                )}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5"
                    onClick={(e) => {
                      setSelectedRoom(null);
                      openEditForm(selectedRoom, e as React.MouseEvent);
                    }}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit Room
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="gap-1.5"
                    onClick={(e) => {
                      setSelectedRoom(null);
                      openDeleteConfirm(selectedRoom, e as React.MouseEvent);
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete Room
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Add / Edit Room Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editingRoom ? "Edit Room" : "Add Room"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="room-number">Room Number</Label>
                <Input
                  id="room-number"
                  value={formData.number}
                  onChange={(e) => setFormData((p) => ({ ...p, number: e.target.value }))}
                  placeholder="e.g. 101"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="room-floor">Floor</Label>
                <Select
                  value={formData.floor}
                  onValueChange={(val) => setFormData((p) => ({ ...p, floor: val }))}
                >
                  <SelectTrigger id="room-floor">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((f) => (
                      <SelectItem key={f} value={String(f)}>
                        Floor {f}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="room-type">Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(val) => setFormData((p) => ({ ...p, type: val as RoomType }))}
                >
                  <SelectTrigger id="room-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Standard">Standard</SelectItem>
                    <SelectItem value="Deluxe">Deluxe</SelectItem>
                    <SelectItem value="Suite">Suite</SelectItem>
                    <SelectItem value="Presidential">Presidential</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="room-status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(val) => setFormData((p) => ({ ...p, status: val as RoomStatus }))}
                >
                  <SelectTrigger id="room-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Occupied">Occupied</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                    <SelectItem value="Reserved">Reserved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="room-price">Price ($/night)</Label>
                <Input
                  id="room-price"
                  type="number"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData((p) => ({ ...p, price: e.target.value }))}
                  placeholder="e.g. 200"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="room-capacity">Capacity</Label>
                <Select
                  value={formData.capacity}
                  onValueChange={(val) => setFormData((p) => ({ ...p, capacity: val }))}
                >
                  <SelectTrigger id="room-capacity">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6].map((c) => (
                      <SelectItem key={c} value={String(c)}>
                        {c} {c === 1 ? "guest" : "guests"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Amenities</Label>
              <div className="flex flex-wrap gap-3 mt-1">
                {allAmenities.map((amenity) => (
                  <label
                    key={amenity}
                    className={cn(
                      "flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm cursor-pointer transition-colors",
                      formData.amenities.includes(amenity)
                        ? "bg-primary text-primary-foreground border-primary"
                        : "hover:bg-muted"
                    )}
                  >
                    <Checkbox
                      checked={formData.amenities.includes(amenity)}
                      onCheckedChange={() => toggleAmenity(amenity)}
                    />
                    <span className="flex items-center gap-1.5">
                      {amenityIcons[amenity]}
                      {amenity}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleFormSubmit}>
              {editingRoom ? "Save Changes" : "Add Room"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Room</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete Room {deletingRoom?.number}? This action cannot be undone.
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
