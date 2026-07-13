"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Inbox,
  Send,
  Star,
  Trash2,
  Archive,
  Reply,
  ReplyAll,
  Forward,
  Search,
  MoreHorizontal,
  PenSquare,
  Mail,
  MailOpen,
} from "lucide-react";

interface Email {
  id: string;
  from: { name: string; email: string; avatar: string };
  subject: string;
  preview: string;
  body: string;
  date: string;
  read: boolean;
  starred: boolean;
  folder: "inbox" | "sent" | "starred" | "trash";
}

const emails: Email[] = [
  {
    id: "e1",
    from: {
      name: "Alice Johnson",
      email: "alice@example.com",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    subject: "Reservation Confirmation — Deluxe Suite",
    preview:
      "Hi, I'd like to confirm my booking for the Deluxe Suite from July 15–18. Could you also arrange an airport pickup?",
    body: `Hi,

I'd like to confirm my booking for the Deluxe Suite from July 15–18. Could you also arrange an airport pickup?

My flight arrives at 2:30 PM on July 15. I'll be traveling with my spouse.

Looking forward to your confirmation.

Best regards,
Alice Johnson`,
    date: "2026-07-11T09:15:00",
    read: false,
    starred: true,
    folder: "inbox",
  },
  {
    id: "e2",
    from: {
      name: "Robert Chen",
      email: "robert@travelagency.com",
      avatar: "https://i.pravatar.cc/150?img=8",
    },
    subject: "Group Booking — Corporate Retreat (12 rooms)",
    preview:
      "We need to book 12 rooms for our annual corporate retreat from August 1–5. Can you provide a group rate?",
    body: `Hello,

We need to book 12 rooms for our annual corporate retreat from August 1–5. Can you provide a group rate?

The breakdown is:
- 8 Standard Double rooms
- 3 Deluxe Suite rooms
- 1 Presidential Suite

We'll also need a conference room for 50 people on August 2–3.

Please send over the pricing at your earliest convenience.

Thanks,
Robert Chen
Director of Operations, TechCorp`,
    date: "2026-07-11T08:42:00",
    read: false,
    starred: false,
    folder: "inbox",
  },
  {
    id: "e3",
    from: {
      name: "Sarah Williams",
      email: "sarah@hotelgroup.com",
      avatar: "https://i.pravatar.cc/150?img=4",
    },
    subject: "Re: Maintenance Report — Pool Area",
    preview:
      "The pool maintenance has been completed. All systems are operational and the water quality tests came back clean.",
    body: `Hi Team,

The pool maintenance has been completed. All systems are operational and the water quality tests came back clean.

The next scheduled maintenance is on July 25. I've updated the maintenance log accordingly.

Let me know if you need anything else.

Best,
Sarah Williams
Facilities Manager`,
    date: "2026-07-10T16:30:00",
    read: true,
    starred: false,
    folder: "inbox",
  },
  {
    id: "e4",
    from: {
      name: "Guest Services",
      email: "services@hotelstop.com",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    subject: "VIP Arrival — Presidential Suite",
    preview:
      "Reminder: Mr. James Morrison (celebrity guest) checking in tomorrow at 3 PM. Please prepare the welcome package.",
    body: `Team,

This is a reminder that Mr. James Morrison will be checking in tomorrow at 3 PM for a 5-night stay in the Presidential Suite.

Please ensure:
1. Welcome champagne and fruit basket in the room
2. Preferred room temperature set to 21°C
3. Allergen-free minibar stocking
4. Personalized welcome card from management
5. Complimentary spa access arranged

His assistant has confirmed dietary restrictions: no shellfish, gluten-free preferred.

Let's make this stay exceptional.

Best,
Guest Services`,
    date: "2026-07-10T14:20:00",
    read: true,
    starred: true,
    folder: "inbox",
  },
  {
    id: "e5",
    from: {
      name: "Emily Park",
      email: "emily@eventco.com",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
    subject: "Wedding Reception — July 20th",
    preview:
      "Just confirming the final guest count for the wedding reception. We're now at 120 guests. Can we add 10 more dinner plates?",
    body: `Hi,

Just confirming the final guest count for the wedding reception on July 20th. We're now at 120 guests.

Can we add 10 more dinner plates? Also, the bride has requested a change to the floral arrangement — switching from roses to peonies.

Please confirm the updated quote at your earliest convenience.

Thank you!
Emily Park`,
    date: "2026-07-10T11:05:00",
    read: true,
    starred: false,
    folder: "inbox",
  },
  {
    id: "e6",
    from: {
      name: "Tom Davis",
      email: "tom@reviewplatform.com",
      avatar: "https://i.pravatar.cc/150?img=11",
    },
    subject: "Partnership Opportunity — Guest Review System",
    preview:
      "We'd like to offer Hotel Stop Hotel a free trial of our new guest feedback and review management platform.",
    body: `Dear Hotel Stop Team,

We'd like to offer Hotel Stop Hotel a free 3-month trial of our new guest feedback and review management platform.

Our system helps hotels:
- Collect real-time guest feedback
- Manage online reviews across TripAdvisor, Google, and Booking.com
- Analyze sentiment trends
- Respond to reviews from a unified dashboard

Would you be available for a 15-minute demo next week?

Best regards,
Tom Davis
Business Development, ReviewPro`,
    date: "2026-07-09T15:45:00",
    read: true,
    starred: false,
    folder: "inbox",
  },
  {
    id: "e7",
    from: {
      name: "Front Desk",
      email: "frontdesk@hotelstop.com",
      avatar: "https://i.pravatar.cc/150?img=15",
    },
    subject: "Room 305 — Guest Complaint",
    preview:
      "Guest in Room 305 reports air conditioning issues. Maintenance has been dispatched. Follow-up needed.",
    body: `Attention,

Guest in Room 305 (Mr. Robert Chen) has reported intermittent air conditioning issues since this morning.

Actions taken:
- Maintenance dispatched at 10:15 AM
- Temporary portable AC unit provided
- Room service comp offered as apology

Please follow up with the guest to ensure satisfaction. A complimentary upgrade to a Deluxe room for their next night has been offered pending resolution.

— Front Desk`,
    date: "2026-07-09T10:30:00",
    read: true,
    starred: false,
    folder: "inbox",
  },
];

const navItems = [
  { label: "Inbox", icon: Inbox, count: 4, folder: "inbox" as const },
  { label: "Starred", icon: Star, count: 2, folder: "starred" as const },
  { label: "Sent", icon: Send, count: 0, folder: "sent" as const },
  { label: "Trash", icon: Trash2, count: 0, folder: "trash" as const },
];

export function EmailContent() {
  const [selectedFolder, setSelectedFolder] = React.useState<
    "inbox" | "starred" | "sent" | "trash"
  >("inbox");
  const [selectedEmail, setSelectedEmail] = React.useState<Email | null>(null);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [composing, setComposing] = React.useState(false);

  const filteredEmails = emails.filter((e) => {
    if (selectedFolder === "starred") return e.starred;
    if (selectedFolder === "inbox") return e.folder === "inbox";
    return e.folder === selectedFolder;
  }).filter((e) => {
    if (!searchQuery) return true;
    return (
      e.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.from.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.preview.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const unreadCount = emails.filter((e) => !e.read && e.folder === "inbox").length;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffHours < 1) return "Just now";
    if (diffHours < 24) return `${diffHours}h ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Email</h1>
          <p className="text-muted-foreground text-sm">
            {unreadCount} unread messages
          </p>
        </div>
        <Button onClick={() => { setComposing(true); setSelectedEmail(null); }}>
          <PenSquare className="mr-2 h-4 w-4" />
          Compose
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[220px_1fr] lg:grid-rows-1">
        {/* Sidebar */}
        <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setSelectedFolder(item.folder);
                setSelectedEmail(null);
                setComposing(false);
              }}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                selectedFolder === item.folder
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-muted-foreground"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
              {item.count > 0 && (
                <Badge
                  variant={selectedFolder === item.folder ? "secondary" : "outline"}
                  className="ml-auto text-[10px] px-1.5 py-0"
                >
                  {item.count}
                </Badge>
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr] min-h-[500px]">
          {/* Email List */}
          <Card className="shadow-sm overflow-hidden flex flex-col">
            <CardHeader className="p-3">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search emails..."
                  className="pl-9 h-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="p-0 flex-1 overflow-y-auto">
              <div className="divide-y">
                {filteredEmails.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <Mail className="h-8 w-8 mb-2" />
                    <p className="text-sm">No emails found</p>
                  </div>
                )}
                {filteredEmails.map((email) => (
                  <button
                    key={email.id}
                    onClick={() => {
                      setSelectedEmail(email);
                      setComposing(false);
                    }}
                    className={`w-full text-left p-3 hover:bg-accent/50 transition-colors ${
                      selectedEmail?.id === email.id ? "bg-accent" : ""
                    } ${!email.read ? "bg-primary/5" : ""}`}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar className="h-8 w-8 mt-0.5">
                        <AvatarImage src={email.from.avatar} />
                        <AvatarFallback>
                          {email.from.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-sm truncate ${
                              !email.read ? "font-semibold" : "font-medium"
                            }`}
                          >
                            {email.from.name}
                          </span>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">
                            {formatDate(email.date)}
                          </span>
                        </div>
                        <p
                          className={`text-sm truncate ${
                            !email.read ? "font-medium" : "text-muted-foreground"
                          }`}
                        >
                          {email.subject}
                        </p>
                        <p className="text-xs text-muted-foreground truncate mt-0.5">
                          {email.preview}
                        </p>
                      </div>
                      <div className="flex flex-col items-center gap-1 mt-0.5">
                        {!email.read ? (
                          <Mail className="h-3.5 w-3.5 text-primary" />
                        ) : (
                          <MailOpen className="h-3.5 w-3.5 text-muted-foreground" />
                        )}
                        {email.starred && (
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Email Viewer / Compose */}
          <Card className="shadow-sm flex flex-col">
            {composing ? (
              <>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">New Message</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3 flex-1">
                  <Input placeholder="To" className="h-9" />
                  <Input placeholder="Subject" className="h-9" />
                  <Textarea
                    placeholder="Write your message..."
                    className="flex-1 min-h-[300px] resize-none"
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setComposing(false)}>
                      Discard
                    </Button>
                    <Button>
                      <Send className="mr-2 h-4 w-4" />
                      Send
                    </Button>
                  </div>
                </CardContent>
              </>
            ) : selectedEmail ? (
              <>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={selectedEmail.from.avatar} />
                        <AvatarFallback>
                          {selectedEmail.from.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold">
                          {selectedEmail.from.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {selectedEmail.from.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Reply className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ReplyAll className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Forward className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Archive className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <Separator />
                <CardContent className="flex-1 overflow-y-auto pt-4">
                  <h2 className="text-lg font-semibold mb-1">
                    {selectedEmail.subject}
                  </h2>
                  <p className="text-xs text-muted-foreground mb-4">
                    {new Date(selectedEmail.date).toLocaleString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <div className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                    {selectedEmail.body}
                  </div>
                </CardContent>
                <Separator />
                <div className="p-4">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Reply className="mr-2 h-3.5 w-3.5" />
                      Reply
                    </Button>
                    <Button variant="outline" size="sm">
                      <ReplyAll className="mr-2 h-3.5 w-3.5" />
                      Reply All
                    </Button>
                    <Button variant="outline" size="sm">
                      <Forward className="mr-2 h-3.5 w-3.5" />
                      Forward
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Inbox className="h-12 w-12 mb-3 opacity-50" />
                <p className="text-sm font-medium">Select an email to read</p>
                <p className="text-xs mt-1">
                  Choose from {filteredEmails.length} messages
                </p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
