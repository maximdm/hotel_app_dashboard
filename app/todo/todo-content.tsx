"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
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
  ListTodo,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Search,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Priority = "low" | "medium" | "high";
type Category = "General" | "Housekeeping" | "Maintenance" | "Guest Services" | "Admin";

interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  dueDate: string;
  createdAt: string;
}

function getDateStr(daysOffset: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

function getTodayDateStr() {
  return new Date().toISOString().split("T")[0];
}

const initialTodos: Todo[] = [
  { id: "1", title: "Restock minibar in Room 201", description: "Refill water, snacks, and beverages in minibar for Deluxe room.", completed: false, priority: "high", category: "Housekeeping", dueDate: getTodayDateStr(), createdAt: getDateStr(-1) },
  { id: "2", title: "Fix AC in Room 304", description: "Guest reported AC not cooling properly. Send maintenance team.", completed: false, priority: "high", category: "Maintenance", dueDate: getTodayDateStr(), createdAt: getDateStr(-2) },
  { id: "3", title: "Prepare welcome basket for VIP guest", description: "Guest arriving tomorrow in Presidential Suite. Prepare fruit basket and champagne.", completed: false, priority: "medium", category: "Guest Services", dueDate: getDateStr(1), createdAt: getDateStr(-1) },
  { id: "4", title: "Update reservation calendar", description: "Sync booking system with front desk calendar for next week.", completed: true, priority: "low", category: "Admin", dueDate: getDateStr(-1), createdAt: getDateStr(-3) },
  { id: "5", title: "Deep clean pool area", description: "Schedule deep cleaning of pool tiles and surrounding deck area.", completed: false, priority: "medium", category: "Housekeeping", dueDate: getDateStr(2), createdAt: getDateStr(-1) },
  { id: "6", title: "Order new linen sets", description: "Current stock running low. Order 50 king-size and 30 twin sheet sets.", completed: false, priority: "medium", category: "Admin", dueDate: getDateStr(3), createdAt: getDateStr(-2) },
  { id: "7", title: "Inspect fire extinguishers", description: "Monthly safety inspection of all fire extinguishers on floors 1-5.", completed: true, priority: "high", category: "Maintenance", dueDate: getDateStr(-2), createdAt: getDateStr(-5) },
  { id: "8", title: "Reply to guest review", description: "Respond to Mr. Johnson's review on TripAdvisor about his stay.", completed: false, priority: "low", category: "Guest Services", dueDate: getDateStr(1), createdAt: getTodayDateStr() },
  { id: "9", title: "Replace broken lamp in Room 105", description: "Desk lamp flickering. Replace with new unit from storage.", completed: false, priority: "medium", category: "Maintenance", dueDate: getDateStr(1), createdAt: getDateStr(-1) },
  { id: "10", title: "Train new housekeeping staff", description: "Conduct orientation and room cleaning protocol training for 3 new hires.", completed: false, priority: "low", category: "Housekeeping", dueDate: getDateStr(5), createdAt: getDateStr(-1) },
  { id: "11", title: "Process refund for cancelled booking", description: "BK-1050 cancelled. Process $480 refund to guest's credit card.", completed: true, priority: "high", category: "Admin", dueDate: getDateStr(-3), createdAt: getDateStr(-4) },
  { id: "12", title: "Restock lobby coffee station", description: "Refill coffee beans, milk, sugar, and cups at lobby coffee bar.", completed: false, priority: "low", category: "Housekeeping", dueDate: getTodayDateStr(), createdAt: getTodayDateStr() },
  { id: "13", title: "Check elevator maintenance schedule", description: "Verify next scheduled maintenance date with elevator service company.", completed: true, priority: "medium", category: "Maintenance", dueDate: getDateStr(-1), createdAt: getDateStr(-3) },
  { id: "14", title: "Prepare weekly revenue report", description: "Compile payment data and generate weekly revenue summary for management.", completed: false, priority: "high", category: "Admin", dueDate: getDateStr(2), createdAt: getTodayDateStr() },
  { id: "15", title: "Replace hallway carpet runner", description: "Carpet on 3rd floor hallway showing wear. Replace with new runner.", completed: false, priority: "low", category: "Maintenance", dueDate: getDateStr(7), createdAt: getDateStr(-2) },
];

const priorityConfig: Record<Priority, { label: string; color: string; badge: "default" | "secondary" | "destructive" | "outline" }> = {
  low: { label: "Low", color: "text-blue-500", badge: "outline" },
  medium: { label: "Medium", color: "text-amber-500", badge: "secondary" },
  high: { label: "High", color: "text-red-500", badge: "destructive" },
};

const categoryColors: Record<Category, string> = {
  General: "bg-slate-500/10 border-slate-500/30",
  Housekeeping: "bg-purple-500/10 border-purple-500/30",
  Maintenance: "bg-orange-500/10 border-orange-500/30",
  "Guest Services": "bg-emerald-500/10 border-emerald-500/30",
  Admin: "bg-blue-500/10 border-blue-500/30",
};

const defaultFormState = {
  title: "",
  description: "",
  priority: "medium" as Priority,
  category: "General" as Category,
  dueDate: getTodayDateStr(),
};

function formatDate(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function isOverdue(dateStr: string) {
  return new Date(dateStr + "T00:00:00") < new Date(getTodayDateStr() + "T00:00:00");
}

export function TodoContent() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const [formOpen, setFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [formData, setFormData] = useState(defaultFormState);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingTodo, setDeletingTodo] = useState<Todo | null>(null);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const pending = todos.filter((t) => !t.completed).length;
    const overdue = todos.filter((t) => !t.completed && isOverdue(t.dueDate)).length;
    return [
      { title: "Total Tasks", value: String(total), icon: ListTodo, color: "text-blue-500" },
      { title: "Completed", value: String(completed), icon: CheckCircle2, color: "text-emerald-500" },
      { title: "Pending", value: String(pending), icon: Clock, color: "text-amber-500" },
      { title: "Overdue", value: String(overdue), icon: AlertTriangle, color: "text-red-500" },
    ];
  }, [todos]);

  const filteredTodos = useMemo(() => {
    return todos
      .filter((todo) => {
        if (priorityFilter !== "all" && todo.priority !== priorityFilter) return false;
        if (categoryFilter !== "all" && todo.category !== categoryFilter) return false;
        if (statusFilter === "active" && todo.completed) return false;
        if (statusFilter === "completed" && !todo.completed) return false;
        if (
          searchQuery &&
          !todo.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !todo.description.toLowerCase().includes(searchQuery.toLowerCase())
        )
          return false;
        return true;
      })
      .sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      });
  }, [todos, priorityFilter, categoryFilter, statusFilter, searchQuery]);

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const openAddForm = () => {
    setEditingTodo(null);
    setFormData(defaultFormState);
    setFormOpen(true);
  };

  const openEditForm = (todo: Todo) => {
    setEditingTodo(todo);
    setFormData({
      title: todo.title,
      description: todo.description,
      priority: todo.priority,
      category: todo.category,
      dueDate: todo.dueDate,
    });
    setFormOpen(true);
  };

  const openDeleteConfirm = (todo: Todo) => {
    setDeletingTodo(todo);
    setDeleteOpen(true);
  };

  const handleFormSubmit = () => {
    if (!formData.title.trim()) return;

    if (editingTodo) {
      setTodos((prev) =>
        prev.map((t) =>
          t.id === editingTodo.id
            ? {
                ...t,
                title: formData.title.trim(),
                description: formData.description.trim(),
                priority: formData.priority,
                category: formData.category,
                dueDate: formData.dueDate,
              }
            : t
        )
      );
    } else {
      const newTodo: Todo = {
        id: String(Date.now()),
        title: formData.title.trim(),
        description: formData.description.trim(),
        completed: false,
        priority: formData.priority,
        category: formData.category,
        dueDate: formData.dueDate,
        createdAt: getTodayDateStr(),
      };
      setTodos((prev) => [newTodo, ...prev]);
    }

    setFormOpen(false);
    setEditingTodo(null);
    setFormData(defaultFormState);
  };

  const handleDelete = () => {
    if (!deletingTodo) return;
    setTodos((prev) => prev.filter((t) => t.id !== deletingTodo.id));
    setDeleteOpen(false);
    setDeletingTodo(null);
  };

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">To-Do</h1>
          <p className="text-muted-foreground text-sm">
            Manage tasks, track progress, and stay organized.
          </p>
        </div>
        <Button size="sm" className="h-8 gap-1.5" onClick={openAddForm}>
          <Plus className="h-4 w-4" />
          Add Task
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
                  placeholder="Search tasks..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="min-w-[130px]">
              <Label className="text-xs">Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="min-w-[130px]">
              <Label className="text-xs">Priority</Label>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="min-w-[150px]">
              <Label className="text-xs">Category</Label>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="General">General</SelectItem>
                  <SelectItem value="Housekeeping">Housekeeping</SelectItem>
                  <SelectItem value="Maintenance">Maintenance</SelectItem>
                  <SelectItem value="Guest Services">Guest Services</SelectItem>
                  <SelectItem value="Admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Task List */}
      <div className="space-y-2">
        {filteredTodos.map((todo) => (
          <Card
            key={todo.id}
            className={cn(
              "shadow-sm transition-all",
              categoryColors[todo.category],
              todo.completed && "opacity-60"
            )}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="pt-0.5">
                  <Checkbox
                    checked={todo.completed}
                    onCheckedChange={() => toggleTodo(todo.id)}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={cn(
                        "font-medium text-sm",
                        todo.completed && "line-through text-muted-foreground"
                      )}
                    >
                      {todo.title}
                    </span>
                    <Badge variant={priorityConfig[todo.priority].badge} className="text-[10px]">
                      {priorityConfig[todo.priority].label}
                    </Badge>
                  </div>
                  {todo.description && (
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                      {todo.description}
                    </p>
                  )}
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatDate(todo.dueDate)}
                      {isOverdue(todo.dueDate) && !todo.completed && (
                        <span className="text-red-500 font-medium ml-1">Overdue</span>
                      )}
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      {todo.category}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => openEditForm(todo)}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive"
                    onClick={() => openDeleteConfirm(todo)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {filteredTodos.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No tasks match the current filters.
          </div>
        )}
      </div>

      {/* Add / Edit Task Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editingTodo ? "Edit Task" : "Add Task"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="todo-title">Title</Label>
              <Input
                id="todo-title"
                value={formData.title}
                onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. Restock minibar in Room 201"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="todo-desc">Description</Label>
              <Input
                id="todo-desc"
                value={formData.description}
                onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                placeholder="Optional description..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="todo-priority">Priority</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(val) => setFormData((p) => ({ ...p, priority: val as Priority }))}
                >
                  <SelectTrigger id="todo-priority">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="todo-category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(val) => setFormData((p) => ({ ...p, category: val as Category }))}
                >
                  <SelectTrigger id="todo-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="General">General</SelectItem>
                    <SelectItem value="Housekeeping">Housekeeping</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                    <SelectItem value="Guest Services">Guest Services</SelectItem>
                    <SelectItem value="Admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="todo-due">Due Date</Label>
              <Input
                id="todo-due"
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData((p) => ({ ...p, dueDate: e.target.value }))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleFormSubmit}>
              {editingTodo ? "Save Changes" : "Add Task"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Task</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &quot;{deletingTodo?.title}&quot;? This action cannot be undone.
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
