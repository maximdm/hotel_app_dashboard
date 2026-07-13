"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  Area,
  AreaChart,
  Label,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  BedDouble,
  Percent,
  BarChart3,
  Download,
} from "lucide-react";

const revenueData = [
  { month: "Jan", revenue: 142000, expenses: 98000 },
  { month: "Feb", revenue: 156000, expenses: 102000 },
  { month: "Mar", revenue: 178000, expenses: 110000 },
  { month: "Apr", revenue: 210000, expenses: 125000 },
  { month: "May", revenue: 245000, expenses: 138000 },
  { month: "Jun", revenue: 289000, expenses: 155000 },
  { month: "Jul", revenue: 312000, expenses: 168000 },
  { month: "Aug", revenue: 298000, expenses: 162000 },
  { month: "Sep", revenue: 265000, expenses: 148000 },
  { month: "Oct", revenue: 234000, expenses: 132000 },
  { month: "Nov", revenue: 198000, expenses: 118000 },
  { month: "Dec", revenue: 276000, expenses: 152000 },
];

const occupancyData = [
  { day: "Mon", occupancy: 82 },
  { day: "Tue", occupancy: 78 },
  { day: "Wed", occupancy: 85 },
  { day: "Thu", occupancy: 88 },
  { day: "Fri", occupancy: 94 },
  { day: "Sat", occupancy: 97 },
  { day: "Sun", occupancy: 91 },
];

const roomTypeData = [
  { type: "Standard", revenue: 420000, fill: "var(--chart-1)" },
  { type: "Deluxe", revenue: 680000, fill: "var(--chart-2)" },
  { type: "Suite", revenue: 520000, fill: "var(--chart-3)" },
  { type: "Penthouse", revenue: 380000, fill: "var(--chart-4)" },
];

const satisfactionData = [
  { month: "Jan", score: 4.2 },
  { month: "Feb", score: 4.3 },
  { month: "Mar", score: 4.1 },
  { month: "Apr", score: 4.5 },
  { month: "May", score: 4.6 },
  { month: "Jun", score: 4.7 },
  { month: "Jul", score: 4.8 },
  { month: "Aug", score: 4.7 },
  { month: "Sep", score: 4.6 },
  { month: "Oct", score: 4.5 },
  { month: "Nov", score: 4.4 },
  { month: "Dec", score: 4.6 },
];

const topRooms = [
  { room: "Penthouse Suite 1201", revenue: 89400, nights: 28, avgRate: 3193 },
  { room: "Deluxe Ocean 805", revenue: 67200, nights: 32, avgRate: 2100 },
  { room: "Suite Grand 1001", revenue: 58900, nights: 24, avgRate: 2454 },
  { room: "Deluxe City 702", revenue: 52100, nights: 30, avgRate: 1737 },
  { room: "Standard Twin 304", revenue: 41600, nights: 35, avgRate: 1189 },
  { room: "Suite Panorama 1101", revenue: 39800, nights: 18, avgRate: 2211 },
];

const revenueConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-1)",
  },
  expenses: {
    label: "Expenses",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const occupancyConfig = {
  occupancy: {
    label: "Occupancy",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const satisfactionConfig = {
  score: {
    label: "Satisfaction",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

const totalRevenue = revenueData.reduce((acc, d) => acc + d.revenue, 0);
const totalExpenses = revenueData.reduce((acc, d) => acc + d.expenses, 0);
const netProfit = totalRevenue - totalExpenses;
const avgOccupancy = Math.round(
  occupancyData.reduce((acc, d) => acc + d.occupancy, 0) / occupancyData.length
);
const avgDailyRate = Math.round(totalRevenue / 365 / 120);
const revPAR = Math.round((avgDailyRate * avgOccupancy) / 100);

export function AnalyticsContent() {
  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">
            Revenue insights, occupancy trends, and performance metrics.
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="mr-1.5 h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${(totalRevenue / 1000).toFixed(0)}K
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-0.5">
                <TrendingUp className="h-3 w-3" /> +12.5%
              </span>{" "}
              vs last year
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${(netProfit / 1000).toFixed(0)}K
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-0.5">
                <TrendingUp className="h-3 w-3" /> +8.3%
              </span>{" "}
              margin: {((netProfit / totalRevenue) * 100).toFixed(1)}%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg. Occupancy</CardTitle>
            <BedDouble className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{avgOccupancy}%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-0.5">
                <TrendingUp className="h-3 w-3" /> +3.2%
              </span>{" "}
              vs last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">RevPAR</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${revPAR}</div>
            <p className="text-xs text-muted-foreground">
              ADR: ${avgDailyRate} · Occ: {avgOccupancy}%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue & Occupancy */}
      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue vs Expenses</CardTitle>
            <CardDescription>Monthly financial performance for 2026</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={revenueConfig} className="h-[300px] w-full">
              <BarChart data={revenueData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value) =>
                        `$${(Number(value) / 1000).toFixed(0)}K`
                      }
                    />
                  }
                />
                <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                <Bar dataKey="expenses" fill="var(--color-expenses)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Occupancy</CardTitle>
            <CardDescription>This week&apos;s room occupancy rate</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={occupancyConfig} className="h-[300px] w-full">
              <BarChart data={occupancyData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <ChartTooltip
                  content={<ChartTooltipContent formatter={(value) => `${value}%`} />}
                />
                <Bar
                  dataKey="occupancy"
                  fill="var(--color-occupancy)"
                  radius={4}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Room Types & Satisfaction */}
      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue by Room Type</CardTitle>
            <CardDescription>Annual revenue distribution across room categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={roomTypeData.reduce((acc, d) => ({ ...acc, [d.type.toLowerCase()]: { label: d.type, color: d.fill } }), {} as ChartConfig)} className="mx-auto aspect-square max-h-[280px]">
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      formatter={(value) =>
                        `$${(Number(value) / 1000).toFixed(0)}K`
                      }
                    />
                  }
                />
                <Pie
                  data={roomTypeData}
                  dataKey="revenue"
                  nameKey="type"
                  innerRadius={60}
                  strokeWidth={5}
                >
                  {roomTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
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
                              className="fill-foreground font-display text-2xl"
                            >
                              ${(totalRevenue / 1000000).toFixed(1)}M
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy || 0) + 22}
                              className="fill-muted-foreground text-xs"
                            >
                              Total
                            </tspan>
                          </text>
                        );
                      }
                    }}
                  />
                </Pie>
              </PieChart>
            </ChartContainer>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {roomTypeData.map((item) => (
                <div key={item.type} className="flex items-center gap-2">
                  <span
                    className="block size-2.5 rounded-full"
                    style={{ backgroundColor: item.fill }}
                  />
                  <div>
                    <div className="text-xs text-muted-foreground">{item.type}</div>
                    <div className="text-sm font-medium">
                      ${(item.revenue / 1000).toFixed(0)}K
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Guest Satisfaction</CardTitle>
            <CardDescription>Average satisfaction score out of 5.0</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={satisfactionConfig} className="h-[280px] w-full">
              <AreaChart data={satisfactionData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(v) => v.slice(0, 3)}
                />
                <ChartTooltip
                  content={<ChartTooltipContent formatter={(value) => `${value}/5.0`} />}
                />
                <Area
                  dataKey="score"
                  fill="var(--color-score)"
                  fillOpacity={0.2}
                  stroke="var(--color-score)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
            <div className="mt-4 flex items-center justify-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold">4.5</div>
                <div className="text-xs text-muted-foreground">Avg. Score</div>
              </div>
              <Separator orientation="vertical" className="h-10" />
              <div className="text-center">
                <div className="text-2xl font-bold">4.8</div>
                <div className="text-xs text-muted-foreground">Peak (Jul)</div>
              </div>
              <Separator orientation="vertical" className="h-10" />
              <div className="text-center">
                <div className="text-2xl font-bold">4.1</div>
                <div className="text-xs text-muted-foreground">Low (Mar)</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Performing Rooms */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Top Performing Rooms</CardTitle>
            <CardDescription>Highest revenue-generating rooms this year</CardDescription>
          </div>
          <Badge variant="outline">2026 YTD</Badge>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Room</th>
                  <th className="pb-3 font-medium text-right">Revenue</th>
                  <th className="pb-3 font-medium text-right">Nights Sold</th>
                  <th className="pb-3 font-medium text-right">Avg. Rate</th>
                  <th className="pb-3 font-medium text-right">% of Total</th>
                </tr>
              </thead>
              <tbody>
                {topRooms.map((room, i) => (
                  <tr key={room.room} className="border-b last:border-0">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-medium">
                          {i + 1}
                        </span>
                        <span className="font-medium">{room.room}</span>
                      </div>
                    </td>
                    <td className="py-3 text-right font-medium">
                      ${(room.revenue / 1000).toFixed(1)}K
                    </td>
                    <td className="py-3 text-right text-muted-foreground">{room.nights}</td>
                    <td className="py-3 text-right text-muted-foreground">
                      ${room.avgRate.toLocaleString()}
                    </td>
                    <td className="py-3 text-right text-muted-foreground">
                      {((room.revenue / totalRevenue) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
