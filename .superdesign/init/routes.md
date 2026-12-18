# Routes — PAF-IAST Library Booking

Configured in `frontend/src/App.tsx` via React Router v7. Default redirect: `/` → `/book`.

| Path           | Component             | Guard             | Purpose                                                            |
|----------------|-----------------------|-------------------|--------------------------------------------------------------------|
| `/`            | `<Navigate to="/book"/>` | —              | Default redirect                                                   |
| `/login`       | `LoginPage`           | public            | Email/password login                                               |
| `/register`    | `RegisterPage`        | public (disabled) | Student registration — currently disabled (file exists but route not active) |
| `/book`        | `StudentDashboard`    | public            | Public booking page (no auth required to view)                     |
| `/student`     | `StudentDashboard`    | `ProtectedRoute`  | Authenticated student view (same component as `/book`)             |
| `/admin`       | `AdminDashboard`      | `AdminRoute`      | Authenticated admin-only view                                     |
| `/unauthorized`| `UnauthorizedPage`    | public            | Shown when a non-admin hits `/admin`                              |
| `/test-bypass` | `TestBypassPage`      | public            | Dev-only quick login as student/admin for testing                 |

## Router source

```tsx
// frontend/src/App.tsx (AppRoutes)
<Routes>
  <Route path="/login" element={<LoginPage />} />
  <Route path="/test-bypass" element={<TestBypassPage />} />
  <Route path="/unauthorized" element={<UnauthorizedPage />} />

  <Route path="/book" element={<StudentDashboard />} />

  <Route path="/student" element={<ProtectedRoute><StudentDashboard /></ProtectedRoute>} />

  <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />

  <Route path="/" element={<Navigate to="/book" replace />} />
</Routes>
```

## Guard components

- **`ProtectedRoute`** (`frontend/src/components/ProtectedRoute.tsx`) — wraps any route that requires an authenticated user; redirects to `/login` if `!user`.
- **`AdminRoute`** (`frontend/src/components/AdminRoute.tsx`) — wraps `/admin`; redirects to `/unauthorized` if the logged-in user is not `role === 'ADMIN'`.

## Page summary

### `/admin` — AdminDashboard
The screen being redesigned in this session. **Purpose:** review and approve/reject student booking requests across two discussion rooms (Room 1, Room 2) and a Data tab. Pattern: pick a working day from the calendar → see time-slot grid for the selected room → click a slot to open the queue modal → approve or reject each pending request. Tabs: `Room 1` (count badge) · `Room 2` (count badge) · `Data`.

### `/book` and `/student` — StudentDashboard
Student booking flow. Heading, monthly calendar (today + next 2 working days clickable), Room 1/Room 2 selector, 2x4 hourly time-slot grid (9am–5pm), booking modal with applicant + member fields, success toast.

### `/login` — LoginPage
Centered card with `PAF-IAST` heading, registration no + password fields, "Sign in" button, error banner.

### `/unauthorized` — UnauthorizedPage
Centered card explaining the user lacks admin privileges, with a "Back to login" button.

### `/test-bypass` — TestBypassPage
Dev-only quick-login as student or admin. **Not in design scope.**