# Pages — PAF-IAST Library Booking

Page component dependency trees. Each entry traces ALL local imports recursively.

> **Only the Admin Dashboard is in design scope this round.** The other trees are included for context so the new admin design can stay consistent with shared primitives (Calendar, TimeSlotGrid, StatusBadge).

---

## /admin — AdminDashboard (DESIGN TARGET)

**Entry:** `frontend/src/pages/AdminDashboard.tsx`
**Route guard:** `AdminRoute` → redirects to `/unauthorized` if `user.role !== 'ADMIN'`
**Layout used:** none inline (the page renders its own header instead of using `AppShell`)

### Dependencies

- `frontend/src/lib/api.ts` — API client (`rooms`, `queue`, `admin` namespaces)
- `frontend/src/types/api.ts` — domain types (`Room`, `TimeSlot`, `Booking`, `Student`, etc.) + `TIME_SLOTS` constant
- `frontend/src/types/common.ts` — `ApiError` type
- `frontend/src/lib/utils.ts` — `cn()` class merger
- `frontend/src/contexts/AuthContext.tsx` — `useAuth()` hook → `{ user, logout }`
- `frontend/src/components/Calendar.tsx`
  - `frontend/src/components/ui/Card.tsx` (`Card`, `CardContent`)
  - `frontend/src/components/ui/Button.tsx` (default)
  - `lucide-react` (ChevronLeft, ChevronRight)
- `frontend/src/components/TimeSlotGrid.tsx`
  - `frontend/src/components/ui/Card.tsx` (`Card`, `CardContent`)
  - `frontend/src/components/ui/Button.tsx` (default)
  - `frontend/src/utils/timeFormat.ts` (`convertTo12Hour`)
  - `frontend/src/types/api.ts` (`Room`, `TimeSlot`, `TIME_SLOTS`)
- `frontend/src/components/ui/Tabs.tsx` (`Tabs`, `TabsContent`, `TabsList`, `TabsTrigger`)
- `frontend/src/components/ui/Dialog.tsx` (`Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle`)
- `lucide-react` — RefreshCw, Sun, Moon, LogOut, Check, X, Calendar as CalendarIcon, Inbox, Hash, Clock, CheckCircle2, Layers, Users, AlertCircle
- `date-fns` — `format`
- `react-hot-toast` — toast notifications

### Page composition (top → bottom)

1. **Header** (sticky, `h-14`, max-w-7xl) — inline brand block (`P` mark + "PAF-IAST / Library · Admin" + mono `Hash` user badge), refresh button (with `RefreshCw` icon, optional spinning), theme toggle (Sun/Moon), sign-out button. Backdrop blur + bg-background/80.
2. **Page title row** — `Operations` heading + `admin` heat-badge pill, sub-line "Managing bookings for [EEE, MMM d, yyyy]" (or "Select a date…"), right-aligned "polling · 10s" indicator with pulsing green dot. Border-b below.
3. **Stat strip** — `grid grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-lg overflow-hidden border border-border`:
   - Total slots · `Layers` icon
   - Available · `CalendarIcon` icon, tone `success` (emerald)
   - Pending · `Clock` icon, tone `warning` (amber)
   - Approved · `CheckCircle2` icon, tone `info` (primary/blue)
4. **Two-column workspace** — `lg:grid-cols-12 gap-6`:
   - **Left rail (`lg:col-span-4 xl:col-span-3`)** — "PICK DATE" header + `<Calendar />` in a `rounded-lg border bg-card` wrapper.
   - **Main (`lg:col-span-8 xl:col-span-9`)** — when no date selected: dashed-border empty state with `CalendarIcon`. When loading: 4-slot skeleton. Otherwise: a `rounded-lg border bg-card` wrapper containing 3 tabs (`Room 1 [N]` · `Room 2 [N]` · `Data`) and a `<TimeSlotGrid role="admin" onQueueView={handleQueueView} />` for each tab. Data tab is a "coming soon" empty state.
5. **Queue / Approved modal** — Dialog with `max-w-[min(960px,95vw)]`, header row (icon + title + mono timestamp + `StatusPill`), scrollable body. Two states:
   - **`readOnly = false`** (pending queue) — list of `BookingRow`s with **Approve (Check icon)** + **Reject (X icon)** buttons. Submit triggers `admin.approveBooking` / `admin.rejectBooking`.
   - **`readOnly = true`** (approved) — same list layout but no actions.
   - Empty states: "Queue empty" / "No approved bookings" both with `Inbox` icon.

### BookingRow composition (inside modal list)

Each card uses `border-l-2 {status-color}` accent strip. Header strip: `#01` mono index + `StatusPill` + `regNo` mono. Body: `applicant`, `semester`, `phone`, `email` in a `grid-cols-3` (pending) or `grid-cols-2` (readOnly) Field grid. Members footer: "MEMBERS · {N}" header + list of `{name} {regNo}`. Action footer (pending only): right-aligned `[Reject] [Approve]` buttons.

---

## /book and /student — StudentDashboard

**Entry:** `frontend/src/pages/StudentDashboard.tsx`
**Public at `/book`, protected at `/student`.** Same component.

### Dependencies

- `frontend/src/components/Calendar.tsx` (admin-style; used for date pick)
- `frontend/src/components/TimeSlotGrid.tsx` (`role="student"`, `onTimeSlotSelect`)
- `frontend/src/components/BookingModal.tsx` — booking form modal
- `frontend/src/components/SuccessDialog.tsx` — post-booking success modal
- `frontend/src/components/StudentForm.tsx` — applicant + member fields (used inside `BookingModal`)
- `frontend/src/components/BookingCard.tsx` — small UI for past bookings list
- `frontend/src/contexts/StudentContext.tsx` — student session
- `frontend/src/contexts/AuthContext.tsx`
- `frontend/src/lib/api.ts`
- `frontend/src/types/api.ts`
- `frontend/src/hooks/useAuthErrorHandler.ts`

### Page composition

1. Heading: `PAF-IAST Library Room Booking System`
2. Calendar (monthly grid; current day + next 2 working days clickable; weekends red/locked)
3. Room selector (1x2 blocks: `Room 1`, `Room 2`)
4. Time-slot grid (2x4 matrix; hourly 9am-5pm)
5. Booking modal (form: name, reg no, phone, email, semester + member list min 3 entries)
6. Success dialog
7. **Optional** past bookings card list

---

## /login — LoginPage

**Entry:** `frontend/src/pages/LoginPage.tsx`

Single centered card with email/reg-no + password fields, "Sign in" button, error banner. Uses `Input`, `Button` from `ui/`. Wraps in a full-page background.

---

## /unauthorized — UnauthorizedPage

**Entry:** `frontend/src/pages/UnauthorizedPage.tsx`

Centered card with icon + "You don't have access" copy + "Back to login" button.

---

## /test-bypass — TestBypassPage (DEV-ONLY)

**Entry:** `frontend/src/pages/TestBypassPage.tsx`

Two buttons: "Sign in as Student" / "Sign in as Admin". Sets tokens via Settings directly. Not in design scope.