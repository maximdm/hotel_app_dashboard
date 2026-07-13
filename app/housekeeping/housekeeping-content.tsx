"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ArrowUpRight,
  ClipboardList,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from "lucide-react";
import { KanbanCalendar, type KanbanItem } from "@/components/kanban-calendar";

const stats = [
  {
    title: "To Clean",
    value: "12",
    change: "+3",
    icon: ClipboardList,
    color: "text-amber-500",
  },
  {
    title: "In Progress",
    value: "5",
    change: "0",
    icon: Clock,
    color: "text-blue-500",
  },
  {
    title: "Completed Today",
    value: "38",
    change: "+7",
    icon: CheckCircle2,
    color: "text-emerald-500",
  },
  {
    title: "Inspections Needed",
    value: "8",
    change: "+2",
    icon: AlertTriangle,
    color: "text-orange-500",
  },
];

const roomStatuses = [
  { room: "101", floor: "1st", status: "Clean" },
  { room: "102", floor: "1st", status: "Dirty" },
  { room: "103", floor: "1st", status: "In Progress" },
  { room: "104", floor: "1st", status: "Clean" },
  { room: "201", floor: "2nd", status: "Inspection" },
  { room: "202", floor: "2nd", status: "Dirty" },
  { room: "203", floor: "2nd", status: "Clean" },
  { room: "204", floor: "2nd", status: "In Progress" },
  { room: "301", floor: "3rd", status: "Dirty" },
  { room: "302", floor: "3rd", status: "Clean" },
  { room: "303", floor: "3rd", status: "Clean" },
  { room: "304", floor: "3rd", status: "Inspection" },
  { room: "401", floor: "4th", status: "Dirty" },
  { room: "402", floor: "4th", status: "Clean" },
  { room: "403", floor: "4th", status: "In Progress" },
  { room: "404", floor: "4th", status: "Dirty" },
];

const tasks = [
  {
    id: "TSK-001",
    room: "102",
    staff: { name: "Maria Garcia", avatar: "https://i.pravatar.cc/150?img=5" },
    task: "Deep Clean",
    priority: "High",
    status: "In Progress",
    dueTime: "10:00 AM",
  },
  {
    id: "TSK-002",
    room: "202",
    staff: { name: "Ana Lopez", avatar: "https://i.pravatar.cc/150?img=9" },
    task: "Standard Clean",
    priority: "Medium",
    status: "Pending",
    dueTime: "11:30 AM",
  },
  {
    id: "TSK-003",
    room: "301",
    staff: { name: "Maria Garcia", avatar: "https://i.pravatar.cc/150?img=5" },
    task: "Checkout Clean",
    priority: "High",
    status: "Pending",
    dueTime: "12:00 PM",
  },
  {
    id: "TSK-004",
    room: "201",
    staff: { name: "Tom Chen", avatar: "https://i.pravatar.cc/150?img=8" },
    task: "Inspection",
    priority: "Low",
    status: "Pending",
    dueTime: "1:00 PM",
  },
  {
    id: "TSK-005",
    room: "401",
    staff: { name: "Ana Lopez", avatar: "https://i.pravatar.cc/150?img=9" },
    task: "Deep Clean",
    priority: "High",
    status: "Pending",
    dueTime: "2:00 PM",
  },
  {
    id: "TSK-006",
    room: "403",
    staff: { name: "Tom Chen", avatar: "https://i.pravatar.cc/150?img=8" },
    task: "Standard Clean",
    priority: "Medium",
    status: "In Progress",
    dueTime: "2:30 PM",
  },
  {
    id: "TSK-007",
    room: "404",
    staff: { name: "Maria Garcia", avatar: "https://i.pravatar.cc/150?img=5" },
    task: "Checkout Clean",
    priority: "High",
    status: "Pending",
    dueTime: "3:00 PM",
  },
  {
    id: "TSK-008",
    room: "304",
    staff: { name: "Tom Chen", avatar: "https://i.pravatar.cc/150?img=8" },
    task: "Inspection",
    priority: "Low",
    status: "Pending",
    dueTime: "3:30 PM",
  },
];

function getTodayDateStr() {
  return new Date().toISOString().split("T")[0];
}

function getDateStr(daysOffset: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

const initialKanbanItems: KanbanItem[] = [
  { id: "Room 102", title: "Deep Clean", subtitle: "Maria Garcia", time: `${getTodayDateStr()}T10:00:00`, color: "destructive" },
  { id: "Room 202", title: "Standard Clean", subtitle: "Ana Lopez", time: `${getTodayDateStr()}T11:30:00`, color: "secondary" },
  { id: "Room 301", title: "Checkout Clean", subtitle: "Maria Garcia", time: `${getTodayDateStr()}T12:00:00`, color: "destructive" },
  { id: "Room 201", title: "Inspection", subtitle: "Tom Chen", time: `${getTodayDateStr()}T13:00:00`, color: "outline" },
  { id: "Room 401", title: "Deep Clean", subtitle: "Ana Lopez", time: `${getDateStr(1)}T09:00:00`, color: "destructive" },
  { id: "Room 403", title: "Standard Clean", subtitle: "Tom Chen", time: `${getDateStr(1)}T10:30:00`, color: "secondary" },
  { id: "Room 404", title: "Checkout Clean", subtitle: "Maria Garcia", time: `${getDateStr(2)}T09:00:00`, color: "destructive" },
  { id: "Room 104", title: "Deep Clean", subtitle: "Ana Lopez", time: `${getDateStr(2)}T11:00:00`, color: "destructive" },
  { id: "Room 303", title: "Inspection", subtitle: "Tom Chen", time: `${getDateStr(3)}T14:00:00`, color: "outline" },
  { id: "Room 203", title: "Standard Clean", subtitle: "Maria Garcia", time: `${getDateStr(3)}T10:00:00`, color: "secondary" },
  { id: "Room 101", title: "Checkout Clean", subtitle: "Ana Lopez", time: `${getDateStr(4)}T09:30:00`, color: "default" },
  { id: "Room 302", title: "Deep Clean", subtitle: "Tom Chen", time: `${getDateStr(5)}T10:00:00`, color: "destructive" },
];

export function HousekeepingContent() {
  const [kanbanItems, setKanbanItems] = useState<KanbanItem[]>(initialKanbanItems);

  const handleAdd = (item: KanbanItem) => {
    setKanbanItems((prev) => [...prev, item]);
  };

  const handleRemove = (id: string) => {
    setKanbanItems((prev) => prev.filter((r) => r.id !== id));
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Clean":
        return "default";
      case "Dirty":
        return "destructive";
      case "In Progress":
        return "secondary";
      case "Inspection":
        return "outline";
      default:
        return "outline";
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return "destructive";
      case "Medium":
        return "secondary";
      case "Low":
        return "outline";
      default:
        return "outline";
    }
  };

  const getTaskStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return "default";
      case "In Progress":
        return "secondary";
      case "Pending":
        return "outline";
      default:
        return "outline";
    }
  };

  const cleanCount = roomStatuses.filter((r) => r.status === "Clean").length;
  const dirtyCount = roomStatuses.filter((r) => r.status === "Dirty").length;
  const inProgressCount = roomStatuses.filter(
    (r) => r.status === "In Progress",
  ).length;
  const inspectionCount = roomStatuses.filter(
    (r) => r.status === "Inspection",
  ).length;

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Housekeeping
          </h1>
          <p className="text-muted-foreground text-sm">
            Manage room cleaning and maintenance tasks.
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-muted-foreground flex items-center text-xs">
                {stat.change !== "0" && (
                  <>
                    <ArrowUpRight className="mr-1 h-3 w-3 text-emerald-500" />
                    <span className="text-emerald-500 font-medium">
                      {stat.change}
                    </span>
                    <span className="ml-1">since morning</span>
                  </>
                )}
                {stat.change === "0" && <span>No change</span>}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Room Status Grid + Summary */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Room Status Grid */}
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Room Status</CardTitle>
              <div className="flex gap-4 text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  Clean ({cleanCount})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                  Dirty ({dirtyCount})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                  In Progress ({inProgressCount})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                  Inspection ({inspectionCount})
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {roomStatuses.map((room) => {
                const bgColor =
                  room.status === "Clean"
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400"
                    : room.status === "Dirty"
                      ? "bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-400"
                      : room.status === "In Progress"
                        ? "bg-blue-500/10 border-blue-500/30 text-blue-700 dark:text-blue-400"
                        : "bg-orange-500/10 border-orange-500/30 text-orange-700 dark:text-orange-400";

                return (
                  <div
                    key={room.room}
                    className={`rounded-lg border p-3 text-center ${bgColor}`}
                  >
                    <div className="text-sm font-semibold">Room {room.room}</div>
                    <div className="text-xs opacity-70">{room.floor} Floor</div>
                    <div className="mt-1 text-xs font-medium">{room.status}</div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Staff Summary */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Staff on Duty</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  name: "Maria Garcia",
                  avatar: "https://i.pravatar.cc/150?img=5",
                  rooms: 4,
                  completed: 8,
                },
                {
                  name: "Ana Lopez",
                  avatar: "https://i.pravatar.cc/150?img=9",
                  rooms: 3,
                  completed: 6,
                },
                {
                  name: "Tom Chen",
                  avatar: "https://i.pravatar.cc/150?img=8",
                  rooms: 3,
                  completed: 5,
                },
              ].map((staff) => (
                <div
                  key={staff.name}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={staff.avatar} alt={staff.name} />
                      <AvatarFallback>
                        {staff.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{staff.name}</p>
                      <p className="text-muted-foreground text-xs">
                        {staff.rooms} rooms assigned
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{staff.completed}</p>
                    <p className="text-muted-foreground text-xs">completed</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Task Table */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Today&apos;s Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task ID</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Staff</TableHead>
                  <TableHead>Task</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Due Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tasks.map((task) => (
                  <TableRow key={task.id}>
                    <TableCell className="font-mono text-sm">
                      {task.id}
                    </TableCell>
                    <TableCell className="font-medium">
                      Room {task.room}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar>
                          <AvatarImage
                            src={task.staff.avatar}
                            alt={task.staff.name}
                          />
                          <AvatarFallback>
                            {task.staff.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span>{task.staff.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{task.task}</TableCell>
                    <TableCell>
                      <Badge variant={getPriorityBadge(task.priority)}>
                        {task.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getTaskStatusBadge(task.status)}>
                        {task.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {task.dueTime}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Kanban Calendar */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Weekly Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <KanbanCalendar
            items={kanbanItems}
            onAdd={handleAdd}
            onRemove={handleRemove}
            addLabel="New Task"
          />
        </CardContent>
      </Card>
    </div>
  );
}
