"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Send,
  Bot,
  User,
  Sparkles,
  BedDouble,
  CalendarDays,
  Users,
  BarChart3,
  Utensils,
  Star,
  Loader2,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const suggestedPrompts = [
  {
    icon: BedDouble,
    label: "Room Availability",
    prompt: "What rooms are available for tonight?",
  },
  {
    icon: CalendarDays,
    label: "Booking Summary",
    prompt: "Show me a summary of today's check-ins and check-outs",
  },
  {
    icon: Users,
    label: "Guest Info",
    prompt: "Who are our VIP guests this week?",
  },
  {
    icon: BarChart3,
    label: "Revenue Report",
    prompt: "What's the revenue trend for this month?",
  },
  {
    icon: Utensils,
    label: "Restaurant Orders",
    prompt: "How many room service orders were placed today?",
  },
  {
    icon: Star,
    label: "Guest Reviews",
    prompt: "What's the average guest rating this month?",
  },
];

const aiResponses: Record<string, string> = {
  "What rooms are available for tonight?":
    "Here's tonight's availability (July 11, 2026):\n\n**Available Rooms:**\n• Room 104 — Standard Double — $120/night\n• Room 203 — Deluxe Room — $180/night\n• Room 302 — Ocean View — $250/night\n• Room 404 — Family Suite — $350/night\n\n**Occupied:** 82 of 96 rooms (85.4% occupancy)\n\nWould you like me to book any of these rooms or check availability for a specific date range?",
  "Show me a summary of today's check-ins and check-outs":
    "**Today's Summary — July 11, 2026**\n\n**Check-ins (14 expected):**\n• 10:00 AM — Room 108: Carlos Rivera (Deluxe Suite, 3 nights)\n• 2:00 PM — Room 401: John Doe (Deluxe Suite, 3 nights)\n• 3:00 PM — Room 215: Jane Smith (Standard Double, 2 nights)\n• 3:30 PM — Room 302: Priya Patel (Ocean View, 2 nights)\n• More arrivals through 6:00 PM...\n\n**Check-outs (8 expected):**\n• 11:00 AM — Room 305: Robert Chen ($1,890 total) ✓\n• 11:30 AM — Room 112: Lisa Wong ($720 total) ✓\n• 12:00 PM — Room 408: James Miller ($2,450 total) — Pending\n\n**Status:** All morning check-outs completed on time.",
  "Who are our VIP guests this week?":
    "**VIP Guests — Week of July 7–13, 2026:**\n\n1. **Mr. James Morrison** — Presidential Suite\n   • Staying Jul 12–17 (5 nights)\n   • Celebrity guest, gluten-free dietary needs\n   • Welcome package arranged\n\n2. **Dr. Elena Vasquez** — Presidential Suite\n   • Staying Jul 8–14 (6 nights)\n   • Repeat guest (3rd visit), prefers room 401\n   • Complimentary spa access\n\n3. **TechCorp Executive Team** — 12 rooms\n   • Arriving Aug 1–5 for corporate retreat\n   • Conference room booked Aug 2–3\n\nAll VIP rooms have been flagged for priority housekeeping and personalized turndown service.",
  "What's the revenue trend for this month?":
    "**Revenue Overview — July 2026**\n\n📊 **MTD Revenue:** $284,520\n📈 **vs. Last Month:** +8.2%\n\n**Breakdown by Source:**\n• Direct Bookings: $142,260 (50%)\n• Online (OTA): $99,582 (35%)\n• Travel Agents: $28,452 (10%)\n• Walk-ins: $14,226 (5%)\n\n**Top Earning Room Types:**\n1. Presidential Suite — $52,400 (3 nights avg)\n2. Family Suite — $38,100\n3. Ocean View — $31,200\n\n**Projected Month-End:** $340,000 (based on current booking pace)\n\nThe trend is positive — direct bookings are up 12% compared to last July.",
  "How many room service orders were placed today?":
    "**Room Service Report — July 11, 2026**\n\n🍽️ **Orders Today:** 23\n💰 **Revenue:** $1,847\n\n**Breakdown:**\n• Breakfast (7:00–10:00 AM): 8 orders — $420\n• Lunch (11:00 AM–2:00 PM): 7 orders — $630\n• Dinner (5:00–9:00 PM): 6 orders — $540\n• Late Night: 2 orders — $257\n\n**Most Ordered Items:**\n1. Caesar Salad — 6 orders\n2. Grilled Salmon — 5 orders\n3. Club Sandwich — 4 orders\n\n**Avg. Delivery Time:** 18 min (Target: 20 min) ✅\n\nDemand is up 15% compared to last Friday.",
  "What's the average guest rating this month?":
    "**Guest Reviews — July 2026**\n\n⭐ **Overall Rating:** 4.7 / 5.0\n📝 **Total Reviews:** 89\n\n**By Category:**\n• Cleanliness: 4.8 ⭐\n• Service: 4.7 ⭐\n• Amenities: 4.6 ⭐\n• Value: 4.5 ⭐\n• Location: 4.9 ⭐\n\n**Recent Highlights:**\n• \"Absolutely stunning ocean view!\" — ⭐⭐⭐⭐⭐\n• \"Best hotel breakfast I've ever had.\" — ⭐⭐⭐⭐⭐\n• \"Room could use better AC\" — ⭐⭐⭐ (Room 305, resolved)\n\n**Sentiment:** 92% positive, 6% neutral, 2% negative\n\nRating is up from 4.5 in June — the new housekeeping standards are paying off!",
};

const initialMessages: Message[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hello! I'm **Hotel Stop AI Assistant** 🏨\n\nI can help you with:\n• Room availability and bookings\n• Guest information and VIP status\n• Revenue and performance reports\n• Housekeeping and maintenance status\n• Restaurant and room service data\n• Staff scheduling and assignments\n\nHow can I help you today?",
    timestamp: new Date(),
  },
];

export function AiChatContent() {
  const [messages, setMessages] = React.useState<Message[]>(initialMessages);
  const [input, setInput] = React.useState("");
  const [isTyping, setIsTyping] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAiResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();

    // Check for exact matches in predefined responses
    for (const [key, value] of Object.entries(aiResponses)) {
      if (lower.includes(key.toLowerCase().slice(0, 15))) {
        return value;
      }
    }

    // Fuzzy keyword matching
    if (lower.includes("room") && lower.includes("available")) {
      return aiResponses["What rooms are available for tonight?"];
    }
    if (lower.includes("check-in") || lower.includes("check-out") || lower.includes("today")) {
      return aiResponses["Show me a summary of today's check-ins and check-outs"];
    }
    if (lower.includes("vip") || lower.includes("guest") || lower.includes("important")) {
      return aiResponses["Who are our VIP guests this week?"];
    }
    if (lower.includes("revenue") || lower.includes("money") || lower.includes("earn")) {
      return aiResponses["What's the revenue trend for this month?"];
    }
    if (lower.includes("room service") || lower.includes("food") || lower.includes("order") || lower.includes("restaurant")) {
      return aiResponses["How many room service orders were placed today?"];
    }
    if (lower.includes("review") || lower.includes("rating") || lower.includes("feedback")) {
      return aiResponses["What's the average guest rating this month?"];
    }
    if (lower.includes("housekeeping") || lower.includes("clean") || lower.includes("dirty")) {
      return "**Housekeeping Status — Right Now**\n\n🧹 **Rooms to Clean:** 12\n🔄 **In Progress:** 5\n✅ **Completed Today:** 38\n🔍 **Inspections Needed:** 8\n\n**Staff on Duty:**\n• Maria Garcia — 4 rooms assigned, 8 completed\n• Ana Lopez — 3 rooms assigned, 6 completed\n• Tom Chen — 3 rooms assigned, 5 completed\n\nAll high-priority checkout cleans are on track. Would you like details on any specific room?";
    }
    if (lower.includes("occupancy") || lower.includes("occupy")) {
      return "**Occupancy Report — July 11, 2026**\n\n🏨 **Current Occupancy:** 82.4% (82 of 96 rooms)\n📈 **vs. Last Week:** +5.1%\n\n**By Room Type:**\n• Standard Double: 18/24 (75%)\n• Deluxe Room: 16/18 (89%)\n• Ocean View: 14/16 (88%)\n• Family Suite: 12/14 (86%)\n• Executive: 10/12 (83%)\n• Presidential Suite: 2/2 (100%)\n\n**Tonight's Projection:** 85% occupancy expected";
    }
    if (lower.includes("staff") || lower.includes("employee")) {
      return "**Staff on Duty — Today**\n\n👥 **Total Staff:** 24\n\n**Front Desk:** 3 staff (24hr coverage)\n**Housekeeping:** 3 staff (8AM–4PM shift)\n**Maintenance:** 2 staff\n**Restaurant:** 4 staff\n**Concierge:** 1 staff\n**Management:** 1 on-site\n\n**Shift Change:** 4:00 PM (evening shift takes over)\n\nWould you like to check the schedule for a specific department?";
    }

    return `Great question! I understand you're asking about: "${userMessage}"\n\nI'd be happy to help with that. For now, I can provide detailed information about:\n\n• **Room availability** — current and upcoming\n• **Bookings** — check-ins, check-outs, reservations\n• **Guests** — VIP status, preferences, history\n• **Revenue** — daily, weekly, monthly trends\n• **Housekeeping** — room status, staff assignments\n• **Reviews** — ratings, feedback, sentiment\n• **Staff** — schedules, availability, assignments\n\nPlease try one of the suggested prompts or ask a specific question!`;
  };

  const handleSend = (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: messageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: getAiResponse(messageText),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const renderMarkdown = (text: string) => {
    // Simple markdown rendering
    return text
      .split("\n")
      .map((line, i) => {
        // Bold
        line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        // Inline code
        line = line.replace(/`(.*?)`/g, '<code class="bg-muted px-1 rounded text-xs">$1</code>');

        if (line.startsWith("• ")) {
          return `<div key="${i}" class="pl-4 before:content-['•'] before:mr-2 before:text-muted-foreground">${line.slice(2)}</div>`;
        }
        if (line.match(/^\d+\./)) {
          return `<div key="${i}" class="pl-4">${line}</div>`;
        }
        if (line === "") {
          return `<div key="${i}" class="h-2"></div>`;
        }
        return `<div key="${i}">${line}</div>`;
      })
      .join("");
  };

  return (
    <div className="flex flex-1 flex-col p-6 pt-0 h-[calc(100vh-4rem)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Assistant
          </h1>
          <p className="text-muted-foreground text-sm">
            Ask anything about your hotel operations
          </p>
        </div>
        <Badge variant="outline" className="gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Online
        </Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_280px] flex-1 min-h-0">
        {/* Chat Area */}
        <Card className="shadow-sm flex flex-col min-h-0">
          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <Avatar className="h-8 w-8 shrink-0 mt-0.5">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`max-w-[75%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  <div
                    dangerouslySetInnerHTML={{
                      __html: renderMarkdown(msg.content),
                    }}
                  />
                  <div
                    className={`text-[10px] mt-2 ${
                      msg.role === "user"
                        ? "text-primary-foreground/60"
                        : "text-muted-foreground"
                    }`}
                  >
                    {formatTime(msg.timestamp)}
                  </div>
                </div>
                {msg.role === "user" && (
                  <Avatar className="h-8 w-8 shrink-0 mt-0.5">
                    <AvatarFallback>
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3 justify-start">
                <Avatar className="h-8 w-8 shrink-0 mt-0.5">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-muted rounded-xl px-4 py-3 flex items-center gap-1.5">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Thinking...</span>
                </div>
              </div>
            )}
          </div>

          <Separator />

          {/* Input */}
          <div className="p-4">
            <div className="flex gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about rooms, guests, revenue..."
                className="flex-1 min-h-[44px] max-h-[120px] resize-none rounded-lg border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                rows={1}
              />
              <Button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                size="icon"
                className="h-[44px] w-[44px] shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Suggested Prompts Sidebar */}
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Quick Prompts
          </p>
          {suggestedPrompts.map((prompt) => (
            <button
              key={prompt.label}
              onClick={() => handleSend(prompt.prompt)}
              disabled={isTyping}
              className="flex items-start gap-3 rounded-lg border p-3 text-left hover:bg-accent/50 transition-colors disabled:opacity-50"
            >
              <div className="bg-primary/10 rounded-md p-1.5 shrink-0 mt-0.5">
                <prompt.icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">{prompt.label}</p>
                <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                  {prompt.prompt}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
