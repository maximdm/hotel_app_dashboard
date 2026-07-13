"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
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
  DialogDescription,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Settings2,
  Building2,
  Bell,
  Users,
  Send,
  Plus,
  Trash2,
  UserPlus,
  Mail,
  Shield,
  Eye,
  CheckCircle2,
  XCircle,
  Copy,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Role = "ADMIN" | "MANAGER" | "RECEPTIONIST" | "HOUSEKEEPER";

interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  active: boolean;
  lastActive: string;
}

interface Invite {
  id: string;
  email: string;
  role: Role;
  status: "pending" | "accepted" | "expired";
  sentAt: string;
  expiresAt: string;
}

const roleBadge: Record<Role, "default" | "secondary" | "destructive" | "outline"> = {
  ADMIN: "destructive",
  MANAGER: "default",
  RECEPTIONIST: "secondary",
  HOUSEKEEPER: "outline",
};

const roleLabels: Record<Role, string> = {
  ADMIN: "Admin",
  MANAGER: "Manager",
  RECEPTIONIST: "Receptionist",
  HOUSEKEEPER: "Housekeeper",
};

function getDateStr(daysOffset: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

function getTodayDateStr() {
  return new Date().toISOString().split("T")[0];
}

function formatDateTime(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const initialStaff: StaffMember[] = [
  { id: "1", name: "Maxim Bartos", email: "maxim@hotelstop.com", role: "ADMIN", avatar: "https://i.pravatar.cc/150?img=12", active: true, lastActive: getTodayDateStr() },
  { id: "2", name: "Sarah Chen", email: "sarah@hotelstop.com", role: "MANAGER", avatar: "https://i.pravatar.cc/150?img=4", active: true, lastActive: getTodayDateStr() },
  { id: "3", name: "David Kim", email: "david@hotelstop.com", role: "RECEPTIONIST", avatar: "https://i.pravatar.cc/150?img=3", active: true, lastActive: getDateStr(-1) },
  { id: "4", name: "Maria Garcia", email: "maria@hotelstop.com", role: "HOUSEKEEPER", avatar: "https://i.pravatar.cc/150?img=5", active: true, lastActive: getTodayDateStr() },
  { id: "5", name: "James Wilson", email: "james@hotelstop.com", role: "HOUSEKEEPER", avatar: "https://i.pravatar.cc/150?img=8", active: false, lastActive: getDateStr(-7) },
];

const initialInvites: Invite[] = [
  { id: "inv1", email: "alex.johnson@email.com", role: "RECEPTIONIST", status: "pending", sentAt: getDateStr(-1), expiresAt: getDateStr(6) },
  { id: "inv2", email: "emma.lopez@email.com", role: "HOUSEKEEPER", status: "accepted", sentAt: getDateStr(-5), expiresAt: getDateStr(2) },
  { id: "inv3", email: "chris.taylor@email.com", role: "MANAGER", status: "expired", sentAt: getDateStr(-10), expiresAt: getDateStr(-3) },
];

const defaultInviteState = {
  email: "",
  role: "RECEPTIONIST" as Role,
};

export function SettingsContent() {
  const [staff, setStaff] = useState<StaffMember[]>(initialStaff);
  const [invites, setInvites] = useState<Invite[]>(initialInvites);

  // Hotel profile state
  const [hotelName, setHotelName] = useState("Hotel Stop Hotel");
  const [hotelAddress, setHotelAddress] = useState("123 Ocean Boulevard, Miami Beach, FL 33139");
  const [hotelPhone, setHotelPhone] = useState("+1 (305) 555-0100");
  const [hotelEmail, setHotelEmail] = useState("info@hotelstop.com");
  const [hotelWebsite, setHotelWebsite] = useState("https://hotelstop.com");
  const [hotelDescription, setHotelDescription] = useState(
    "A luxury beachfront hotel offering world-class amenities, stunning ocean views, and exceptional service in the heart of Miami Beach."
  );
  const [profileSaved, setProfileSaved] = useState(false);

  // Notification preferences
  const [notifBooking, setNotifBooking] = useState(true);
  const [notifCheckin, setNotifCheckin] = useState(true);
  const [notifCheckout, setNotifCheckout] = useState(true);
  const [notifPayment, setNotifPayment] = useState(true);
  const [notifMaintenance, setNotifMaintenance] = useState(false);
  const [notifGuestReview, setNotifGuestReview] = useState(true);
  const [notifLowStock, setNotifLowStock] = useState(false);
  const [notifDailyReport, setNotifDailyReport] = useState(true);
  const [notifSaved, setNotifSaved] = useState(false);

  // Invite dialog
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteForm, setInviteForm] = useState(defaultInviteState);
  const [inviteSent, setInviteSent] = useState(false);

  // Delete staff dialog
  const [deleteStaffOpen, setDeleteStaffOpen] = useState(false);
  const [deletingStaff, setDeletingStaff] = useState<StaffMember | null>(null);

  // Revoke invite dialog
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [revokingInvite, setRevokingInvite] = useState<Invite | null>(null);

  const handleSaveProfile = () => {
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const handleSaveNotifications = () => {
    setNotifSaved(true);
    setTimeout(() => setNotifSaved(false), 2000);
  };

  const handleSendInvite = () => {
    if (!inviteForm.email.trim()) return;

    const newInvite: Invite = {
      id: String(Date.now()),
      email: inviteForm.email.trim(),
      role: inviteForm.role,
      status: "pending",
      sentAt: getTodayDateStr(),
      expiresAt: getDateStr(7),
    };
    setInvites((prev) => [newInvite, ...prev]);
    setInviteSent(true);
    setTimeout(() => {
      setInviteSent(false);
      setInviteOpen(false);
      setInviteForm(defaultInviteState);
    }, 1500);
  };

  const handleRemoveStaff = () => {
    if (!deletingStaff) return;
    setStaff((prev) => prev.filter((s) => s.id !== deletingStaff.id));
    setDeleteStaffOpen(false);
    setDeletingStaff(null);
  };

  const handleRevokeInvite = () => {
    if (!revokingInvite) return;
    setInvites((prev) => prev.filter((i) => i.id !== revokingInvite.id));
    setRevokeOpen(false);
    setRevokingInvite(null);
  };

  const handleToggleActive = (id: string) => {
    setStaff((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground text-sm">
          Manage hotel profile, notifications, staff, and invitations.
        </p>
      </div>

      {/* Hotel Profile */}
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-muted-foreground" />
            <CardTitle>Hotel Profile</CardTitle>
          </div>
          <CardDescription>
            Basic information about your hotel. This appears on receipts and guest communications.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="hotel-name">Hotel Name</Label>
              <Input
                id="hotel-name"
                value={hotelName}
                onChange={(e) => setHotelName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="hotel-email">Contact Email</Label>
              <Input
                id="hotel-email"
                type="email"
                value={hotelEmail}
                onChange={(e) => setHotelEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="hotel-address">Address</Label>
            <Input
              id="hotel-address"
              value={hotelAddress}
              onChange={(e) => setHotelAddress(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="hotel-phone">Phone</Label>
              <Input
                id="hotel-phone"
                value={hotelPhone}
                onChange={(e) => setHotelPhone(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="hotel-website">Website</Label>
              <Input
                id="hotel-website"
                value={hotelWebsite}
                onChange={(e) => setHotelWebsite(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="hotel-desc">Description</Label>
            <Textarea
              id="hotel-desc"
              value={hotelDescription}
              onChange={(e) => setHotelDescription(e.target.value)}
              rows={3}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" onClick={handleSaveProfile}>
              Save Changes
            </Button>
            {profileSaved && (
              <span className="text-sm text-emerald-500 flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" />
                Saved
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <CardTitle>Notification Preferences</CardTitle>
          </div>
          <CardDescription>
            Choose which notifications you want to receive.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-1">
          {[
            { label: "New Bookings", desc: "When a new reservation is created", checked: notifBooking, onChange: setNotifBooking },
            { label: "Check-in Alerts", desc: "When a guest checks in", checked: notifCheckin, onChange: setNotifCheckin },
            { label: "Check-out Alerts", desc: "When a guest checks out", checked: notifCheckout, onChange: setNotifCheckout },
            { label: "Payment Notifications", desc: "When a payment is received or fails", checked: notifPayment, onChange: setNotifPayment },
            { label: "Maintenance Requests", desc: "When a maintenance task is reported", checked: notifMaintenance, onChange: setNotifMaintenance },
            { label: "Guest Reviews", desc: "When a guest leaves a review", checked: notifGuestReview, onChange: setNotifGuestReview },
            { label: "Low Stock Alerts", desc: "When supplies run low", checked: notifLowStock, onChange: setNotifLowStock },
            { label: "Daily Reports", desc: "Receive daily revenue and occupancy summary", checked: notifDailyReport, onChange: setNotifDailyReport },
          ].map((item, i) => (
            <div key={item.label}>
              <div className="flex items-center justify-between py-3">
                <div className="space-y-0.5">
                  <div className="text-sm font-medium">{item.label}</div>
                  <div className="text-xs text-muted-foreground">{item.desc}</div>
                </div>
                <Switch checked={item.checked} onCheckedChange={item.onChange} />
              </div>
              {i < 7 && <Separator />}
            </div>
          ))}
          <div className="pt-4 flex items-center gap-2">
            <Button size="sm" onClick={handleSaveNotifications}>
              Save Preferences
            </Button>
            {notifSaved && (
              <span className="text-sm text-emerald-500 flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" />
                Saved
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Staff Management */}
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <div>
                <CardTitle>Staff Management</CardTitle>
                <CardDescription className="mt-1">
                  Manage staff accounts and access permissions.
                </CardDescription>
              </div>
            </div>
            <Button size="sm" className="h-8 gap-1.5" onClick={() => setInviteOpen(true)}>
              <UserPlus className="h-4 w-4" />
              Invite Staff
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Staff Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {staff.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback className="text-xs">
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium text-sm">{member.name}</span>
                        <span className="text-xs text-muted-foreground">{member.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={roleBadge[member.role]}>
                      {roleLabels[member.role]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={member.active}
                        onCheckedChange={() => handleToggleActive(member.id)}
                      />
                      <span className="text-xs text-muted-foreground">
                        {member.active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {formatDateTime(member.lastActive)}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => {
                        setDeletingStaff(member);
                        setDeleteStaffOpen(true);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Pending Invites */}
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Send className="h-5 w-5 text-muted-foreground" />
            <div>
              <CardTitle>Invitations</CardTitle>
              <CardDescription className="mt-1">
                Track and manage sent invitations.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {invites.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Sent</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invites.map((invite) => (
                  <TableRow key={invite.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{invite.email}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={roleBadge[invite.role]}>
                        {roleLabels[invite.role]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          invite.status === "accepted"
                            ? "default"
                            : invite.status === "pending"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {invite.status === "pending" && <Clock className="h-3 w-3 mr-1" />}
                        {invite.status === "accepted" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                        {invite.status === "expired" && <XCircle className="h-3 w-3 mr-1" />}
                        {invite.status.charAt(0).toUpperCase() + invite.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {formatDateTime(invite.sentAt)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {formatDateTime(invite.expiresAt)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      {invite.status === "pending" && (
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            title="Copy invite link"
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => {
                              setRevokingInvite(invite);
                              setRevokeOpen(true);
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No pending invitations.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Invite Staff Dialog */}
      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Invite Staff Member</DialogTitle>
            <DialogDescription>
              Send an invitation to join the hotel dashboard. They will receive an email with a link to create their account.
            </DialogDescription>
          </DialogHeader>
          {inviteSent ? (
            <div className="py-8 text-center space-y-2">
              <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" />
              <div className="font-medium">Invitation Sent!</div>
              <div className="text-sm text-muted-foreground">
                An email has been sent to {inviteForm.email}
              </div>
            </div>
          ) : (
            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label htmlFor="invite-email">Email Address</Label>
                <Input
                  id="invite-email"
                  type="email"
                  value={inviteForm.email}
                  onChange={(e) => setInviteForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="colleague@example.com"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="invite-role">Role</Label>
                <Select
                  value={inviteForm.role}
                  onValueChange={(val) => setInviteForm((p) => ({ ...p, role: val as Role }))}
                >
                  <SelectTrigger id="invite-role">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ADMIN">
                      <div className="flex items-center gap-2">
                        <Shield className="h-3.5 w-3.5" />
                        Admin
                      </div>
                    </SelectItem>
                    <SelectItem value="MANAGER">
                      <div className="flex items-center gap-2">
                        <Shield className="h-3.5 w-3.5" />
                        Manager
                      </div>
                    </SelectItem>
                    <SelectItem value="RECEPTIONIST">
                      <div className="flex items-center gap-2">
                        <Eye className="h-3.5 w-3.5" />
                        Receptionist
                      </div>
                    </SelectItem>
                    <SelectItem value="HOUSEKEEPER">
                      <div className="flex items-center gap-2">
                        <Eye className="h-3.5 w-3.5" />
                        Housekeeper
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="rounded-lg border bg-muted/50 p-3 text-xs text-muted-foreground">
                <div className="font-medium text-foreground mb-1">Role Permissions</div>
                {inviteForm.role === "ADMIN" && "Full access to all features including staff management, settings, and billing."}
                {inviteForm.role === "MANAGER" && "Access to bookings, rooms, payments, analytics, and staff oversight."}
                {inviteForm.role === "RECEPTIONIST" && "Access to bookings, check-in/out, guest management, and room status."}
                {inviteForm.role === "HOUSEKEEPER" && "Access to housekeeping tasks, room status updates, and task reporting."}
              </div>
            </div>
          )}
          {!inviteSent && (
            <DialogFooter>
              <Button variant="outline" onClick={() => setInviteOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSendInvite} disabled={!inviteForm.email.trim()}>
                <Send className="h-4 w-4 mr-1.5" />
                Send Invite
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Staff Dialog */}
      <AlertDialog open={deleteStaffOpen} onOpenChange={setDeleteStaffOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove Staff Member</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove {deletingStaff?.name}? They will lose access to the dashboard.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRemoveStaff}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Revoke Invite Dialog */}
      <AlertDialog open={revokeOpen} onOpenChange={setRevokeOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Revoke Invitation</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to revoke the invitation sent to {revokingInvite?.email}? The link will no longer work.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRevokeInvite}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Revoke
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
