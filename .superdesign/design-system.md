# Design System — PAF-IAST Library Booking (Calm Modern SaaS)

> Visual direction confirmed with the user: **calm-modern SaaS** — off-white paper surfaces, indigo/violet primary, generous spacing, rounded-lg, soft shadows. Linear / Notion / Vercel feel. Information density kept high because the admin needs to scan many bookings fast; mono accent kept reserved for queue positions and time stamps.

---

## 1. Brand

- **Product:** PAF-IAST Library Room Booking System
- **Tone:** Calm, trustworthy, institutional. University admin tool that doesn't feel bureaucratic.
- **Personality:** Premium but approachable. Quiet confidence, not loud.

## 2. Color tokens

### Primary (indigo → violet)

```
primary-50:   #EEF2FF   indigo-50    page wash, hover bg
primary-100:  #E0E7FF   indigo-100   tinted surfaces
primary-200:  #C7D2FE   indigo-200   borders on tint
primary-300:  #A5B4FC   indigo-300
primary-400:  #818CF8   indigo-400
primary-500:  #6366F1   indigo-500   ← signature primary
primary-600:  #4F46E5   indigo-600   hover / active
primary-700:  #4338CA   indigo-700   text on light tint
primary-800:  #3730A3   indigo-800
primary-900:  #312E81   indigo-900
```

### Neutrals (paper / graphite)

```
neutral-0:    #FFFFFF   paper
neutral-50:   #FAFAFA   app bg
neutral-100:  #F4F4F5   zinc-100   card bg secondary, muted
neutral-200:  #E4E4E7   zinc-200   borders, dividers
neutral-300:  #D4D4D8   zinc-300   strong borders, input
neutral-400:  #A1A1AA   zinc-400   icons muted
neutral-500:  #71717A   zinc-500   secondary text
neutral-600:  #52525B   zinc-600   body sub-text
neutral-700:  #3F3F46   zinc-700   body text
neutral-800:  #27272A   zinc-800   headings
neutral-900:  #18181B   zinc-900   primary text
```

### Status (semantic, soft)

```
success-50:   #ECFDF5   bg tint
success-500:  #10B981   emerald   ACTIVE / available
success-700:  #047857   text on tint

warning-50:   #FFFBEB   bg tint
warning-500:  #F59E0B   amber     PENDING / awaiting
warning-700:  #B45309   text on tint

danger-50:    #FEF2F2   bg tint
danger-500:   #EF4444   red       REJECTED
danger-700:   #B91C1C   text on tint

info-50:      #EFF6FF   bg tint
info-500:     #3B82F6   blue      APPROVED / full
info-700:     #1D4ED8   text on tint

neutral-100:  #F4F4F5   EXPIRED
neutral-500:  #71717A   text on tint
```

### Dark mode (graphite base)

```
bg:        #09090B   zinc-950
surface:   #18181B   zinc-900   card / popover
border:    #27272A   zinc-800
text:      #FAFAFA
text-mute: #A1A1AA
primary:   #818CF8   indigo-400 (slightly brighter)
ring:      #6366F1
```

## 3. Typography

```
sans: 'Inter', system-ui, sans-serif
mono: 'JetBrains Mono', ui-monospace, monospace

type scale:
  display: 30 / 36   font-semibold tracking-tight
  h1:      24 / 32   font-semibold tracking-tight
  h2:      20 / 28   font-semibold
  h3:      16 / 24   font-semibold
  body:    14 / 20   font-normal
  small:   13 / 18   font-normal
  micro:   11 / 14   font-medium uppercase tracking-wider  ← micro-labels
  mono-sm: 12 / 16   JetBrains Mono, for queue #, time stamps, reg no
```

## 4. Spacing & rhythm

- Section gap: 24px (`gap-6`)
- Card padding: 24px (`p-6`)
- Stat strip gap: 1px hairline divider (`gap-px bg-neutral-200` like current)
- Inline micro-label vertical align with value: 12px (`gap-3`)
- Form field gap: 16px (`gap-4`)

## 5. Radius & elevation

```
radius-sm: 6px    inputs, badges
radius-md: 8px    buttons, smaller cards
radius-lg: 12px   default for cards / modals
radius-xl: 16px   hero surfaces (login split, big empty states)
radius-full: 9999px pills

elevation:
  shadow-xs: 0 1px 2px rgba(0,0,0,0.04)   ← card default
  shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)   ← dropdowns, popovers
  shadow-md: 0 4px 12px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.04)   ← modals
  shadow-lg: 0 12px 32px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.04)   ← hover lift
```

## 6. Status / data density rules

Preserve the **terminal-SaaS information density** from the current design — admin needs to scan many bookings fast. Specifically:

1. **Mono font for technical data only:** queue position (`#01`), time stamps (`09:00 – 10:00`), registration numbers (`FA21-BBA-042`), date stamps (`2026-09-22`), and stat numbers. Body text stays Inter.
2. **Status dot + label (capability)** on all booking rows + slot cards. The dot is a 6px filled circle, the label is 11px uppercase tracking-wider Inter Medium.
3. **Left-border status accent** on booking rows — `border-l-2 border-l-{status-500}`. Width 2px.
4. **Hairline stat strip** — `grid-cols-4 gap-px bg-neutral-200` with `bg-white` cells. Keeps the spreadsheet feel without screaming "terminal".
5. **Subtle polling indicator** — a single 6px green dot with a slow pulse + "Live · 10s" mono label. No fake spinner.

## 7. Component patterns

### Card
```
bg-white border border-neutral-200 rounded-xl shadow-xs
header: px-5 py-4 border-b border-neutral-100
body:   p-5
```

### Button
```
primary:   bg-primary-600 text-white hover:bg-primary-700 rounded-md h-9 px-4 text-sm font-medium
secondary: bg-white border border-neutral-300 text-neutral-800 hover:bg-neutral-50 rounded-md h-9 px-4
ghost:     text-neutral-700 hover:bg-neutral-100 rounded-md h-9 px-3
danger:    bg-danger-500 text-white hover:bg-danger-700
icon:      h-9 w-9 grid place-items-center rounded-md text-neutral-600 hover:bg-neutral-100
```

### Slot card (admin view)
```
rounded-lg border bg-white p-4 transition cursor-pointer hover:border-primary-300 hover:shadow-sm
status ring: border-l-2 border-l-{status-500}  (left edge accent)
top row:    time-range (Inter Medium, text-neutral-900) · status badge (right)
bottom row: count + mono detail ("Pending · 2 in queue")
selected:   ring-2 ring-primary-500 border-primary-300
empty:      dashed border, text-neutral-400 "No slot"
```

### Booking row (queue modal)
```
rounded-lg border border-neutral-200 border-l-2 border-l-{status-500} bg-white
header strip: #01 (mono, neutral-400) · StatusBadge · regNo (mono, neutral-500) · queue "2/5" (mono, neutral-400)
body: 2-col grid of micro-labels (uppercase tracking-wider) + values
  applicant · semester · phone · email
  members block (when present): "MEMBERS · {n}" header + list rows
footer (pending only): right-aligned [Reject outline] [Approve primary]
```

## 8. App shell (admin)

The new admin should use the existing **AppShell** for consistency with the student side (the current AdminDashboard draws its own header — that's an inconsistency to fix).

```
[Sidebar 240px expanded / 64px collapsed] [Main column — shifts on collapse]
                                            ├─ Topbar (h-14, sticky)
                                            └─ <main> content
```

Sidebar items:
- **Overview** — `/admin` (the dashboard)
- **Rooms** — `/admin` (placeholder; same view for now)
- **Audit** — `/admin` (placeholder)
- *(future: Members · Settings · Reports)*

Topbar items (right-aligned):
- Refresh button (with optional spinner)
- Theme toggle (Sun/Moon)
- Avatar dropdown → Sign out

## 9. Layout grid — admin dashboard

```
┌─ Topbar (h-14, sticky) ───────────────────────────────────────────┐
├─ Sidebar│  Main (px-8 py-6)                                       │
│         │  ┌─ Page header ─────────────────────────────────────┐  │
│         │  │ Operations · admin badge                         │  │
│         │  │ Managing bookings for Mon, Sep 22, 2026           │  │
│         │  └──────────────────────────────────────────────────┘  │
│         │  ┌─ Stat strip (4 cells) ───────────────────────────┐  │
│         │  │ Total · Available · Pending · Approved            │  │
│         │  └──────────────────────────────────────────────────┘  │
│         │  ┌─ 2-col workspace ────────────────────────────────┐  │
│         │  │ ┌─ Calendar ─┐ ┌─ Tabs (Room 1 / Room 2 / Data)┐│  │
│         │  │ │             │ │ Time-slot grid              ││  │
│         │  │ │             │ │                              ││  │
│         │  │ │             │ │                              ││  │
│         │  │ └─────────────┘ └──────────────────────────────┘│  │
│         │  └──────────────────────────────────────────────────┘  │
└─────────┴──────────────────────────────────────────────────────────┘
```

## 10. Empty & loading states

- **No date selected** — centered dashed-border card with `CalendarIcon` + "Pick a date from the calendar on the left to see its rooms and queue."
- **Loading** — skeleton 4-row stack inside the rooms card header
- **Queue empty** — centered dashed card with `Inbox` icon + "Queue empty" + sub-line "No students are waiting to book this slot."
- **No approved bookings** — same with copy "This slot has no approved bookings yet."
- **Data tab** — same with "Data management — Export reports and manage system data. Coming soon."

## 11. Modals

Queue/Approved modal:
- Max-width: 720px
- Padding: 0 (header has its own padding)
- Header: `px-5 py-4 border-b border-neutral-100` with left-icon + title + mono timestamp + status pill on right
- Body: `px-5 py-4 max-h-[70vh] overflow-y-auto`

## 12. Accessibility

- All interactive elements: visible focus ring `ring-2 ring-primary-500 ring-offset-2 ring-offset-white`
- Status colors always paired with text label (never color-only)
- Min tap target 36px (h-9)
- `aria-current="page"` on active sidebar item
- Modal: Radix Dialog semantics preserved (`role="dialog"`, `aria-modal`, focus trap, Esc to close)