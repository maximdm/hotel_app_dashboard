# Backend Plan — Hotel Dashboard

Step-by-step guide to connect this frontend to a real backend using **Supabase** (recommended) or **Prisma + PostgreSQL**.

---

## 1. Database Schema Additions

The existing Prisma schema covers Users, Guests, Rooms, Bookings, and Housekeeping Tasks. The following tables need to be added to support all current pages.

### 1.1 Invites Table

Tracks staff invitations sent from the Settings page.

```prisma
model Invite {
  id        String   @id @default(cuid())
  email     String
  role      Role     @default(RECEPTIONIST)
  token     String   @unique
  status    InviteStatus @default(PENDING)
  sentBy    String
  sentAt    DateTime @default(now())
  expiresAt DateTime
  acceptedAt DateTime?

  sender  User   @relation(fields: [sentBy], references: [id])
  @@map("invites")
}

enum InviteStatus {
  PENDING
  ACCEPTED
  EXPIRED
  REVOKED
}
```

### 1.2 Payments Table

Currently payment data lives on the Booking model. A separate table enables proper transaction tracking.

```prisma
model Payment {
  id            String        @id @default(cuid())
  transactionId String        @unique
  amount        Float
  status        PaymentStatus @default(COMPLETED)
  method        PaymentMethod @default(CREDIT_CARD)
  description   String?
  date          DateTime      @default(now())
  createdAt     DateTime      @default(now())

  booking Booking @relation(fields: [bookingId], references: [id])
  bookingId String

  @@map("payments")
}

enum PaymentStatus {
  COMPLETED
  PENDING
  FAILED
  REFUNDED
}
```

### 1.3 To-Do Table

```prisma
model Todo {
  id          String   @id @default(cuid())
  title       String
  description String?
  completed   Boolean  @default(false)
  priority    TodoPriority @default(MEDIUM)
  category    String   @default("General")
  dueDate     DateTime
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  assignee User?
  assigneeId String?

  @@map("todos")
}

enum TodoPriority {
  LOW
  MEDIUM
  HIGH
}
```

### 1.4 Sticky Notes Table

```prisma
model StickyNote {
  id        String   @id @default(cuid())
  title     String
  content   String?
  color     String   @default("yellow")
  pinned    Boolean  @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  author   User?
  authorId String?

  @@map("sticky_notes")
}
```

### 1.5 Settings Table

Stores hotel profile and notification preferences as key-value pairs.

```prisma
model Setting {
  id    String @id @default(cuid())
  key   String @unique
  value String

  @@map("settings")
}
```

### 1.6 Notifications Table

```prisma
model Notification {
  id        String   @id @default(cuid())
  title     String
  message   String
  type      String
  read      Boolean  @default(false)
  createdAt DateTime @default(now())

  recipient   User   @relation(fields: [recipientId], references: [id])
  recipientId String

  @@map("notifications")
}
```

---

## 2. Supabase Setup (Recommended Path)

### Step 1 — Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Choose organization, set project name `grand-horizon`
4. Set a strong database password
5. Choose the region closest to your users
6. Wait for project to be provisioned (~2 minutes)

### Step 2 — Run the Schema

1. In the Supabase dashboard, go to **SQL Editor**
2. Create a migration file or paste the full Prisma schema as raw SQL
3. Alternatively, use the Supabase CLI:

```bash
# Install Supabase CLI
npm install -g supabase

# Initialize in your project
supabase init

# Link to your remote project
supabase link --project-ref <your-project-ref>

# Push the schema
supabase db push
```

4. Or generate SQL from Prisma and paste it:

```bash
npx prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script > supabase/migrations/001_initial.sql
```

### Step 3 — Enable Auth

1. In Supabase dashboard, go to **Authentication > Providers**
2. Enable **Email** (enabled by default)
3. Optionally enable Google, GitHub, or other OAuth providers
4. Under **Auth > Settings**, configure:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/api/auth/callback`

### Step 4 — Create RLS Policies

Row Level Security controls who can read/write what. Create policies for each table:

```sql
-- Users: only admins can modify, everyone can read active users
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view active users"
  ON users FOR SELECT
  USING (active = true);

CREATE POLICY "Admins can manage users"
  ON users FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role = 'ADMIN'
    )
  );

-- Guests: receptionists and above can manage
ALTER TABLE guests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff can manage guests"
  ON guests FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role IN ('ADMIN', 'MANAGER', 'RECEPTIONIST')
    )
  );

-- Rooms: everyone can read, managers+ can write
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view rooms"
  ON rooms FOR SELECT USING (true);

CREATE POLICY "Managers can manage rooms"
  ON rooms FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role IN ('ADMIN', 'MANAGER')
    )
  );

-- Bookings: receptionists+ can manage
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff can manage bookings"
  ON bookings FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role IN ('ADMIN', 'MANAGER', 'RECEPTIONIST')
    )
  );

-- Payments: managers+ can view, admins can manage
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Managers can view payments"
  ON payments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role IN ('ADMIN', 'MANAGER')
    )
  );

-- Todos: everyone can view, creators can manage their own
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff can view todos"
  ON todos FOR SELECT USING (true);

CREATE POLICY "Staff can create todos"
  ON todos FOR INSERT WITH CHECK (auth.uid() = assignee_id OR assignee_id IS NULL);

CREATE POLICY "Users can update own todos"
  ON todos FOR UPDATE
  USING (auth.uid() = assignee_id OR assignee_id IS NULL);

-- Sticky Notes: everyone can view, authors can manage their own
ALTER TABLE sticky_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff can view notes"
  ON sticky_notes FOR SELECT USING (true);

CREATE POLICY "Staff can create notes"
  ON sticky_notes FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can manage own notes"
  ON sticky_notes FOR ALL
  USING (auth.uid() = author_id);

-- Invites: admins only
ALTER TABLE invites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage invites"
  ON invites FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role = 'ADMIN'
    )
  );

-- Notifications: users can see their own
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own notifications"
  ON notifications FOR ALL
  USING (auth.uid() = recipient_id);
```

### Step 5 — Get API Keys

1. Go to **Settings > API** in Supabase dashboard
2. Copy:
   - `Project URL` (e.g., `https://xxxx.supabase.co`)
   - `anon public` key
   - `service_role` key (keep secret, server-side only)

### Step 6 — Install Dependencies

```bash
npm install @supabase/supabase-js @supabase/ssr
```

### Step 7 — Create Supabase Client

```
lib/
  supabase/
    client.ts        # Browser client
    server.ts        # Server client (for Server Components/Actions)
    middleware.ts    # Auth middleware helper
```

**`lib/supabase/client.ts`**

```typescript
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

**`lib/supabase/server.ts`**

```typescript
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Called from Server Component — ignore
          }
        },
      },
    }
  );
}
```

---

## 3. Authentication

### Step 1 — Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### Step 2 — Auth Middleware

Create `middleware.ts` in the project root to protect all routes:

```typescript
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
```

**`lib/supabase/middleware.ts`**

```typescript
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Redirect unauthenticated users to login
  if (
    !user &&
    !request.nextUrl.pathname.startsWith("/login") &&
    !request.nextUrl.pathname.startsWith("/auth")
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
```

### Step 3 — Login Page

Create `app/login/page.tsx` with email + password form:

```typescript
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setError(error.message);
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  };

  return (
    <form onSubmit={handleLogin}>
      {/* email input, password input, submit button, error display */}
    </form>
  );
}
```

### Step 4 — Sign Up via Invite

When a user clicks an invite link:

```typescript
// app/auth/confirm/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const token = searchParams.get("token");
  const supabase = await createClient();

  // Look up the invite
  const { data: invite } = await supabase
    .from("invites")
    .select("*")
    .eq("token", token)
    .eq("status", "PENDING")
    .single();

  if (!invite || new Date(invite.expiresAt) < new Date()) {
    return NextResponse.redirect(`${origin}/login?error=invalid邀请`);
  }

  // Redirect to sign-up page with invite data
  return NextResponse.redirect(
    `${origin}/auth/signup?token=${token}&email=${invite.email}&role=${invite.role}`
  );
}
```

### Step 5 — Role-Based Access Control

Create a helper to check roles in Server Components and API routes:

```typescript
// lib/auth.ts
import { createClient } from "@/lib/supabase/server";

const ROLE_HIERARCHY: Record<string, number> = {
  ADMIN: 4,
  MANAGER: 3,
  RECEPTIONIST: 2,
  HOUSEKEEPER: 1,
};

export async function getUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

  return profile;
}

export async function requireRole(minRole: string) {
  const user = await getUser();
  if (!user) throw new Error("Not authenticated");
  if (ROLE_HIERARCHY[user.role] < ROLE_HIERARCHY[minRole]) {
    throw new Error("Insufficient permissions");
  }
  return user;
}
```

---

## 4. API Routes (Next.js Route Handlers)

Create these under `app/api/`:

### Step 1 — Auth Routes

```
app/api/auth/callback/route.ts    # OAuth callback handler
app/api/auth/logout/route.ts      # Sign out
```

### Step 2 — CRUD Routes Per Resource

Each resource gets standard CRUD:

```
app/api/rooms/route.ts            # GET (list), POST (create)
app/api/rooms/[id]/route.ts       # GET (one), PATCH (update), DELETE

app/api/guests/route.ts
app/api/guests/[id]/route.ts

app/api/bookings/route.ts
app/api/bookings/[id]/route.ts

app/api/payments/route.ts
app/api/payments/[id]/route.ts

app/api/housekeeping/route.ts
app/api/housekeeping/[id]/route.ts

app/api/todos/route.ts
app/api/todos/[id]/route.ts

app/api/sticky-notes/route.ts
app/api/sticky-notes/[id]/route.ts

app/api/staff/route.ts            # GET (list users), POST (invite)
app/api/staff/[id]/route.ts       # PATCH (update role/status), DELETE

app/api/invites/route.ts          # GET (list), POST (send invite)
app/api/invites/[id]/route.ts     # DELETE (revoke)

app/api/notifications/route.ts    # GET (user notifications), PATCH (mark read)

app/api/settings/route.ts         # GET (all settings), PUT (update settings)
```

### Step 3 — Example Route (Rooms)

```typescript
// app/api/rooms/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireRole } from "@/lib/auth";

export async function GET() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .order("floor");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  await requireRole("MANAGER");
  const body = await request.json();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("rooms")
    .insert(body)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data, { status: 201 });
}
```

---

## 5. Frontend Integration Steps

Replace hardcoded data with real API calls, one page at a time:

### Step 1 — Create a Data Fetching Pattern

```typescript
// lib/api.ts
async function fetchAPI(url: string, options?: RequestInit) {
  const res = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export const api = {
  rooms: {
    list: () => fetchAPI("/api/rooms"),
    get: (id: string) => fetchAPI(`/api/rooms/${id}`),
    create: (data: any) => fetchAPI("/api/rooms", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) => fetchAPI(`/api/rooms/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    delete: (id: string) => fetchAPI(`/api/rooms/${id}`, { method: "DELETE" }),
  },
  bookings: { /* same pattern */ },
  guests: { /* same pattern */ },
  payments: { /* same pattern */ },
  todos: { /* same pattern */ },
  stickyNotes: { /* same pattern */ },
  staff: { /* same pattern */ },
  invites: { /* same pattern */ },
  settings: {
    get: () => fetchAPI("/api/settings"),
    update: (data: any) => fetchAPI("/api/settings", { method: "PUT", body: JSON.stringify(data) }),
  },
};
```

### Step 2 — Migration Order

Do one page at a time. Suggested order:

| Priority | Page | Effort | Notes |
|----------|------|--------|-------|
| 1 | Login | Small | Foundation — blocks everything else |
| 2 | Dashboard | Medium | Pull stats from multiple tables |
| 3 | Rooms | Medium | CRUD + status management |
| 4 | Bookings | Medium | CRUD + guest/room relations |
| 5 | Guests | Small | Simple CRUD |
| 6 | Payments | Small | Read-only from bookings + payments table |
| 7 | Housekeeping | Medium | Task assignment + status updates |
| 8 | To-Do | Small | Simple CRUD with auth |
| 9 | Sticky Notes | Small | Simple CRUD with auth |
| 10 | Settings | Medium | Staff management + invites |
| 11 | Analytics | Medium | Aggregation queries |
| 12 | Notifications | Medium | Real-time subscriptions |
| 13 | AI Chat | Large | External API integration |

### Step 3 — Replace Hardcoded Data

In each `*-content.tsx` file:

1. Remove the hardcoded `initial*` array
2. Add `useEffect` + `useState` to fetch from API on mount
3. Replace `setRooms(prev => ...)` calls with API calls
4. Add loading and error states

Example transformation:

```typescript
// Before (hardcoded)
const initialRooms: Room[] = [ ... ];
export function RoomsContent() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  ...
}

// After (API)
export function RoomsContent() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.rooms.list().then(setRooms).finally(() => setLoading(false));
  }, []);

  const handleAdd = async (data: any) => {
    const newRoom = await api.rooms.create(data);
    setRooms(prev => [...prev, newRoom]);
  };
  ...
}
```

---

## 6. Real-Time Features (Optional)

Supabase supports real-time subscriptions. Use for:

- **Room status changes** — housekeeping updates reflect instantly on dashboard
- **New bookings** — front desk sees incoming reservations in real-time
- **Notifications** — push notifications to relevant staff
- **Payment status** — pending payments update when processed

```typescript
// Example: subscribe to room changes
const supabase = createClient();

const channel = supabase
  .channel("rooms-changes")
  .on(
    "postgres_changes",
    { event: "*", schema: "public", table: "rooms" },
    (payload) => {
      if (payload.eventType === "UPDATE") {
        setRooms(prev =>
          prev.map(r => r.id === payload.new.id ? payload.new : r)
        );
      }
    }
  )
  .subscribe();

// Cleanup on unmount
return () => supabase.removeChannel(channel);
```

---

## 7. Email Invites (Optional)

Use Supabase Edge Functions or a service like Resend to send invite emails:

```typescript
// supabase/functions/send-invite/index.ts
import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

serve(async (req) => {
  const { email, role, token } = await req.json();
  const inviteUrl = `https://yourapp.com/auth/confirm?token=${token}`;

  // Send email via Resend, SendGrid, or similar
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}` },
    body: JSON.stringify({
      from: "Hotel Stop <invites@hotelstop.com>",
      to: email,
      subject: "You're invited to join Hotel Stop Hotel Dashboard",
      html: `<p>Click <a href="${inviteUrl}">here</a> to create your account.</p>`,
    }),
  });

  return new Response(JSON.stringify({ success: true }));
});
```

---

## 8. Deployment Checklist

- [ ] Create Supabase project and run migrations
- [ ] Enable auth providers (Email + optional OAuth)
- [ ] Configure RLS policies
- [ ] Set environment variables in Vercel/hosting platform
- [ ] Create login page
- [ ] Add auth middleware
- [ ] Build API routes (start with rooms)
- [ ] Replace hardcoded data page by page
- [ ] Test role-based access per page
- [ ] Add real-time subscriptions for live updates
- [ ] Set up email invites (optional)
- [ ] Enable Supabase backups
- [ ] Add rate limiting on API routes
- [ ] Set up error monitoring (Sentry)

---

## Summary

| Component | Tech | Purpose |
|-----------|------|---------|
| Database | Supabase (PostgreSQL) | All data storage |
| Auth | Supabase Auth | Login, signup, JWT sessions |
| API | Next.js Route Handlers | CRUD endpoints |
| Real-time | Supabase Realtime | Live room/booking updates |
| Email | Resend / SendGrid | Invite emails |
| Hosting | Vercel | Frontend + API routes |
