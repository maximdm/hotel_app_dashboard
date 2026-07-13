"use client";

import * as React from "react";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type DateMode = "day" | "week" | "month";

export interface DateRange {
  start: Date;
  end: Date;
}

function startOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function endOfWeek(date: Date): Date {
  const s = startOfWeek(date);
  const e = new Date(s);
  e.setDate(e.getDate() + 6);
  e.setHours(23, 59, 59, 999);
  return e;
}

function startOfMonth(date: Date): Date {
  const d = new Date(date.getFullYear(), date.getMonth(), 1);
  d.setHours(0, 0, 0, 0);
  return d;
}

function endOfMonth(date: Date): Date {
  const d = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  d.setHours(23, 59, 59, 999);
  return d;
}

function toDateStr(d: Date): string {
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getDateRange(mode: DateMode, referenceDate: Date): DateRange {
  switch (mode) {
    case "day":
      return { start: new Date(referenceDate), end: new Date(referenceDate) };
    case "week":
      return { start: startOfWeek(referenceDate), end: endOfWeek(referenceDate) };
    case "month":
      return { start: startOfMonth(referenceDate), end: endOfMonth(referenceDate) };
  }
}

export function formatDateRange(range: DateRange, mode: DateMode): string {
  if (mode === "day") return toDateStr(range.start);
  if (mode === "month") {
    return range.start.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }
  return `${toDateStr(range.start)} – ${toDateStr(range.end)}`;
}

interface DateRangeFilterProps {
  mode: DateMode;
  referenceDate: Date;
  onModeChange: (mode: DateMode) => void;
  onDateChange: (date: Date) => void;
  className?: string;
}

export function DateRangeFilter({
  mode,
  referenceDate,
  onModeChange,
  onDateChange,
  className,
}: DateRangeFilterProps) {
  const [calendarOpen, setCalendarOpen] = React.useState(false);

  const range = getDateRange(mode, referenceDate);
  const label = formatDateRange(range, mode);

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex divide-x rounded-md border">
        {(["day", "week", "month"] as DateMode[]).map((m) => (
          <button
            key={m}
            data-active={mode === m}
            className="data-[active=true]:bg-muted relative px-3 py-1.5 text-xs font-medium capitalize transition-colors"
            onClick={() => onModeChange(m)}
          >
            {m}
          </button>
        ))}
      </div>
      <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs">
            <CalendarIcon className="h-3.5 w-3.5" />
            {label}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-auto p-0">
          <Calendar
            mode="single"
            selected={referenceDate}
            onSelect={(day) => {
              if (day) {
                onDateChange(day);
                setCalendarOpen(false);
              }
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
