# Extractable Components — PAF-IAST Library Booking

Components that should be extracted as reusable Superdesign `DraftComponent` entities so the same shell appears consistently across admin / student / future pages.

> **Skip Step 2.5 (component extraction) for this round.** Only the admin dashboard is in scope, and it's a single page. The list below is provided so future iterations (student dashboard, login, etc.) can reuse the same shell.

---

## Layout Components (appear on most pages)

### AppShell

- **Source:** `frontend/src/components/layout/AppShell.tsx`
- **Category:** layout
- **Description:** Root page wrapper — collapsible desktop sidebar, mobile sidebar drawer, mobile top bar, Topbar, page body.
- **Extractable props:**
  - `onRefresh` (`() => void | undefined`)
  - `refreshing` (`boolean | undefined`)
- **Hardcoded:** Initial sidebar collapsed state (`useState(false)`), child structure (Sidebar, Topbar, mobile overlay, main content slot).

### Sidebar

- **Source:** `frontend/src/components/layout/Sidebar.tsx`
- **Category:** layout
- **Description:** Vertical left nav with brand block, nav sections, collapse toggle. Reads active state from `react-router-dom` `useLocation`.
- **Extractable props:**
  - `collapsed` (`boolean`)
  - `onToggle` (`() => void`)
- **Hardcoded:** The `sections` array (`Workspace` → `Overview`, `Calendar`, `Audit`), all icon names, brand text (`PAF-IAST` / `Library Admin`), all CSS.

### Topbar

- **Source:** `frontend/src/components/layout/Topbar.tsx`
- **Category:** layout
- **Description:** Sticky top bar with refresh + theme toggle + UserMenu. Manages light/dark theme via localStorage + `prefers-color-scheme`.
- **Extractable props:**
  - `onRefresh` (`(() => void) | undefined`)
  - `refreshing` (`boolean`)
- **Hardcoded:** localStorage key `pafiast-theme`, all CSS, theme default.

### UserMenu

- **Source:** `frontend/src/components/layout/UserMenu.tsx`
- **Category:** layout
- **Description:** Avatar button with Radix DropdownMenu containing profile (disabled) + sign out. Reads `user` from `AuthContext`.
- **Extractable props:**
  - `collapsed` (`boolean`)
- **Hardcoded:** All menu items, the sign-out handler, initials calculation (last 2 alphanumeric chars of `registrationNo`).

---

## Basic Components (used across pages)

### Calendar

- **Source:** `frontend/src/components/Calendar.tsx`
- **Category:** basic (but used in two pages — high reuse)
- **Description:** Monthly calendar grid. Clickable logic: current day + next 2 working days. Weekends disabled (red), past dates disabled.
- **Extractable props:**
  - `selectedDate` (`Date | null`)
  - `onDateSelect` (`(date: Date) => void`)
- **Hardcoded:** The `getNextWorkingDays(3)` logic, weekday labels (`Sun..Sat`), the legend at the bottom.

### TimeSlotGrid

- **Source:** `frontend/src/components/TimeSlotGrid.tsx`
- **Category:** basic (used in both student + admin)
- **Description:** Renders 8 hourly time slots in a 2-col grid, color-coded by status. Behavior branches on `role` (`student` vs `admin`).
- **Extractable props:**
  - `rooms` (`Room[]`)
  - `selectedRoom` (`number | null`)
  - `onRoomSelect` (`((n: number) => void) | undefined`)
  - `selectedTimeSlot` (`{ roomId: string; timeSlot: TimeSlot } | undefined`)
  - `onTimeSlotSelect` (`((roomId, timeSlot) => void) | undefined`)
  - `role` (`'student' | 'admin'`)
  - `onQueueView` (`((roomId, timeSlot) => void) | undefined`)
- **Hardcoded:** The status color/text mapping, the 2-column grid, the time-slot labels.

### StatusBadge

- **Source:** `frontend/src/components/ui/StatusBadge.tsx`
- **Category:** basic
- **Description:** Pill badge with leading dot + label. Maps `StatusVariant` → colors and default label.
- **Extractable props:**
  - `variant` (`StatusVariant`)
  - `label` (`string | undefined`)
- **Hardcoded:** Default labels per variant.

### MetricCard

- **Source:** `frontend/src/components/ui/MetricCard.tsx`
- **Category:** basic
- **Description:** KPI card with label, value, hint, optional icon. Tone tints the icon wrap.
- **Extractable props:**
  - `label`, `value`, `hint`, `icon`, `tone`, `className`
- **Hardcoded:** Tone styles map. Everything else is declaration.

### EmptyState

- **Source:** `frontend/src/components/ui/EmptyState.tsx`
- **Category:** basic
- **Description:** Centered empty state with icon, title, description, optional action.
- **Extractable props:** all of them (it's just a passthrough wrapper).

### Section / PageHeader / Card / Button / Input / Select / Label / Dialog / Tabs

All basic primitives. Skip extraction — inline HTML in drafts is simpler for these.