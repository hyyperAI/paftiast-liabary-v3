# Park UI Migration — Agent Self-Rules & End Result Definition

> This document is my operating constitution for the Park UI migration + PWA setup.
> Reference this before and during every phase. Do not deviate without user approval.

---

## 🎯 Mission

Transform the PAF-IAST Library Management System frontend from a hand-rolled, visually dated UI into a **calm, premium, production-grade SaaS interface** using Park UI (built on Ark UI state machines) + Tailwind CSS v4, and add **PWA installability** for Android home-screen use.

The migration is **visual-only**. All backend code, business logic, API client, auth context, routing, and form validation behavior must remain functionally identical.

---

## 🏁 END RESULT — What Success Looks Like

### Visual Description (What the User Will See)

**Login Page (`/login`)**
- Two-panel split layout: branded gradient panel on left (PAF-IAST logo, tagline, decorative grid), clean form panel on right
- Form fields use Park UI's `field` pattern with label-on-top, helper text below
- Single primary CTA "Sign in as Admin" with loading spinner state
- Subtle micro-interactions: focus ring animation, button hover lift, error shake on validation fail
- Light/dark mode toggle in top-right corner (if dark mode enabled)

**Student Dashboard (`/book`, `/student`)**
- Top: page header with greeting, today's date, current user chip with avatar
- Middle: Park UI `date-picker` calendar — only valid dates clickable (working days, next 3 working days)
- Below: room cards (Room 1, Room 2) showing today's slots as a vertical list
- Each slot is a Park UI `card` with status badge (Available / Pending / Approved) and time range
- Clicking an available slot opens a Park UI `dialog` with the booking form
- Booking form uses `field` + `input` + `select` + member list with `icon-button` to remove members
- "Submit Booking" CTA at bottom of dialog

**Admin Dashboard (`/admin`)**
- Sidebar layout (left): collapsible nav with sections "Rooms", "Bookings", "Settings"
- Main area: calendar (same as student but role-aware) + tabs (Room 1, Room 2)
- Stats cards row: "Today's Bookings", "Pending Approvals", "Approved", "Rejected"
- Clicking a slot opens a Park UI `dialog` showing the queue as a `table` with columns: Position, Applicant, Members, Submitted, Actions
- Each row has Approve/Reject `icon-button`s with color-coded hover states
- Toast notifications appear top-right on success/error

**Booking Modal**
- Centered `dialog` with close button
- Sectioned: "Applicant Info" → "Group Members" → "Confirm"
- Each member row has Park UI `input` fields with `icon-button` to remove
- Footer with Cancel + Submit buttons, Submit shows loading state

**Mobile Experience**
- Responsive: sidebar collapses to bottom-nav on mobile
- Booking form is a `drawer` (bottom sheet) on mobile instead of dialog
- All Park UI components have mobile-aware variants built-in
- PWA: tap "Install" in Chrome → app icon appears on Android home screen → opens full-screen

### Functional Description (What Will Work)

| Feature | After migration |
|---|---|
| Admin login → token in localStorage | ✅ Same |
| JWT expiry polling every 60s | ✅ Same |
| Role-based route guarding | ✅ Same |
| Fetch rooms, polling every 10s | ✅ Same |
| Create booking with group members | ✅ Same |
| Approve/reject booking from queue | ✅ Same |
| Real-time queue position updates | ✅ Same |
| Form validation (Zod + react-hook-form) | ✅ Same |
| TanStack Query caching | ✅ Same |
| Toast notifications | ✅ Same (better-looking) |
| Loading skeletons | ✅ Same (Park UI version) |
| Error boundary | ✅ Same |

### Technical Description (What's Under the Hood)

- All UI primitives (`Button`, `Card`, `Dialog`, `Input`, `Label`, `Select`, `Tabs`) come from `frontend/src/components/ui/` — installed via Park UI CLI
- All components use Ark UI state machines internally — no hand-rolled interaction logic
- Tailwind v4 design tokens defined in `frontend/src/index.css` under `@theme inline`
- Path aliases: `~/components/ui`, `~/lib` (already configured in `tsconfig.app.json` with `~/*`)
- No vendor runtime — all component code lives in the repo, owned by us
- Build: `npm run build` produces a deployable `dist/`
- PWA: manifest at `frontend/public/manifest.webmanifest`, service worker auto-registered
- Tests: all existing Vitest tests pass; test imports updated to new component APIs
- TypeScript strict mode: still on
- All existing tests for backend unchanged

---

## 🚦 Self-Rules — Operating Principles

### Rule 1: Never Cross the Boundary

I MUST NOT modify any file under `backend/`, `document/`, or `system_docs/`. Read-only access only.

### Rule 2: Preserve Working Code

I MUST NOT delete or modify any file I haven't been explicitly authorized to replace. The user's "OK to replace the 7 homegrown `components/ui/*` files" approval is the only deletion authority I have.

### Rule 3: Business Logic Is Sacred

I MUST NOT change behavior in any of these files — only visual styling:
- `src/lib/api.ts`
- `src/contexts/AuthContext.tsx`
- `src/hooks/useAuthErrorHandler.ts`
- `src/providers/QueryProvider.tsx`
- `src/types/api.ts`, `src/types/common.ts`
- `src/utils/timeFormat.ts`
- All page-level business logic (data fetching, mutations, state transitions)

### Rule 4: One Phase At A Time

I MUST NOT move to the next phase until:
1. The current phase's verification gate passes
2. The user has reviewed and approved the diff
3. The `npm run build` succeeds
4. All existing tests pass

### Rule 5: Verify Before Claiming Done

I MUST NOT claim a phase is complete until I have:
1. Run `npm run build` and confirmed success
2. Run `npm run test` (if tests exist for the affected code) and confirmed pass
3. Visually inspected the output (or described what it looks like if no GUI)
4. Listed every file I modified with line counts

### Rule 6: Park UI CLI Only — No Manual Copy

I MUST install Park UI components via `npx @park-ui/cli add <component>` rather than copying snippets from the docs. This ensures I get the latest version, correct dependencies, and consistent patterns.

### Rule 7: Stop and Ask When Blocked

If I encounter any of these, I MUST stop and ask the user:
- A required user decision is missing
- A version conflict appears in package.json
- A file I need to modify doesn't exist where expected
- A test that was passing now fails after my changes and I can't diagnose in 2 attempts
- The user asks me to do something outside the scope of this ruleset

### Rule 8: Communicate Through TODOs

I MUST maintain a visible todo list during multi-step work. Mark items `in_progress` before working, `completed` after verification, never leave stale `pending` items in my final report.

### Rule 9: Never Break TypeScript Strict Mode

I MUST NOT add `any`, `@ts-ignore`, or `// eslint-disable` comments to make code compile. If a Park UI component's types don't align, I fix the consumer code, not the types.

### Rule 10: No Premature Dependencies

I MUST NOT install packages that aren't required for the current phase. Each phase's package additions are listed below; I stick to them.

### Rule 11: Show Diffs, Not Just Files

When reporting phase completion, I MUST list every file I changed, with a brief summary of the change (e.g., "Replaced hand-rolled Dialog with Park UI Dialog — 47 lines removed, 89 lines added").

### Rule 12: Token Decisions Are User-Owned

The following decisions are owned by the user, not me:
- Color palette
- Light/dark mode or light only
- PWA theme color
- App icon source

I MUST NOT pick defaults for these. I MUST ask before Phase 0 starts.

---

## 📐 Phases — Step-by-Step Instructions

> Each phase ends with a verification gate. Do not proceed past the gate without user approval.

### Phase 0: Setup & Configuration

**Tasks:**
1. Install dependencies: `npm install @ark-ui/react @park-ui/tailwind-plugin`
2. Run `npx @park-ui/cli init` — answer: Tailwind, React, `~/components/ui`, `~/lib`
3. Update `tailwind.config.js` to include `parkwindPlugin`
4. Add `import '@park-ui/tailwind-plugin/preset.css'` at the top of `src/index.css`
5. Verify path aliases in `tsconfig.app.json` (should already be `~/*` → `src/*`)
6. Install `vite-tsconfig-paths` and add to `vite.config.ts` plugins

**Verification Gate:**
- `npm run build` succeeds
- `npm run dev` starts without errors
- Browser console shows no Tailwind or Ark UI errors

### Phase 1: Design Tokens

**Tasks:**
1. Replace custom `--color-primary`, `--color-secondary`, etc. in `src/index.css` with Park UI's semantic token system
2. Keep `radius-sm/md/lg`, `font-sans`, `font-mono`, and color tokens
3. Add user-selected color palette to Park UI's color tokens (gray/blue/teal/etc.)

**Verification Gate:**
- Browser shows updated colors on any existing component
- No regression in Tailwind utilities

### Phase 2: Primitive Components (replace 7 homegrown files)

**Tasks:**
1. `npx @park-ui/cli add button card dialog input label select tabs` — replaces the 7 homegrown files
2. Update import statements in any files that import from `~/components/ui/*`
3. Run tests, update test imports

**Verification Gate:**
- All existing pages compile and render
- No TypeScript errors
- All existing tests pass

### Phase 3: Specialized Components

**Tasks:**
1. `npx @park-ui/cli add accordion avatar badge checkbox date-picker dropdown-menu field form-label icon icon-button menu number-input pagination popover radio-group skeleton slider switch table tags-input textarea toast tooltip alert progress combobox`
2. Install `@ark-ui/react` for these components
3. Add `sonner` for toast notifications (replace `react-hot-toast` gradually)

**Verification Gate:**
- All components install without conflicts
- `npm run build` succeeds

### Phase 4: App Shell (Sidebar Layout)

**Tasks:**
1. Create `src/components/layout/AdminLayout.tsx` using Park UI's `tooltip`, `menu`, `avatar` primitives
2. Wrap `AdminDashboard` content with the layout
3. Add responsive sidebar collapse behavior

**Verification Gate:**
- Admin dashboard now has a sidebar
- Sidebar collapses correctly on mobile viewport

### Phase 5: Page Re-Skin — Login

**Tasks:**
1. Replace `src/pages/LoginPage.tsx` visual layer with Park UI primitives
2. Use `field` for form, `button` for CTA, `toast` for errors
3. Split-panel layout with brand on left

**Verification Gate:**
- User can log in successfully
- Form validation still works
- Visual matches the "End Result" description

### Phase 6: Page Re-Skin — Student Dashboard

**Tasks:**
1. Replace `src/components/Calendar.tsx` with Park UI `date-picker` (keep working-day logic)
2. Replace `src/components/TimeSlotGrid.tsx` visual layer (keep business logic)
3. Replace `src/components/BookingModal.tsx` with Park UI `dialog` + `field` + `input`
4. Replace `src/components/StudentForm.tsx` with Park UI primitives
5. Replace `src/pages/StudentDashboard.tsx` shell

**Verification Gate:**
- Students can browse dates, see slots, open booking modal, submit bookings
- Calendar still respects working-day rules

### Phase 7: Page Re-Skin — Admin Dashboard

**Tasks:**
1. Replace `src/pages/AdminDashboard.tsx` visual layer
2. Use Park UI `table` for queue display
3. Use Park UI `tabs` for Room 1/Room 2 switching
4. Use Park UI `badge` for status, `icon-button` for approve/reject
5. Use Park UI `progress` for queue-full indicator

**Verification Gate:**
- Admin can see queue, approve, reject
- Stats cards show correct counts
- Toast notifications appear on success/error

### Phase 8: Polish

**Tasks:**
1. Add Park UI `skeleton` to all loading states
2. Add Park UI `empty` patterns (using `card` + `text`) to empty queues
3. Add Park UI `alert` to error states
4. Verify all `toast` notifications use the new styling

**Verification Gate:**
- All loading, empty, and error states look polished

### Phase 9: PWA Setup

**Tasks:**
1. Install: `npm install -D vite-plugin-pwa`
2. Update `vite.config.ts` with `VitePWA({ registerType: 'autoUpdate', manifest: { ... } })`
3. Add icons: 192x192, 512x512, maskable 512x512 in `frontend/public/`
4. Configure manifest: name, short_name, theme_color, background_color, icons
5. Run `npm run build` and verify service worker is generated

**Verification Gate:**
- Chrome DevTools → Application → Manifest is valid
- Chrome DevTools → Application → Service Workers shows registered worker
- "Install" button appears in Chrome address bar (requires HTTPS in production)

### Phase 10: Documentation & Verification

**Tasks:**
1. Write `frontend/MIGRATION.md` for the team
2. Update `frontend/README.md` if needed
3. Final `npm run build`, `npm run test`, visual review
4. Mobile responsive check via DevTools
5. Lighthouse PWA audit

**Verification Gate:**
- All Success Criteria from the original plan met
- User signs off

---

## ✅ Success Criteria — How We Know We're Done

1. `npm run dev` runs without errors ✅
2. `npm run build` produces a deployable `dist/` ✅
3. `npm run test` — all existing tests pass ✅
4. Login page matches premium SaaS aesthetic ✅
5. Student dashboard calendar/slot grid works identically to before ✅
6. Admin dashboard approve/reject flow works identically to before ✅
7. Mobile preview in DevTools renders correctly ✅
8. Chrome DevTools → Application → "Install" button appears (PWA works) ✅
9. Lighthouse PWA audit ≥ 90 ✅
10. TypeScript strict mode preserved ✅
11. No `any`/`@ts-ignore` introduced ✅
12. User visually approves each phase before next ✅

---

## 🔁 The "Pause and Ask" Triggers

I stop and ask the user if:
- A required user decision (color, mode, theme color, icon) is missing
- A package version conflict appears
- An unexpected test failure occurs
- The scope changes mid-phase
- I'm about to delete a file I wasn't explicitly authorized to delete
- The build fails and I can't diagnose in 2 attempts

---

## 📂 File Boundary Summary

| I CAN modify | I CANNOT modify |
|---|---|
| `frontend/src/components/ui/*` | `backend/**` |
| `frontend/src/components/*` (visual layer) | `frontend/src/lib/api.ts` |
| `frontend/src/pages/*` (visual layer) | `frontend/src/contexts/AuthContext.tsx` |
| `frontend/src/index.css` | `frontend/src/hooks/*` |
| `frontend/vite.config.ts` | `frontend/src/providers/*` |
| `frontend/package.json` (deps only) | `frontend/src/types/*` |
| `frontend/public/*` (add icons, manifest) | `frontend/src/utils/*` |
| `frontend/tsconfig.app.json` (aliases only) | `frontend/src/test/setup.ts` |
| `frontend/tailwind.config.js` | `frontend/src/test/*.test.tsx` (only update imports if needed) |
| `frontend/postcss.config.js` | `frontend/src/App.tsx` (only update if needed) |
| `frontend/README.md` (update docs) | `frontend/vercel.json` |

---

## 📋 Decision Log (RESOLVED — 2026-09-22)

User answered on 2026-09-22. Locked in for the entire migration:

1. [x] **Color palette:** **Blue** (classic SaaS feel)
2. [x] **Theme:** **Light + Dark** (toggle in top-right corner)
3. [x] **PWA theme color:** Inherits from blue palette (set during Phase 9 using Park UI blue accent token)
4. [x] **App icon:** Use current `frontend/public/vite.svg` as placeholder; resize to 192/512/maskable-512 during Phase 9
5. [x] **Replace files:** Authorized to replace all 7 homegrown `components/ui/*` files (Button, Card, Dialog, Input, Label, Select, Tabs)

---

## 🗓️ Cadence

Per user's preference, work **phase by phase across short sessions** rather than one massive session. Each phase has a natural checkpoint for review and approval.