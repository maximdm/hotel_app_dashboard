"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  DateRangeFilter,
  type DateMode,
  type DateRange,
  getDateRange,
} from "@/components/date-range-filter";

const rawChartData = [
  { date: "2026-01-02", direct: 222, online: 150 },
  { date: "2026-01-03", direct: 97, online: 180 },
  { date: "2026-01-04", direct: 167, online: 120 },
  { date: "2026-01-05", direct: 242, online: 260 },
  { date: "2026-01-06", direct: 373, online: 290 },
  { date: "2026-01-07", direct: 301, online: 340 },
  { date: "2026-01-08", direct: 245, online: 180 },
  { date: "2026-01-09", direct: 409, online: 320 },
  { date: "2026-01-10", direct: 59, online: 110 },
  { date: "2026-01-11", direct: 261, online: 190 },
  { date: "2026-01-12", direct: 327, online: 350 },
  { date: "2026-01-13", direct: 292, online: 210 },
  { date: "2026-01-14", direct: 342, online: 380 },
  { date: "2026-01-15", direct: 137, online: 220 },
  { date: "2026-01-16", direct: 120, online: 170 },
  { date: "2026-01-17", direct: 138, online: 190 },
  { date: "2026-01-18", direct: 446, online: 360 },
  { date: "2026-01-19", direct: 364, online: 410 },
  { date: "2026-01-20", direct: 243, online: 180 },
  { date: "2026-01-21", direct: 89, online: 150 },
  { date: "2026-01-22", direct: 137, online: 200 },
  { date: "2026-01-23", direct: 224, online: 170 },
  { date: "2026-01-24", direct: 138, online: 230 },
  { date: "2026-01-25", direct: 387, online: 290 },
  { date: "2026-01-26", direct: 215, online: 250 },
  { date: "2026-01-27", direct: 75, online: 130 },
  { date: "2026-01-28", direct: 383, online: 420 },
  { date: "2026-01-29", direct: 122, online: 180 },
  { date: "2026-01-30", direct: 315, online: 240 },
  { date: "2026-01-31", direct: 454, online: 380 },
  { date: "2026-02-01", direct: 165, online: 220 },
  { date: "2026-02-02", direct: 293, online: 310 },
  { date: "2026-02-03", direct: 247, online: 190 },
  { date: "2026-02-04", direct: 385, online: 420 },
  { date: "2026-02-05", direct: 481, online: 390 },
  { date: "2026-02-06", direct: 498, online: 520 },
  { date: "2026-02-07", direct: 388, online: 300 },
  { date: "2026-02-08", direct: 149, online: 210 },
  { date: "2026-02-09", direct: 227, online: 180 },
  { date: "2026-02-10", direct: 293, online: 330 },
  { date: "2026-02-11", direct: 335, online: 270 },
  { date: "2026-02-12", direct: 197, online: 240 },
  { date: "2026-02-13", direct: 197, online: 160 },
  { date: "2026-02-14", direct: 448, online: 490 },
  { date: "2026-02-15", direct: 473, online: 380 },
  { date: "2026-02-16", direct: 338, online: 400 },
  { date: "2026-02-17", direct: 499, online: 420 },
  { date: "2026-02-18", direct: 315, online: 350 },
  { date: "2026-02-19", direct: 235, online: 180 },
  { date: "2026-02-20", direct: 177, online: 230 },
  { date: "2026-02-21", direct: 82, online: 140 },
];

function getWeekLabel(d: Date): string {
  const start = new Date(d);
  const day = start.getDay();
  const diff = start.getDate() - day + (day === 0 ? -6 : 1);
  start.setDate(diff);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  return `${start.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${end.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;
}

function aggregateByWeek(data: typeof rawChartData) {
  const groups: Record<string, { direct: number; online: number; weekStart: Date }> = {};
  for (const row of data) {
    const d = new Date(row.date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const weekStart = new Date(d);
    weekStart.setDate(diff);
    weekStart.setHours(0, 0, 0, 0);
    const key = weekStart.toISOString();
    if (!groups[key]) groups[key] = { direct: 0, online: 0, weekStart };
    groups[key].direct += row.direct;
    groups[key].online += row.online;
  }
  return Object.values(groups)
    .sort((a, b) => a.weekStart.getTime() - b.weekStart.getTime())
    .map((g) => ({
      date: getWeekLabel(g.weekStart),
      direct: g.direct,
      online: g.online,
    }));
}

function aggregateByMonth(data: typeof rawChartData) {
  const groups: Record<string, { direct: number; online: number; monthKey: string }> = {};
  for (const row of data) {
    const d = new Date(row.date);
    const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    if (!groups[monthKey]) groups[monthKey] = { direct: 0, online: 0, monthKey };
    groups[monthKey].direct += row.direct;
    groups[monthKey].online += row.online;
  }
  return Object.values(groups)
    .sort((a, b) => a.monthKey.localeCompare(b.monthKey))
    .map((g) => {
      const [y, m] = g.monthKey.split("-");
      const label = new Date(Number(y), Number(m) - 1).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
      return { date: label, direct: g.direct, online: g.online };
    });
}

const chartConfig = {
  views: {
    label: "Bookings",
  },
  direct: {
    label: "Direct",
    color: "var(--chart-2)",
  },
  online: {
    label: "Online",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

interface RevenueChartComponentProps {
  mode?: DateMode;
  referenceDate?: Date;
  onModeChange?: (mode: DateMode) => void;
  onDateChange?: (date: Date) => void;
}

export default function RevenueChartComponent({
  mode: externalMode,
  referenceDate: externalDate,
  onModeChange,
  onDateChange,
}: RevenueChartComponentProps) {
  const [internalMode, setInternalMode] = React.useState<DateMode>("month");
  const [internalDate, setInternalDate] = React.useState<Date>(new Date());

  const mode = externalMode ?? internalMode;
  const referenceDate = externalDate ?? internalDate;

  const handleModeChange = (m: DateMode) => {
    if (onModeChange) onModeChange(m);
    else setInternalMode(m);
  };

  const handleDateChange = (d: Date) => {
    if (onDateChange) onDateChange(d);
    else setInternalDate(d);
  };

  const [activeChart, setActiveChart] =
    React.useState<keyof typeof chartConfig>("direct");

  const range = getDateRange(mode, referenceDate);

  const filteredData = React.useMemo(() => {
    if (mode === "day") {
      const dateStr = referenceDate.toISOString().split("T")[0];
      const row = rawChartData.find((r) => r.date === dateStr);
      return row ? [{ date: row.date, direct: row.direct, online: row.online }] : [];
    }

    const startStr = range.start.toISOString().split("T")[0];
    const endStr = range.end.toISOString().split("T")[0];
    const filtered = rawChartData.filter(
      (r) => r.date >= startStr && r.date <= endStr,
    );

    if (mode === "week") {
      return filtered.length > 0 ? aggregateByWeek(filtered) : [];
    }
    return filtered.length > 0 ? aggregateByMonth(filtered) : [];
  }, [mode, range.start.toISOString(), range.end.toISOString(), referenceDate.toISOString()]);

  const total = React.useMemo(
    () => ({
      direct: filteredData.reduce((acc, curr) => acc + curr.direct, 0),
      online: filteredData.reduce((acc, curr) => acc + curr.online, 0),
    }),
    [filteredData],
  );

  return (
    <Card className="shadow-none">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Booking Revenue</CardTitle>
            <CardDescription>Direct vs Online bookings</CardDescription>
          </div>
          <DateRangeFilter
            mode={mode}
            referenceDate={referenceDate}
            onModeChange={handleModeChange}
            onDateChange={handleDateChange}
          />
        </div>
        <CardAction className="col-start-auto row-start-auto">
          <div className="flex divide-x rounded-md border">
            {["direct", "online"].map((key) => {
              const chart = key as keyof typeof chartConfig;
              return (
                <button
                  key={chart}
                  data-active={activeChart === chart}
                  className="data-[active=true]:bg-muted relative flex flex-1 flex-col justify-center gap-1 px-6 py-4 text-left"
                  onClick={() => setActiveChart(chart)}
                >
                  <span className="text-muted-foreground text-xs">
                    {chartConfig[chart].label}
                  </span>
                  <span className="font-display text-lg font-medium leading-none sm:text-2xl">
                    {total[key as keyof typeof total].toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <BarChart
            accessibilityLayer
            data={filteredData}
            margin={{
              left: 0,
              right: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                if (mode === "month") return value;
                const date = new Date(value);
                if (isNaN(date.getTime())) return value;
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-[150px]"
                  nameKey="views"
                  labelFormatter={(value) => {
                    if (mode === "month") return value;
                    const date = new Date(value);
                    if (isNaN(date.getTime())) return value;
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    });
                  }}
                />
              }
            />
            <Bar
              dataKey={activeChart}
              fill={`var(--color-${activeChart})`}
              radius={5}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
