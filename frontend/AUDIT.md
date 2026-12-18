# Frontend UI Audit — PAF-IAST Library Management

> Audit performed 2026-09-22 prior to Park UI migration + visual overhaul.
> Scope: every file under `frontend/src/**` that affects user-visible behavior.

---

## 1. Page Inventory

| Route | Component | Purpose | Complexity | Auth |
|---|---|---|---|---|
| `/` | redirect → `/book` | Landing | Trivial | Public |
| `/login` | `LoginPage` | Admin sign-in | Medium | Public |
| `/book` | `StudentDashboard` | Public student booking flow | High | Public |
| `/student` | `StudentDashboard` (wrapped in `ProtectedRoute`) | Authenticated student view | High | Student |
| `/admin` | `AdminDashboard` (wrapped in `AdminRoute`) | Admin queue + room management | **Highest** | Admin |
| `/unauthorized` | `UnauthorizedPage` | 403 page | Trivial | Public |
| `/test-bypass` | `TestBypassPage` | Dev-only artifact | Low | None |

**Observation:** `/book` and `/student` render the same component. Effectively one route surface.

**Observation:** `RegisterPage.tsx` exists but is not wired to a route (commented out in `App.tsx`).

---

## 2. Component Inventory

### Feature components (`src/components/`)
| File | LOC | Notes |
|---|---|---|
| `AdminRoute.tsx` | 21 | Role guard — clean |
| `BookingModal.tsx` | **363** | Largest. Mixing form, mutation, dialog rendering, member management |
| `Calendar.tsx` | 173 | Hand-rolled date-fns grid. Good a11y (keyboard nav, aria labels) |
| `ErrorBoundary.tsx` | — | Top-level crash catcher |
| `ProtectedRoute.tsx` | 16 | Auth guard — clean |
| `Skeleton.tsx` | — | Loading placeholder (unused in pages today) |
| `StudentForm.tsx` | 124 | Has its own inline `<select>` — duplicates `ui/Select` |
| `SuccessDialog.tsx` | 56 | Static confirmation modal |
| `TimeSlotGrid.tsx` | 200 | Slot list. Role-aware (admin vs student click behavior) |

### UI primitives (`src/components/ui/`)
| File | Status |
|---|---|
| `Button.tsx` | Custom. Variants: primary/secondary/success/warning/danger/ghost. Sizes: sm/md/lg. Has `isLoading` + `loadingText`. |
| `Card.tsx` | Custom. CardHeader / CardContent / CardFooter / CardTitle / CardDescription. |
| `Dialog.tsx` | Radix wrapper. Used by `BookingModal`, `SuccessDialog`, `AdminDashboard`. |
| `Input.tsx` | Custom. label/error/helperText. |
| `Label.tsx` | Radix wrapper. |
| `Select.tsx` | Radix wrapper. |
| `Tabs.tsx` | Radix wrapper. |
| `DropdownMenu.tsx` | Radix wrapper (declared but **unused**). |
| `Popover.tsx` | Radix wrapper (declared but **unused**). |

---

## 3. Visual Design Audit

### Color system
- **Background:** `#f7f5e9` (warm beige) — feels dated, not SaaS
- **Primary:** `rgb(23 23 23)` near-black — too dark for an accent
- **Status colors** are ad-hoc Tailwind classes: `text-green-600`, `text-yellow-600`, `text-blue-600`, `text-red-600`. **Not derived from design tokens.**
- **Slot classes** (`.slot-active/pending/approved/expired`) use 10% opacity backgrounds — readable but inconsistent
- **No dark mode.** All tokens defined for light only.

### Typography
- Inter from Google Fonts — good
- Type scale: ad-hoc (`text-sm`, `text-lg`, `text-xl`, `text-2xl`). No scale system.
- Body copy uses `text-secondary-100/70` opacity trick everywhere — produces muddy low-contrast text

### Spacing
- `space-y-3`, `space-y-4`, `space-y-6`, `py-8`, `py-12` — used inconsistently
- Cards use `p-6` everywhere — no density variation

### Components
- Buttons: rounded-md, basic hover, no loading icon (text swap only)
- Cards: white bg + shadow-sm — flat
- Inputs: standard focus ring
- Dialogs: large `max-w-[95vw]` — almost full screen

### Layout
- **No sidebar.** Header-only layout on both dashboards.
- **No nav.** User only sees the current page.
- **No account menu.** Just logout button + name text.
- Header is identical between Student and Admin dashboards (logo + name + logout) — duplicated markup.

---

## 4. Duplication Found

| Pattern | Where | Severity |
|---|---|---|
| Header (logo + name + logout) | `StudentDashboard.tsx:66-88`, `AdminDashboard.tsx:118-145` | **High** — extract to `<Topbar>` |
| Selected-date display block | `StudentDashboard.tsx:118-123`, `AdminDashboard.tsx:158-163` | Medium |
| "Please select a date" empty state | Both dashboards | Medium |
| Loading text ("Loading available rooms...") | Both dashboards | Low |
| Stats block (totals/active/pending/approved) | `AdminDashboard.tsx:170-191` | Medium — extract to `<MetricCard>` |
| Summary box ("Total in Queue: N" / "Total Bookings: N") | `AdminDashboard.tsx:271-278`, `364-369` | Medium |
| Status color picker (`getStatusColor`) | `AdminDashboard.tsx:286-297` | Medium — extract to `<StatusBadge>` |
| Booking item card (header + content grid + members list) | `AdminDashboard.tsx:301-356`, `373-432` | **High** — extract to `<BookingCard>` |
| Semester `<select>` options | `BookingModal.tsx:222-231`, `StudentForm.tsx:96-105` | Medium — extract constant |
| Student form schema | `BookingModal.tsx:26-40`, `StudentForm.tsx:9-25` | **High** — duplicates Zod validation |
| Semester select (in StudentForm) | `StudentForm.tsx:92-105` | Medium — should use `ui/Select` |

---

## 5. Functionality (Preserved As-Is)

These MUST continue working identically:
- Admin login flow → token in localStorage → `/admin`
- JWT expiry polling every 60s
- Role-based route guarding
- `rooms.getAll()` polled every 10s
- `bookings.create()` mutation flow
- `admin.approveBooking()` / `admin.rejectBooking()` mutations
- Form validation (Zod + react-hook-form) — schemas are good
- TanStack Query caching
- `react-hot-toast` notifications
- Working-day rules (next 3 working days, no weekends)
- Queue semantics (max 5 bookings per slot)
- Mobile responsive calendar + slot grid

---

## 6. Most Important Page To Improve First

**`AdminDashboard` (currently 473 LOC, 3 tabs, calendar, queue modal with two distinct rendering modes).**

Reasons:
1. **Highest complexity** — most logic, most duplication, most visual surface
2. **Highest-value user** — admin uses this daily
3. **Most visual upgrade ROI** — cards, stats, queue items, tabs, modal all in one place
4. **Forces me to build the shared shell + reusable components** which the simpler pages will then consume

Strategy: **Foundation first, then admin dashboard, then simpler pages.**

---

## 7. Park UI Integration Plan

Per your instructions, Park UI is the primary library. Given the v4 friction, the pragmatic path is:

1. **Install `@ark-ui/react`** (the primitive state machine layer) — works with any styling
2. **Install `@park-ui/tailwind-plugin`** and try `@plugin "@park-ui/tailwind-plugin"` in CSS
3. **If `@plugin` fails**, manually port Park UI's Tailwind class strings from their recipes into our `@theme inline` token system. The recipes are public on GitHub.
4. **Park UI's color tokens** will replace our existing custom tokens — adopt their color naming so component imports "just work"

---

## 8. Refactoring Plan (Phases)

### Phase 1: Foundation
**File changes:**
- `package.json` — add `@ark-ui/react`, `@park-ui/tailwind-plugin`
- `src/index.css` — extend `@theme inline` with blue accent palette + dark mode + Park UI-style tokens
- `src/index.css` — replace `.slot-*` classes with new status-aware utilities
- `tailwind.config.js` — minor tweaks for new tokens

### Phase 2: Shared Layout
**New files:**
- `src/components/layout/AppShell.tsx` — wraps sidebar + topbar + main content area
- `src/components/layout/Sidebar.tsx` — collapsible sidebar with active-route highlight
- `src/components/layout/Topbar.tsx` — page title + user menu (avatar + dropdown)
- `src/components/layout/UserMenu.tsx` — avatar button + dropdown for logout

**File changes:**
- `src/App.tsx` — wrap protected routes in `AppShell`

### Phase 3: Reusable UI Components
**New files:**
- `src/components/ui/PageHeader.tsx` — title + subtitle + actions row
- `src/components/ui/MetricCard.tsx` — stats card (label + value + icon + trend)
- `src/components/ui/StatusBadge.tsx` — typed status badge (PENDING/APPROVED/REJECTED/ACTIVE)
- `src/components/ui/EmptyState.tsx` — icon + title + description + action
- `src/components/ui/Skeleton.tsx` — loading placeholder (extend existing)
- `src/components/ui/Section.tsx` — section header + content

### Phase 4: Login Page
**File changes:**
- `src/pages/LoginPage.tsx` — already has split-panel; refine typography, hierarchy, error state

### Phase 5: Admin Dashboard (flagship)
**File changes:**
- `src/pages/AdminDashboard.tsx` — wrap in `AppShell`, use `PageHeader`, `MetricCard`, `StatusBadge`, `EmptyState`, extract `BookingCard` component
- `src/components/AdminQueueList.tsx` — extracted from inline JSX (new)
- `src/components/BookingCard.tsx` — extracted from inline JSX (new)

### Phase 6: Student Dashboard
**File changes:**
- `src/pages/StudentDashboard.tsx` — use shared Topbar + PageHeader, unify with admin shell
- `src/components/Calendar.tsx` — visual polish only, keep logic identical

### Phase 7: Booking Modal & Forms
**File changes:**
- `src/components/BookingModal.tsx` — visual re-skin, extract member section
- `src/components/StudentForm.tsx` — remove duplicate `<select>`, use shared `ui/Select`
- `src/types/api.ts` — export `SEMESTERS` constant (new)
- `src/schemas/studentSchema.ts` — shared Zod schema (new)

### Phase 8: Polish & Verification
- Loading skeletons everywhere
- Empty states everywhere
- Focus ring audit
- Color contrast check (WCAG AA)
- Mobile responsive audit (sidebar → bottom-sheet at <768px)
- `npm run lint`, `npm run build`, `npm run test`

---

## 9. Success Criteria

1. Visual hierarchy is clear at a glance — primary action obvious
2. Sidebar + topbar shell feels like a real product (Linear/Vercel/Resend tier)
3. Color palette is restrained, blue accent, semantic status colors
4. Dark mode works (toggle in topbar)
5. `AdminDashboard` LOC drops from 473 to ~200 (extraction + composables)
6. Duplicate Zod schema unified
7. `npm run build` and `npm run lint` pass with no new errors
8. Mobile responsive — sidebar collapses, calendar scrolls, dialogs become bottom-sheet on narrow
9. All existing functionality preserved (no API changes, no behavior changes)
10. User visually approves each phase
