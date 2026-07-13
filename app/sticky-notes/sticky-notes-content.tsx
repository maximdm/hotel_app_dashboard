"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  StickyNote,
  Plus,
  Pencil,
  Trash2,
  Search,
  Pin,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NoteColor = "yellow" | "pink" | "blue" | "green" | "purple" | "orange";

interface StickyNoteItem {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

function getTodayDateStr() {
  return new Date().toISOString().split("T")[0];
}

function getDateStr(daysOffset: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

const colorConfig: Record<NoteColor, { bg: string; border: string; label: string }> = {
  yellow: { bg: "bg-yellow-50", border: "border-yellow-300", label: "Yellow" },
  pink: { bg: "bg-pink-50", border: "border-pink-300", label: "Pink" },
  blue: { bg: "bg-blue-50", border: "border-blue-300", label: "Blue" },
  green: { bg: "bg-green-50", border: "border-green-300", label: "Green" },
  purple: { bg: "bg-purple-50", border: "border-purple-300", label: "Purple" },
  orange: { bg: "bg-orange-50", border: "border-orange-300", label: "Orange" },
};

const initialNotes: StickyNoteItem[] = [
  { id: "1", title: "Front Desk Shift", content: "Evening shift needs extra staff on Friday. Check schedule and call temp agency if needed.", color: "yellow", pinned: true, createdAt: getDateStr(-5), updatedAt: getDateStr(-1) },
  { id: "2", title: "VIP Arrival - Suite 501", content: "Mr. & Mrs. Chen arriving Saturday. Prepare champagne, fresh flowers (orchids), and handwritten welcome card.", color: "pink", pinned: true, createdAt: getDateStr(-2), updatedAt: getTodayDateStr() },
  { id: "3", title: "Maintenance Notes", content: "Pool pump making unusual noise. Called technician - scheduled for Tuesday 10am. Keep pool closed until fixed.", color: "orange", pinned: false, createdAt: getDateStr(-3), updatedAt: getDateStr(-2) },
  { id: "4", title: "Lobby Playlist", content: "Current lobby music getting complaints. Switch to jazz/classical. Update Spotify playlist before weekend.", color: "blue", pinned: false, createdAt: getDateStr(-4), updatedAt: getDateStr(-3) },
  { id: "5", title: "Housekeeping Supply Order", content: "Running low on:\n- Shampoo bottles (20 remaining)\n- Towels (15 sets)\n- Toilet paper (30 rolls)\nOrder by Wednesday.", color: "green", pinned: false, createdAt: getDateStr(-1), updatedAt: getTodayDateStr() },
  { id: "6", title: "Guest Complaint Follow-up", content: "Room 302 guest reported noise from construction. Offered complimentary breakfast. Follow up Thursday to ensure satisfaction.", color: "purple", pinned: true, createdAt: getDateStr(-1), updatedAt: getTodayDateStr() },
  { id: "7", title: "Staff Meeting Agenda", content: "Topics for Monday meeting:\n1. Review guest satisfaction scores\n2. New check-in procedures\n3. Holiday season preparation\n4. Team building event ideas", color: "yellow", pinned: false, createdAt: getTodayDateStr(), updatedAt: getTodayDateStr() },
  { id: "8", title: "Restaurant Menu Update", content: "Chef wants to add 3 new dishes for summer. Meeting scheduled for next week to finalize pricing and ingredients.", color: "blue", pinned: false, createdAt: getDateStr(-2), updatedAt: getDateStr(-1) },
  { id: "9", title: "Parking Lot Resurfacing", content: "Contractor quote received: $12,500. Need approval from GM before proceeding. Work can start after Oct 15.", color: "orange", pinned: false, createdAt: getDateStr(-6), updatedAt: getDateStr(-4) },
  { id: "10", title: "Welcome Package Ideas", content: "Brainstorm new welcome package items:\n- Local artisan chocolates\n- City map with curated walks\n- Discount cards for partner restaurants\n- Reusable water bottles", color: "green", pinned: false, createdAt: getDateStr(-3), updatedAt: getDateStr(-2) },
];

const defaultFormState = {
  title: "",
  content: "",
  color: "yellow" as NoteColor,
};

export function StickyNotesContent() {
  const [notes, setNotes] = useState<StickyNoteItem[]>(initialNotes);
  const [searchQuery, setSearchQuery] = useState("");
  const [colorFilter, setColorFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const [formOpen, setFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<StickyNoteItem | null>(null);
  const [formData, setFormData] = useState(defaultFormState);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingNote, setDeletingNote] = useState<StickyNoteItem | null>(null);

  const stats = useMemo(() => {
    const total = notes.length;
    const pinned = notes.filter((n) => n.pinned).length;
    const unpinned = total - pinned;
    return [
      { title: "Total Notes", value: String(total), icon: StickyNote, color: "text-blue-500" },
      { title: "Pinned", value: String(pinned), icon: Pin, color: "text-amber-500" },
      { title: "Unpinned", value: String(unpinned), icon: StickyNote, color: "text-muted-foreground" },
    ];
  }, [notes]);

  const filteredNotes = useMemo(() => {
    return notes
      .filter((note) => {
        if (colorFilter !== "all" && note.color !== colorFilter) return false;
        if (
          searchQuery &&
          !note.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !note.content.toLowerCase().includes(searchQuery.toLowerCase())
        )
          return false;
        return true;
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });
  }, [notes, colorFilter, searchQuery]);

  const togglePin = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
    );
  };

  const openAddForm = () => {
    setEditingNote(null);
    setFormData(defaultFormState);
    setFormOpen(true);
  };

  const openEditForm = (note: StickyNoteItem) => {
    setEditingNote(note);
    setFormData({
      title: note.title,
      content: note.content,
      color: note.color,
    });
    setFormOpen(true);
  };

  const openDeleteConfirm = (note: StickyNoteItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeletingNote(note);
    setDeleteOpen(true);
  };

  const handleFormSubmit = () => {
    if (!formData.title.trim()) return;

    if (editingNote) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === editingNote.id
            ? {
                ...n,
                title: formData.title.trim(),
                content: formData.content.trim(),
                color: formData.color,
                updatedAt: getTodayDateStr(),
              }
            : n
        )
      );
    } else {
      const newNote: StickyNoteItem = {
        id: String(Date.now()),
        title: formData.title.trim(),
        content: formData.content.trim(),
        color: formData.color,
        pinned: false,
        createdAt: getTodayDateStr(),
        updatedAt: getTodayDateStr(),
      };
      setNotes((prev) => [newNote, ...prev]);
    }

    setFormOpen(false);
    setEditingNote(null);
    setFormData(defaultFormState);
  };

  const handleDelete = () => {
    if (!deletingNote) return;
    setNotes((prev) => prev.filter((n) => n.id !== deletingNote.id));
    setDeleteOpen(false);
    setDeletingNote(null);
  };

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Sticky Notes</h1>
          <p className="text-muted-foreground text-sm">
            Quick notes and reminders for daily operations.
          </p>
        </div>
        <Button size="sm" className="h-8 gap-1.5" onClick={openAddForm}>
          <Plus className="h-4 w-4" />
          New Note
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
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
                  placeholder="Search notes..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="min-w-[140px]">
              <Label className="text-xs">Color</Label>
              <Select value={colorFilter} onValueChange={setColorFilter}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Colors</SelectItem>
                  <SelectItem value="yellow">Yellow</SelectItem>
                  <SelectItem value="pink">Pink</SelectItem>
                  <SelectItem value="blue">Blue</SelectItem>
                  <SelectItem value="green">Green</SelectItem>
                  <SelectItem value="purple">Purple</SelectItem>
                  <SelectItem value="orange">Orange</SelectItem>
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
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
                  <rect x="0" y="0" width="7" height="7" rx="1" />
                  <rect x="9" y="0" width="7" height="7" rx="1" />
                  <rect x="0" y="9" width="7" height="7" rx="1" />
                  <rect x="9" y="9" width="7" height="7" rx="1" />
                </svg>
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="icon"
                className="h-9 w-9 rounded-l-none"
                onClick={() => setViewMode("list")}
              >
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
                  <rect x="0" y="1" width="16" height="3" rx="1" />
                  <rect x="0" y="6.5" width="16" height="3" rx="1" />
                  <rect x="0" y="12" width="16" height="3" rx="1" />
                </svg>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grid View */}
      {viewMode === "grid" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className={cn(
                "group relative rounded-lg border-2 p-4 cursor-pointer transition-all hover:shadow-md min-h-[180px] flex flex-col",
                colorConfig[note.color].bg,
                colorConfig[note.color].border
              )}
              onClick={() => openEditForm(note)}
            >
              {/* Pin & Actions */}
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  size="icon"
                  variant="ghost"
                  className={cn(
                    "h-7 w-7",
                    note.pinned && "text-amber-500"
                  )}
                  onClick={(e) => togglePin(note.id, e)}
                >
                  <Pin className="h-3.5 w-3.5" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 text-destructive hover:text-destructive"
                  onClick={(e) => openDeleteConfirm(note, e)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              {note.pinned && (
                <div className="absolute top-2 left-2">
                  <Pin className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                </div>
              )}

              {/* Content */}
              <div className="flex-1 mt-1">
                <h3 className="font-semibold text-sm mb-1 line-clamp-2">{note.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-4 whitespace-pre-wrap">
                  {note.content}
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-black/10">
                <span className="text-[10px] text-muted-foreground">
                  {note.updatedAt !== note.createdAt ? `Edited ${note.updatedAt}` : note.createdAt}
                </span>
                <div className="flex items-center gap-1">
                  <div className={cn("h-2.5 w-2.5 rounded-full", {
                    "bg-yellow-400": note.color === "yellow",
                    "bg-pink-400": note.color === "pink",
                    "bg-blue-400": note.color === "blue",
                    "bg-green-400": note.color === "green",
                    "bg-purple-400": note.color === "purple",
                    "bg-orange-400": note.color === "orange",
                  })} />
                </div>
              </div>
            </div>
          ))}
          {filteredNotes.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              No notes found. Create a new note to get started.
            </div>
          )}
        </div>
      )}

      {/* List View */}
      {viewMode === "list" && (
        <Card className="shadow-sm">
          <CardContent className="pt-6">
            <div className="space-y-2">
              {filteredNotes.map((note) => (
                <div
                  key={note.id}
                  className={cn(
                    "group flex items-start gap-4 rounded-lg border-2 p-4 cursor-pointer hover:shadow-sm transition-all",
                    colorConfig[note.color].bg,
                    colorConfig[note.color].border
                  )}
                  onClick={() => openEditForm(note)}
                >
                  <div className="pt-0.5">
                    <div className={cn("h-3 w-3 rounded-full", {
                      "bg-yellow-400": note.color === "yellow",
                      "bg-pink-400": note.color === "pink",
                      "bg-blue-400": note.color === "blue",
                      "bg-green-400": note.color === "green",
                      "bg-purple-400": note.color === "purple",
                      "bg-orange-400": note.color === "orange",
                    })} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {note.pinned && (
                        <Pin className="h-3 w-3 text-amber-500 fill-amber-500" />
                      )}
                      <span className="font-medium text-sm">{note.title}</span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 whitespace-pre-wrap">
                      {note.content}
                    </p>
                    <div className="text-[10px] text-muted-foreground mt-1">
                      {note.updatedAt !== note.createdAt ? `Edited ${note.updatedAt}` : note.createdAt}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="icon"
                      variant="ghost"
                      className={cn(
                        "h-8 w-8",
                        note.pinned && "text-amber-500"
                      )}
                      onClick={(e) => togglePin(note.id, e)}
                    >
                      <Pin className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={(e) => openDeleteConfirm(note, e)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {filteredNotes.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  No notes found. Create a new note to get started.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add / Edit Note Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editingNote ? "Edit Note" : "New Note"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="note-title">Title</Label>
              <Input
                id="note-title"
                value={formData.title}
                onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. Front Desk Shift"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="note-content">Content</Label>
              <Textarea
                id="note-content"
                value={formData.content}
                onChange={(e) => setFormData((p) => ({ ...p, content: e.target.value }))}
                placeholder="Write your note here..."
                rows={4}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Color</Label>
              <div className="flex gap-2 mt-1">
                {(Object.keys(colorConfig) as NoteColor[]).map((color) => (
                  <button
                    key={color}
                    className={cn(
                      "h-8 w-8 rounded-full border-2 transition-all",
                      colorConfig[color].bg,
                      colorConfig[color].border,
                      formData.color === color
                        ? "ring-2 ring-primary ring-offset-2 scale-110"
                        : "hover:scale-105"
                    )}
                    onClick={() => setFormData((p) => ({ ...p, color }))}
                    title={colorConfig[color].label}
                  />
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleFormSubmit}>
              {editingNote ? "Save Changes" : "Add Note"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Note</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &quot;{deletingNote?.title}&quot;? This action cannot be undone.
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
