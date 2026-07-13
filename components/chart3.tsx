"use client";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { FolderUp } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis } from "recharts";
import { Badge } from "@/components/ui/badge";

export default function LineChartComponent() {
  const chartConfig = {
    direct: {
      label: "Direct",
      color: "var(--chart-1)",
    },
    online: {
      label: "Online",
      color: "var(--chart-2)",
    },
  } satisfies ChartConfig;

  const chartData = [
    { month: "January", direct: 186, online: 80 },
    { month: "February", direct: 305, online: 200 },
    { month: "March", direct: 237, online: 120 },
    { month: "April", direct: 473, online: 190 },
    { month: "May", direct: 409, online: 130 },
    { month: "June", direct: 514, online: 140 },
    { month: "July", direct: 237, online: 120 },
    { month: "August", direct: 473, online: 190 },
    { month: "September", direct: 409, online: 130 },
    { month: "October", direct: 514, online: 300 },
    { month: "November", direct: 390, online: 240 },
    { month: "December", direct: 700, online: 460 },
  ];

  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardDescription>Returning Guests Rate</CardDescription>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <FolderUp /> <span className="hidden lg:inline">Export</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Excel</DropdownMenuItem>
              <DropdownMenuItem>PDF</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
        <div className="flex items-center gap-2">
          <div className="font-display font-medium text-2xl">$42,379</div>
          <Badge className="text-green-600" variant="outline">
            +2.5%
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer
          className="mt-0 !aspect-21/9 w-full md:mt-6"
          config={chartConfig}
        >
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Line
              dataKey="direct"
              stroke="var(--color-direct)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="online"
              stroke="var(--color-online)"
              style={
                {
                  opacity: 0.35,
                } as React.CSSProperties
              }
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
