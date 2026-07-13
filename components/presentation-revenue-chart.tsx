"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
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
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, Users } from "lucide-react";

const chartData = [
  { month: "Jan", direct: 4800, online: 3200 },
  { month: "Feb", direct: 5200, online: 3800 },
  { month: "Mar", direct: 6100, online: 4200 },
  { month: "Apr", direct: 7400, online: 5100 },
  { month: "May", direct: 8200, online: 5800 },
  { month: "Jun", direct: 9800, online: 6400 },
  { month: "Jul", direct: 11200, online: 7800 },
  { month: "Aug", direct: 10600, online: 7200 },
  { month: "Sep", direct: 8900, online: 6100 },
  { month: "Oct", direct: 7200, online: 5400 },
  { month: "Nov", direct: 6400, online: 4800 },
  { month: "Dec", direct: 9200, online: 6800 },
];

const chartConfig = {
  direct: {
    label: "Direct",
    color: "var(--chart-2)",
  },
  online: {
    label: "Online",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export default function PresentationRevenueChart() {
  const totalDirect = React.useMemo(
    () => chartData.reduce((acc, curr) => acc + curr.direct, 0),
    [],
  );
  const totalOnline = React.useMemo(
    () => chartData.reduce((acc, curr) => acc + curr.online, 0),
    [],
  );
  const totalRevenue = totalDirect + totalOnline;

  const avgMonthly = Math.round(totalRevenue / 12);

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">Revenue Overview</CardTitle>
            <p className="text-muted-foreground text-sm">
              Direct vs Online booking revenue — FY 2026
            </p>
          </div>
          <Badge variant="outline" className="text-emerald-600">
            <TrendingUp className="mr-1 h-3 w-3" />
            +18.4% YoY
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-6 grid grid-cols-3 gap-4">
          <div className="flex items-center gap-3 rounded-lg border p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10">
              <DollarSign className="h-4 w-4 text-blue-500" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Total Revenue</p>
              <p className="text-lg font-bold">${totalRevenue.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg border p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10">
              <Users className="h-4 w-4 text-emerald-500" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Direct Bookings</p>
              <p className="text-lg font-bold">${totalDirect.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg border p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10">
              <TrendingUp className="h-4 w-4 text-purple-500" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Avg / Month</p>
              <p className="text-lg font-bold">${avgMonthly.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="fillDirect" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-direct)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-direct)"
                  stopOpacity={0.05}
                />
              </linearGradient>
              <linearGradient id="fillOnline" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-online)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-online)"
                  stopOpacity={0.05}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  formatter={(value) => `$${Number(value).toLocaleString()}`}
                />
              }
            />
            <Area
              dataKey="direct"
              type="natural"
              fill="url(#fillDirect)"
              stroke="var(--color-direct)"
              stackId="1"
            />
            <Area
              dataKey="online"
              type="natural"
              fill="url(#fillOnline)"
              stroke="var(--color-online)"
              stackId="1"
            />
          </AreaChart>
        </ChartContainer>

        <div className="mt-4 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <span className="block h-3 w-3 rounded-full bg-[var(--chart-2)]" />
            <span className="text-muted-foreground text-xs">Direct — ${totalDirect.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="block h-3 w-3 rounded-full bg-[var(--chart-1)]" />
            <span className="text-muted-foreground text-xs">Online — ${totalOnline.toLocaleString()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
