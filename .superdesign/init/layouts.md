# Layouts — PAF-IAST Library Booking

Shared layout components used across the app. These live in `frontend/src/components/layout/`.

> **Note:** Two competing layouts exist right now. The **AppShell + Sidebar + Topbar + UserMenu** stack was the most recent design pass. The **AdminDashboard.tsx** file still renders its own inline header instead of using the shell — that's a known inconsistency that the new design should resolve.

---

## AppShell — `frontend/src/components/layout/AppShell.tsx`

Root page wrapper. Renders a collapsible desktop sidebar, a mobile sidebar drawer, a mobile top bar, the `Topbar`, and the page body.

```tsx
import { useState, type ReactNode } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { cn } from '../../lib/utils';
import { Menu } from 'lucide-react';
import { clsx } from 'clsx';

interface AppShellProps {
  children: ReactNode;
  onRefresh?: () => void;
  refreshing?: boolean;
}

const AppShell = ({ children, onRefresh, refreshing }: AppShellProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setMobileOpen(false)} aria-hidden="true" />
          <div className="relative h-full">
            <Sidebar collapsed={false} onToggle={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className={cn('lg:flex lg:flex-col', collapsed ? 'lg:ml-16' : 'lg:ml-60')}>
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center h-14 px-4 border-b border-border bg-card sticky top-0 z-30">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={clsx('inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
            aria-label="Open navigation"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="ml-3 text-sm font-semibold">PAF-IAST Library</span>
        </div>

        <Topbar onRefresh={onRefresh} refreshing={refreshing} />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6" role="main">
          {children}
        </main>
      </div>
    </div>
  );
};
export default AppShell;
```

**Sidebar width:** `w-60` expanded, `w-16` collapsed. **Mobile top bar:** sticky `h-14`. **Topbar:** sticky `h-16`. **Main padding:** `px-4 sm:px-6 lg:px-8 py-6`.

---

## Sidebar — `frontend/src/components/layout/Sidebar.tsx`

Vertical left nav. Brand block at top, single nav section "Workspace", collapse toggle at bottom.

```tsx
import { Link, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  CalendarDays, ShieldCheck, LayoutDashboard, ChevronLeft, ChevronRight, Library,
  type LucideIcon,
} from 'lucide-react';

interface NavItem { label: string; href: string; icon: LucideIcon; exact?: boolean; }
interface NavSection { label: string; items: NavItem[]; }

const sections: NavSection[] = [
  {
    label: 'Workspace',
    items: [
      { label: 'Overview', href: '/admin', icon: LayoutDashboard, exact: true },
      { label: 'Calendar', href: '/admin', icon: CalendarDays },
      { label: 'Audit',   href: '/admin', icon: ShieldCheck },
    ],
  },
];

interface SidebarProps { collapsed: boolean; onToggle: () => void; }

const Sidebar = ({ collapsed, onToggle }: SidebarProps) => {
  const location = useLocation();
  const isActive = (item: NavItem) => item.exact ? location.pathname === item.href : location.pathname.startsWith(item.href);

  return (
    <aside
      className={clsx('flex flex-col h-screen sticky top-0 border-r border-border bg-card transition-[width] duration-200', collapsed ? 'w-16' : 'w-60')}
      aria-label="Primary navigation"
    >
      {/* Brand */}
      <div className="flex items-center gap-3 h-16 px-4 border-b border-border">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Library className="h-4 w-4" aria-hidden="true" />
        </div>
        {!collapsed && (
          <div className="flex flex-col leading-tight min-w-0">
            <span className="text-sm font-semibold text-foreground truncate">PAF-IAST</span>
            <span className="text-xs text-muted-foreground truncate">Library Admin</span>
          </div>
        )}
      </div>

      {/* Nav sections */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 scrollbar-thin" aria-label="Sections">
        {sections.map((section) => (
          <div key={section.label} className="mb-6">
            {!collapsed && (
              <p className="px-3 mb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{section.label}</p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = isActive(item);
                const Icon = item.icon;
                return (
                  <li key={`${item.label}-${item.href}`}>
                    <Link
                      to={item.href}
                      className={clsx(
                        'group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                      )}
                      aria-current={active ? 'page' : undefined}
                      title={collapsed ? item.label : undefined}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                      {active && !collapsed && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        type="button"
        onClick={onToggle}
        className={clsx('flex items-center gap-3 h-12 px-3 border-t border-border text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        aria-expanded={!collapsed}
      >
        {collapsed ? <ChevronRight className="h-4 w-4 mx-auto" aria-hidden="true" /> : (
          <>
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Collapse</span>
          </>
        )}
      </button>
    </aside>
  );
};
export default Sidebar;
```

---

## Topbar — `frontend/src/components/layout/Topbar.tsx`

Sticky top bar with light/dark toggle, refresh button, and `UserMenu`.

```tsx
import { useEffect, useState } from 'react';
import { Sun, Moon, RefreshCw } from 'lucide-react';
import { clsx } from 'clsx';
import UserMenu from './UserMenu';

interface TopbarProps { onRefresh?: () => void; refreshing?: boolean; }
const THEME_KEY = 'pafiast-theme';

const applyTheme = (theme: 'light' | 'dark') => {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
};

const Topbar = ({ onRefresh, refreshing = false }: TopbarProps) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem(THEME_KEY) as 'light' | 'dark' | null;
    if (saved) return saved;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    applyTheme(theme);
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-card/80 backdrop-blur px-4 sm:px-6" role="banner">
      <div className="flex-1 min-w-0" />

      {onRefresh && (
        <button
          type="button"
          onClick={onRefresh}
          disabled={refreshing}
          className={clsx('inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50')}
          aria-label="Refresh data"
        >
          <RefreshCw className={clsx('h-3.5 w-3.5', refreshing && 'animate-spin')} aria-hidden="true" />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      )}

      <button
        type="button"
        onClick={toggleTheme}
        className={clsx('inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
      </button>

      <UserMenu />
    </header>
  );
};
export default Topbar;
```

---

## UserMenu — `frontend/src/components/layout/UserMenu.tsx`

Avatar + dropdown menu. Uses initials from `user.registrationNo` (last 2 alphanumeric chars, uppercased).

```tsx
import { useNavigate } from 'react-router-dom';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { LogOut, User, ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';
import { useAuth } from '../../contexts/AuthContext';

interface UserMenuProps { collapsed?: boolean; }

const UserMenu = ({ collapsed = false }: UserMenuProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  const initials = (user.registrationNo ?? '?').replace(/[^a-zA-Z0-9]/g, '').slice(-2).toUpperCase();
  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className={clsx('group flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-accent')}
          aria-label="Open user menu"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold shrink-0" aria-hidden="true">{initials}</span>
          {!collapsed && (
            <>
              <span className="hidden sm:flex flex-col leading-tight text-left min-w-0">
                <span className="text-xs font-medium text-foreground truncate max-w-[120px]">{user.registrationNo}</span>
                <span className="text-[11px] text-muted-foreground">Administrator</span>
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
            </>
          )}
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end" sideOffset={8}
          className={clsx('min-w-[200px] rounded-lg border border-border bg-popover p-1 shadow-lg text-popover-foreground z-50')}
        >
          <div className="px-3 py-2 border-b border-border mb-1">
            <p className="text-xs font-medium text-foreground truncate">{user.registrationNo}</p>
            <p className="text-[11px] text-muted-foreground">Signed in</p>
          </div>
          <DropdownMenu.Item disabled className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground cursor-not-allowed">
            <User className="h-4 w-4" aria-hidden="true" /><span>Profile (coming soon)</span>
          </DropdownMenu.Item>
          <DropdownMenu.Separator className="my-1 h-px bg-border" />
          <DropdownMenu.Item onSelect={handleLogout} className={clsx('flex items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive cursor-pointer focus:bg-destructive/10 focus:outline-none')}>
            <LogOut className="h-4 w-4" aria-hidden="true" /><span>Sign out</span>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
export default UserMenu;
```

---

## AdminDashboard header (inline, NOT in layout/ folder)

The AdminDashboard page does NOT currently use AppShell. It renders its own header inline. This should be reconciled with AppShell in the redesign.

Key sections in `frontend/src/pages/AdminDashboard.tsx`:

1. **Top bar** (sticky, terminal-style) — brand mark `P`, "PAF-IAST" / "Library / Admin", `user.registrationNo` mono badge, refresh button, theme toggle, sign-out button. Height `h-14`, max-w `max-w-7xl`.
2. **Page title row** — `Operations` + `admin` heat-badge, sub-line "Managing bookings for [date]", live "polling · 10s" indicator.
3. **Stat strip** (mono numbers, 4-cell horizontal): Total slots, Available, Pending, Approved. Uses `Layers | CalendarIcon | Clock | CheckCircle2` icons.
4. **Two-column workspace** — left rail `lg:col-span-4 xl:col-span-3` for calendar, main `lg:col-span-8 xl:col-span-9` for room tabs.
5. **Queue / Approved modal** — full-width dialog (max-w 960px), mono accents, header with `pending|approved` pill on right, list of `BookingRow` cards with applicant + members + approve/reject actions.

> The new admin design should consolidate the header into AppShell + Topbar and remove the inline header, OR keep the inline terminal-style header and drop AppShell. Pick one. Recommend AppShell for visual consistency with student side.