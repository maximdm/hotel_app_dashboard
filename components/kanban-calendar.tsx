"use client";

import * as React from "react";
import {
  format,
  addDays,
  addMonths,
  subMonths,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
  isSameDay,
  isSameMonth,
  eachDayOfInterval,
} from "date-fns";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface KanbanItem {
  id: string;
  title: string;
  subtitle?: string;
  time?: string;
  color?: "default" | "destructive" | "secondary" | "outline";
  recurrence?: "none" | "daily" | "weekly" | "monthly";
}

type ViewMode = "day" | "week" | "month";

interface KanbanCalendarProps {
  items: KanbanItem[];
  className?: string;
  onAdd?: (item: KanbanItem) => void;
  onRemove?: (id: string) => void;
  addLabel?: string;
  addFields?: { key: string; label: string; type?: "text" | "select"; options?: string[] }[];
}

const timeSlots = [
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
];

function ItemCard({
  item,
  onRemove,
}: {
  item: KanbanItem;
  onRemove?: (id: string) => void;
}) {
  return (
    <div className="group relative rounded-md border bg-card p-2 text-xs shadow-sm cursor-pointer hover:bg-accent/50 transition-colors">
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(item.id);
          }}
          className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <X className="h-2.5 w-2.5" />
        </button>
      )}
      <div className="font-medium leading-tight">{item.title}</div>
      {item.subtitle && (
        <div className="text-muted-foreground mt-0.5">{item.subtitle}</div>
      )}
      <div className="mt-1.5 flex items-center justify-between">
        {item.time && (
          <span className="text-muted-foreground">
            {format(new Date(item.time), "h:mm a")}
          </span>
        )}
        {item.color && (
          <Badge variant={item.color} className="text-[10px] px-1.5 py-0">
            {item.id}
          </Badge>
        )}
      </div>
    </div>
  );
}

export function KanbanCalendar({
  items,
  className,
  onAdd,
  onRemove,
  addLabel = "New Item",
  addFields,
}: KanbanCalendarProps) {
  const [view, setView] = React.useState<ViewMode>("week");
  const [currentDate, setCurrentDate] = React.useState(new Date());
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(null);
  const [formData, setFormData] = React.useState<Record<string, string>>({});

  const today = new Date();

  const getItemsForDay = (day: Date) => {
    return items.filter((item) => {
      if (!item.time) return false;
      return isSameDay(new Date(item.time), day);
    });
  };

  const navigatePrev = () => {
    if (view === "day") setCurrentDate((d) => addDays(d, -1));
    else if (view === "week") setCurrentDate((d) => addDays(d, -7));
    else setCurrentDate((d) => subMonths(d, 1));
  };

  const navigateNext = () => {
    if (view === "day") setCurrentDate((d) => addDays(d, 1));
    else if (view === "week") setCurrentDate((d) => addDays(d, 7));
    else setCurrentDate((d) => addMonths(d, 1));
  };

  const goToday = () => setCurrentDate(new Date());

  const headerLabel = () => {
    if (view === "day") return format(currentDate, "EEEE, MMMM d, yyyy");
    if (view === "week") {
      const ws = startOfWeek(currentDate, { weekStartsOn: 1 });
      return `${format(ws, "MMM d")} – ${format(addDays(ws, 6), "MMM d, yyyy")}`;
    }
    return format(currentDate, "MMMM yyyy");
  };

  const handleAddClick = (date: Date) => {
    setSelectedDate(date);
    setFormData({});
    setDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!selectedDate || !onAdd) return;

    const timeValue = formData.time || "12:00 PM";
    const [time, period] = timeValue.split(" ");
    let hour = parseInt(time, 10);
    if (period === "PM" && hour !== 12) hour += 12;
    if (period === "AM" && hour === 12) hour = 0;

    const repeat = formData.repeat || "none";

    const generateItem = (date: Date): KanbanItem => {
      const dateWithTime = new Date(date);
      dateWithTime.setHours(hour, 0, 0, 0);
      return {
        id: `NEW-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: formData.title || "New Item",
        subtitle: formData.subtitle || undefined,
        time: dateWithTime.toISOString(),
        color: (formData.color as KanbanItem["color"]) || "default",
        recurrence: repeat !== "none" ? (repeat as KanbanItem["recurrence"]) : undefined,
      };
    };

    if (repeat === "none") {
      onAdd(generateItem(selectedDate));
    } else {
      let dates: Date[] = [];
      if (view === "week") {
        const ws = startOfWeek(currentDate, { weekStartsOn: 1 });
        dates = Array.from({ length: 7 }, (_, i) => addDays(ws, i));
      } else if (view === "month") {
        const ms = startOfMonth(currentDate);
        const me = endOfMonth(currentDate);
        dates = eachDayOfInterval({ start: ms, end: me });
      } else {
        const count = repeat === "daily" ? 30 : repeat === "weekly" ? 8 : 12;
        dates = Array.from({ length: count }, (_, i) =>
          repeat === "monthly"
            ? addMonths(selectedDate, i)
            : addDays(selectedDate, i * (repeat === "weekly" ? 7 : 1))
        );
      }
      dates.forEach((date) => onAdd(generateItem(date)));
    }

    setDialogOpen(false);
    setFormData({});
  };

  const defaultFields = addFields || [
    { key: "title", label: "Title" },
    { key: "subtitle", label: "Subtitle" },
    { key: "time", label: "Time", type: "select", options: timeSlots },
    { key: "color", label: "Color", type: "select", options: ["default", "secondary", "outline", "destructive"] },
  ];

  return (
    <div className={cn("flex flex-col", className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold">{headerLabel()}</h3>
        <div className="flex items-center gap-2">
          {/* View Toggle */}
          <div className="flex rounded-md border text-xs">
            {(["day", "week", "month"] as const).map((v) => (
              <button
                key={v}
                onClick={() => {
                  setView(v);
                  setCurrentDate(new Date());
                }}
                data-active={view === v}
                className={cn(
                  "px-3 py-1.5 capitalize transition-colors",
                  "data-[active=true]:bg-primary data-[active=true]:text-primary-foreground",
                  "data-[active=false]:hover:bg-muted",
                  v !== "day" && "border-l"
                )}
              >
                {v}
              </button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            className="h-7 px-3 text-xs"
            onClick={goToday}
          >
            Today
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7"
            onClick={navigatePrev}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7"
            onClick={navigateNext}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Views */}
      {view === "day" && (
        <DayView
          date={currentDate}
          items={getItemsForDay(currentDate)}
          isToday={isSameDay(currentDate, today)}
          onRemove={onRemove}
          onAdd={onAdd ? () => handleAddClick(currentDate) : undefined}
        />
      )}
      {view === "week" && (
        <WeekView
          currentDate={currentDate}
          getItemsForDay={getItemsForDay}
          today={today}
          onRemove={onRemove}
          onAdd={onAdd ? handleAddClick : undefined}
        />
      )}
      {view === "month" && (
        <MonthView
          currentDate={currentDate}
          getItemsForDay={getItemsForDay}
          today={today}
          onRemove={onRemove}
          onAdd={onAdd ? handleAddClick : undefined}
        />
      )}

      {/* Add Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {addLabel} — {selectedDate ? format(selectedDate, "MMM d, yyyy") : ""}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="repeat">Repeat</Label>
              <Select
                value={formData.repeat || "none"}
                onValueChange={(val) =>
                  setFormData((prev) => ({ ...prev, repeat: val }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select repeat" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {defaultFields.map((field) => (
              <div key={field.key} className="space-y-1.5">
                <Label htmlFor={field.key}>{field.label}</Label>
                {field.type === "select" && field.options ? (
                  <Select
                    value={formData[field.key] || ""}
                    onValueChange={(val) =>
                      setFormData((prev) => ({ ...prev, [field.key]: val }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {field.options.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id={field.key}
                    value={formData[field.key] || ""}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    placeholder={field.label}
                  />
                )}
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>Add</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ─── Day View ─── */
function DayView({
  date,
  items,
  isToday,
  onRemove,
  onAdd,
}: {
  date: Date;
  items: KanbanItem[];
  isToday: boolean;
  onRemove?: (id: string) => void;
  onAdd?: () => void;
}) {
  return (
    <div className="rounded-lg border">
      {onAdd && (
        <div className="flex justify-end border-b p-2">
          <Button variant="outline" size="sm" className="h-7 text-xs" onClick={onAdd}>
            <Plus className="mr-1 h-3 w-3" />
            Add
          </Button>
        </div>
      )}
      {timeSlots.map((slot) => {
        const slotItems = items.filter((item) => {
          if (!item.time) return false;
          const itemHour = new Date(item.time).getHours();
          const slotHour = parseHour(slot);
          return itemHour === slotHour;
        });

        return (
          <div
            key={slot}
            className="flex border-b last:border-b-0 min-h-[60px]"
          >
            <div className="w-20 shrink-0 border-r bg-muted/50 px-2 py-2 text-xs text-muted-foreground text-right">
              {slot}
            </div>
            <div className="flex-1 p-2">
              <div className="flex flex-wrap gap-2">
                {slotItems.map((item) => (
                  <div
                    key={item.id}
                    className="group relative rounded-md border bg-card p-2 text-xs shadow-sm cursor-pointer hover:bg-accent/50 transition-colors min-w-[180px] flex-1"
                  >
                    {onRemove && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemove(item.id);
                        }}
                        className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    )}
                    <div className="font-medium leading-tight">
                      {item.title}
                    </div>
                    {item.subtitle && (
                      <div className="text-muted-foreground mt-0.5">
                        {item.subtitle}
                      </div>
                    )}
                    <div className="mt-1">
                      {item.color && (
                        <Badge
                          variant={item.color}
                          className="text-[10px] px-1.5 py-0"
                        >
                          {item.id}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Week View ─── */
function WeekView({
  currentDate,
  getItemsForDay,
  today,
  onRemove,
  onAdd,
}: {
  currentDate: Date;
  getItemsForDay: (day: Date) => KanbanItem[];
  today: Date;
  onRemove?: (id: string) => void;
  onAdd?: (date: Date) => void;
}) {
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <div className="grid grid-cols-7 gap-2">
      {weekDays.map((day, i) => {
        const dayItems = getItemsForDay(day);
        const isToday = isSameDay(day, today);

        return (
          <div key={i} className="flex flex-col min-h-[300px]">
            <div
              className={cn(
                "text-center mb-2 rounded-lg py-2",
                isToday
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted"
              )}
            >
              <div className="text-xs font-medium">{format(day, "EEE")}</div>
              <div className="text-lg font-bold">{format(day, "d")}</div>
            </div>

            <ScrollArea className="flex-1">
              <div className="space-y-1.5 pr-1">
                {dayItems.length === 0 && (
                  <div className="text-muted-foreground text-center text-xs py-4">
                    No items
                  </div>
                )}
                {dayItems.map((item) => (
                  <ItemCard key={item.id} item={item} onRemove={onRemove} />
                ))}
                {onAdd && (
                  <button
                    onClick={() => onAdd(day)}
                    className="w-full rounded-md border border-dashed p-2 text-xs text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors flex items-center justify-center gap-1"
                  >
                    <Plus className="h-3 w-3" />
                    Add
                  </button>
                )}
              </div>
            </ScrollArea>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Month View ─── */
function MonthView({
  currentDate,
  getItemsForDay,
  today,
  onRemove,
  onAdd,
}: {
  currentDate: Date;
  getItemsForDay: (day: Date) => KanbanItem[];
  today: Date;
  onRemove?: (id: string) => void;
  onAdd?: (date: Date) => void;
}) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  return (
    <div>
      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div
            key={d}
            className="text-center text-xs font-medium text-muted-foreground py-1"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, i) => {
          const dayItems = getItemsForDay(day);
          const isToday = isSameDay(day, today);
          const inMonth = isSameMonth(day, currentDate);

          return (
            <div
              key={i}
              className={cn(
                "rounded-lg border min-h-[100px] p-1.5 flex flex-col",
                !inMonth && "opacity-40",
                isToday && "border-primary ring-1 ring-primary/20"
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <div
                  className={cn(
                    "text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full",
                    isToday && "bg-primary text-primary-foreground"
                  )}
                >
                  {format(day, "d")}
                </div>
                {onAdd && (
                  <button
                    onClick={() => onAdd(day)}
                    className="h-5 w-5 rounded flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                )}
              </div>

              <div className="space-y-1 flex-1 overflow-y-auto">
                {dayItems.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="group relative rounded border bg-card px-1.5 py-0.5 text-[10px] leading-tight cursor-pointer hover:bg-accent/50 transition-colors"
                  >
                    {onRemove && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemove(item.id);
                        }}
                        className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-2 w-2" />
                      </button>
                    )}
                    <span className="font-medium truncate block">
                      {item.title}
                    </span>
                    {item.time && (
                      <span className="text-muted-foreground">
                        {format(new Date(item.time), "h:mm a")}
                      </span>
                    )}
                  </div>
                ))}
                {dayItems.length > 3 && (
                  <div className="text-[10px] text-muted-foreground text-center">
                    +{dayItems.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Helpers ─── */
function parseHour(slot: string): number {
  const [time, period] = slot.split(" ");
  let hour = parseInt(time, 10);
  if (period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;
  return hour;
}
