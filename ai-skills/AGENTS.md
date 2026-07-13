# AI Agents & Skills — Hotel Stop Hotel Dashboard

## Project Overview
A full-featured hotel management dashboard built with Next.js 16 (App Router), Tailwind CSS v4, shadcn/ui, and Recharts.

## Tech Stack
- **Framework:** Next.js 16 (App Router, Turbopack)
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Charts:** Recharts
- **Calendar:** react-day-picker + date-fns
- **Icons:** Lucide React
- **Theming:** next-themes (dark/light mode)
- **Language:** TypeScript

## Project Structure
```
hotel-app-dashboard/
├── app/
│   ├── layout.tsx              # Root layout (ThemeProvider + UserProvider)
│   ├── page.tsx                # Redirects to /dashboard
│   ├── globals.css             # shadcn/ui theme (light + dark)
│   ├── dashboard/              # Main dashboard page
│   ├── reservations/           # Reservations management
│   ├── housekeeping/           # Housekeeping management
│   ├── reviews/                # Guest reviews
│   ├── email/                  # Email inbox
│   └── ai-chat/                # AI chat assistant
├── components/
│   ├── dashboard-page-layout1/ # Shared layout (sidebar + header)
│   ├── ui/                     # shadcn/ui components
│   ├── kanban-calendar.tsx     # Reusable calendar component
│   ├── theme-provider.tsx      # next-themes provider
│   ├── theme-toggle.tsx        # Dark/light mode toggle
│   ├── user-provider.tsx       # Mock user context
│   ├── chart12.tsx             # Revenue bar chart
│   ├── chart13.tsx             # Bookings donut chart
│   ├── chart3.tsx              # Returning guests line chart
│   └── table4.tsx              # Reservation table
├── lib/
│   └── utils.ts                # cn() utility
└── ai-skills/                  # AI agent instructions
    └── AGENTS.md               # This file
```

## Conventions
- All page components follow the pattern: `page.tsx` (layout wrapper) + `*-content.tsx` (actual content)
- Pages use the shared `SidebarProvider > SidebarInset > AppHeader > Content` structure
- Mock data is hardcoded in component files (no API calls yet)
- Use `cn()` from `@/lib/utils` for conditional class merging
- All components use `"use client"` directive
- Color tokens use CSS custom properties (e.g., `var(--chart-1)`)

## Adding New Pages
1. Create `app/<page-name>/page.tsx` with SidebarProvider layout
2. Create `app/<page-name>/<page-name>-content.tsx` with page content
3. Add nav entry in `components/dashboard-page-layout1/app-sidebar.tsx`
4. Export content as named export (e.g., `export function PageNameContent()`)

## Adding New Components
1. For shadcn/ui components: `npx shadcn@latest add <component-name>`
2. For custom components: add to `components/` directory
3. Follow existing naming conventions (kebab-case files, PascalCase exports)

## Dark Mode
- Theme managed by `next-themes` via `ThemeProvider`
- Toggle via `ThemeToggle` component in header
- Use `dark:` prefix for dark mode styles
- Chart colors use CSS variables that auto-adapt to theme

## Known Issues
- Recharts v3 has stricter types — chart components may need prop type adjustments
- react-day-picker v10 removed `table` classNames key
