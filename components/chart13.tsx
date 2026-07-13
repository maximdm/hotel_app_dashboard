"use client";

import * as React from "react";

import { Label, Pie, PieChart } from "recharts";
import {
  Card,
  CardAction,
  CardContent,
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

const baseChartData = [
  { source: "website", bookings: 275, fill: "var(--color-website)" },
  { source: "phone", bookings: 200, fill: "var(--color-phone)" },
  { source: "travel_agent", bookings: 287, fill: "var(--color-travel_agent)" },
  { source: "walk_in", bookings: 173, fill: "var(--color-walk_in)" },
];

const totalBase = baseChartData.reduce((acc, curr) => acc + curr.bookings, 0);

function seedRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

const chartConfig = {
  website: {
    label: "Website",
    color: "var(--chart-1)",
  },
  phone: {
    label: "Phone",
    color: "var(--chart-2)",
  },
  travel_agent: {
    label: "Travel Agent",
    color: "var(--chart-3)",
  },
  walk_in: {
    label: "Walk-in",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;

type ChartConfigKeys = keyof typeof chartConfig;

interface LeadBySourceCardComponentProps {
  mode?: DateMode;
  referenceDate?: Date;
  onModeChange?: (mode: DateMode) => void;
  onDateChange?: (date: Date) => void;
}

export default function LeadBySourceCardComponent({
  mode: externalMode,
  referenceDate: externalDate,
  onModeChange,
  onDateChange,
}: LeadBySourceCardComponentProps) {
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

  const chartData = React.useMemo(() => {
    const range = getDateRange(mode, referenceDate);
    const dayOfYear = Math.floor(
      (range.start.getTime() - new Date(range.start.getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24),
    );

    return baseChartData.map((item) => {
      const scale = 0.3 + seedRandom(dayOfYear + item.source.length) * 0.7;
      return {
        ...item,
        bookings: Math.round(item.bookings * scale),
      };
    });
  }, [mode, referenceDate.toISOString()]);

  const totalBookings = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.bookings, 0);
  }, [chartData]);

  return (
    <Card className="shadow-none">
      <CardHeader className="flex flex-row justify-between">
        <div>
          <CardTitle>Bookings by Source</CardTitle>
        </div>
        <CardAction>
          <DateRangeFilter
            mode={mode}
            referenceDate={referenceDate}
            onModeChange={handleModeChange}
            onDateChange={handleDateChange}
          />
        </CardAction>
      </CardHeader>
      <CardContent className="flex-1">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="bookings"
              nameKey="source"
              innerRadius={60}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground font-display text-3xl"
                        >
                          {totalBookings.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Bookings
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {chartData.map((item) => (
            <div className="flex flex-col items-center" key={item.source}>
              <div className="mb-1 flex items-center gap-2">
                <span
                  className="block size-2 rounded-full"
                  style={{
                    backgroundColor:
                      chartConfig[item.source as ChartConfigKeys]?.color,
                  }}
                ></span>
                <div className="text-xs text-muted-foreground tracking-wide uppercase">
                  {chartConfig[item.source as ChartConfigKeys]?.label}
                </div>
              </div>
              <div className="text-lg font-semibold">{item.bookings}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
