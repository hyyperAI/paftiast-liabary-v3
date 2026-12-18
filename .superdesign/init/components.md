# UI Components — PAF-IAST Library Booking

Shared UI primitives used across the app. These live in `frontend/src/components/ui/`.

## Framework & Stack

- **Framework:** React 19 + Vite 7 + TypeScript
- **Routing:** React Router v7
- **Styling:** Tailwind CSS v4 (tokens defined via `@theme inline` in `frontend/src/index.css`)
- **Primitives:** Radix UI (Dialog, Label, Tabs, DropdownMenu, Select, Popover)
- **Utilities:** `clsx` + `tailwind-merge` via `cn()` in `frontend/src/lib/utils.ts`
- **Icons:** lucide-react
- **Class merger:** `frontend/src/lib/utils.ts` → `cn(...inputs: ClassValue[]) => twMerge(clsx(inputs))`

## `cn()` — class name merger

```ts
// frontend/src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
```

---

## Button — `frontend/src/components/ui/Button.tsx`

Variants: `primary | secondary | success | warning | danger | ghost`. Sizes: `sm | md | lg`. Supports `isLoading` + `loadingText`.

```tsx
import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  loadingText?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, loadingText, children, disabled, ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

    const variants = {
      primary: 'bg-primary-100 text-secondary-100 hover:bg-primary-200',
      secondary: 'bg-secondary-100 text-white hover:bg-secondary-200',
      success: 'bg-green-600 text-white hover:bg-green-700',
      warning: 'bg-yellow-600 text-white hover:bg-yellow-700',
      danger: 'bg-red-600 text-white hover:bg-red-700',
      ghost: 'bg-transparent text-secondary-100 hover:bg-primary-100',
    };

    const sizes = {
      sm: 'h-9 px-3 text-sm',
      md: 'h-10 px-4 py-2',
      lg: 'h-11 px-8',
    };

    return (
      <button
        ref={ref}
        className={clsx(baseClasses, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        {...props}
      >
        {isLoading ? (loadingText || 'Loading...') : children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
```

---

## Card — `frontend/src/components/ui/Card.tsx`

Compound: `Card | CardHeader | CardTitle | CardDescription | CardContent | CardFooter`.

```tsx
import type { HTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { clsx } from 'clsx';

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={clsx('rounded-lg border border-secondary-100/20 bg-primary-100 shadow-sm', className)} {...props} />
  )
);

const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={clsx('flex flex-col space-y-1.5 p-6', className)} {...props} />
);

const CardTitle = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => <h3 ref={ref} className={clsx('text-lg font-semibold leading-none tracking-tight', className)} {...props} />
);

const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => <p ref={ref} className={clsx('text-sm text-secondary-100/70', className)} {...props} />
);

const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={clsx('p-6 pt-0', className)} {...props} />
);

const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={clsx('flex items-center p-6 pt-0', className)} {...props} />
);

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
```

---

## Input — `frontend/src/components/ui/Input.tsx`

Supports `label`, `error`, `helperText`. Auto-generates an id when not provided.

```tsx
import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { clsx } from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, 'aria-labelledby': ariaLabelledby, 'aria-describedby': ariaDescribedby, ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const errorId = error ? `${inputId}-error` : undefined;
    const helperId = helperText ? `${inputId}-helper` : undefined;
    const describedBy = [ariaDescribedby, errorId, helperId].filter(Boolean).join(' ') || undefined;

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-secondary-100 mb-1" htmlFor={inputId}>{label}</label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'flex h-10 w-full rounded-md border border-secondary-100/20 bg-primary-100 px-3 py-2 text-sm text-secondary-100 placeholder:text-secondary-100/50 focus:outline-none focus:ring-2 focus:ring-secondary-100 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-red-500 focus:ring-red-500',
            className
          )}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          {...props}
        />
        {error && <p id={errorId} className="mt-1 text-sm text-red-600" role="alert">{error}</p>}
        {helperText && !error && <p id={helperId} className="mt-1 text-sm text-secondary-100/70">{helperText}</p>}
      </div>
    );
  }
);
```

---

## Label — `frontend/src/components/ui/Label.tsx`

Radix-based. Styled `text-sm font-medium leading-none`.

```tsx
import * as React from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';
import { clsx } from 'clsx';

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={clsx('text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-secondary-100', className)}
    {...props}
  />
));
export { Label };
```

---

## Select — `frontend/src/components/ui/Select.tsx`

Native `<select>` with label + error + helper text. Props: `options: { value: string; label: string }[]`.

```tsx
import type { SelectHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { clsx } from 'clsx';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: Array<{ value: string; label: string }>;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helperText, id, options, ...props }, ref) => {
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
    // ... same pattern as Input — label above, select with h-10 rounded-md border, error/helper below
    return (
      <div className="w-full">
        {label && <label className="block text-sm font-medium text-secondary-100 mb-1" htmlFor={selectId}>{label}</label>}
        <select
          ref={ref}
          id={selectId}
          className={clsx(
            'flex h-10 w-full rounded-md border border-secondary-100/20 bg-primary-100 px-3 py-2 text-sm text-secondary-100 focus:outline-none focus:ring-2 focus:ring-secondary-100 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-red-500 focus:ring-red-500',
            className
          )}
          aria-invalid={!!error}
          aria-describedby={[ariaDescribedby, error && `${selectId}-error`, helperText && `${selectId}-helper`].filter(Boolean).join(' ') || undefined}
          {...props}
        >
          <option value="" disabled>Select an option</option>
          {options.map((o) => (
            <option key={o.value} value={o.value} className="bg-primary-100 text-secondary-100">{o.label}</option>
          ))}
        </select>
        {/* error + helper text blocks same as Input */}
      </div>
    );
  }
);
```

---

## Dialog — `frontend/src/components/ui/Dialog.tsx`

Radix Dialog primitive. Exports: `Dialog | DialogPortal | DialogOverlay | DialogTrigger | DialogClose | DialogContent | DialogHeader | DialogFooter | DialogTitle | DialogDescription`.

```tsx
import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { clsx } from 'clsx';

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={clsx('fixed inset-0 z-50 bg-black/50 backdrop-blur-sm', className)}
    {...props}
  />
));

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={clsx(
        'fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-secondary-100/20 bg-primary-50 p-6 shadow-lg duration-200 sm:rounded-lg',
        className
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
));

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={clsx('flex flex-col space-y-1.5 text-center sm:text-left', className)} {...props} />
);

const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={clsx('flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2', className)} {...props} />
);

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title ref={ref} className={clsx('text-lg font-semibold leading-none tracking-tight', className)} {...props} />
));

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description ref={ref} className={clsx('text-sm text-secondary-100/70', className)} {...props} />
));

export { Dialog, DialogPortal, DialogOverlay, DialogTrigger, DialogClose, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription };
```

---

## Tabs — `frontend/src/components/ui/Tabs.tsx`

Radix Tabs. Exports: `Tabs | TabsList | TabsTrigger | TabsContent`.

```tsx
import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { clsx } from 'clsx';

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={clsx('inline-flex h-10 items-center justify-center rounded-md bg-primary-100 p-1 text-secondary-100/70', className)}
    {...props}
  />
));

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={clsx(
      'inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-primary-50 data-[state=active]:text-secondary-100 data-[state=active]:shadow-sm',
      className
    )}
    {...props}
  />
));

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={clsx('mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2', className)}
    {...props}
  />
));

export { Tabs, TabsList, TabsTrigger, TabsContent };
```

---

## StatusBadge — `frontend/src/components/ui/StatusBadge.tsx`

Domain status (booking states) + generic tones. Variants: `ACTIVE | PENDING | APPROVED | REJECTED | EXPIRED | success | warning | danger | info | neutral`.

```tsx
import { cn } from '../../lib/utils';

export type StatusVariant =
  | 'ACTIVE' | 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED'
  | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

interface StatusBadgeProps { variant: StatusVariant; label?: string; className?: string; }

const variantStyles: Record<StatusVariant, { wrap: string; dot: string }> = {
  ACTIVE:    { wrap: 'bg-success/10 text-success ring-success/20',  dot: 'bg-success' },
  PENDING:   { wrap: 'bg-warning/10 text-warning ring-warning/20',  dot: 'bg-warning' },
  APPROVED:  { wrap: 'bg-primary/10 text-primary ring-primary/20',   dot: 'bg-primary' },
  REJECTED:  { wrap: 'bg-destructive/10 text-destructive ring-destructive/20', dot: 'bg-destructive' },
  EXPIRED:   { wrap: 'bg-muted text-muted-foreground ring-border',   dot: 'bg-muted-foreground' },
  success:   { wrap: 'bg-success/10 text-success ring-success/20',  dot: 'bg-success' },
  warning:   { wrap: 'bg-warning/10 text-warning ring-warning/20',  dot: 'bg-warning' },
  danger:    { wrap: 'bg-destructive/10 text-destructive ring-destructive/20', dot: 'bg-destructive' },
  info:      { wrap: 'bg-info/10 text-info ring-info/20',           dot: 'bg-info' },
  neutral:   { wrap: 'bg-muted text-muted-foreground ring-border',   dot: 'bg-muted-foreground' },
};

const defaultLabels: Record<StatusVariant, string> = {
  ACTIVE: 'Available', PENDING: 'Pending', APPROVED: 'Full', REJECTED: 'Rejected', EXPIRED: 'Expired',
  success: 'Success', warning: 'Warning', danger: 'Error', info: 'Info', neutral: 'Neutral',
};

const StatusBadge = ({ variant, label, className }: StatusBadgeProps) => {
  const s = variantStyles[variant];
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset', s.wrap, className)}>
      <span className={cn('h-1.5 w-1.5 rounded-full', s.dot)} aria-hidden="true" />
      {label ?? defaultLabels[variant]}
    </span>
  );
};
export default StatusBadge;
```

---

## EmptyState — `frontend/src/components/ui/EmptyState.tsx`

Props: `icon?`, `title`, `description?`, `action?`.

```tsx
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

const EmptyState = ({ icon: Icon, title, description, action, className }: { icon?: LucideIcon; title: string; description?: string; action?: ReactNode; className?: string; }) => (
  <div className={cn('flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border bg-card/50 px-6 py-12 text-center', className)} role="status">
    {Icon && (
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground" aria-hidden="true">
        <Icon className="h-5 w-5" />
      </span>
    )}
    <div className="space-y-1 max-w-sm">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
    </div>
    {action && <div className="mt-2">{action}</div>}
  </div>
);
export default EmptyState;
```

---

## MetricCard — `frontend/src/components/ui/MetricCard.tsx`

Props: `label`, `value`, `hint?`, `icon?`, `tone?: 'neutral'|'brand'|'success'|'warning'|'danger'|'info'`.

```tsx
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

type Tone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info';
interface MetricCardProps { label: string; value: ReactNode; hint?: ReactNode; icon?: LucideIcon; tone?: Tone; className?: string; }

const toneStyles: Record<Tone, { iconWrap: string; iconColor: string; ring: string }> = {
  neutral: { iconWrap: 'bg-muted text-muted-foreground', iconColor: '', ring: 'ring-border' },
  brand:   { iconWrap: 'bg-primary/10 text-primary', iconColor: '', ring: 'ring-primary/20' },
  success: { iconWrap: 'bg-success/10 text-success', iconColor: '', ring: 'ring-success/20' },
  warning: { iconWrap: 'bg-warning/10 text-warning', iconColor: '', ring: 'ring-warning/20' },
  danger:  { iconWrap: 'bg-destructive/10 text-destructive', iconColor: '', ring: 'ring-destructive/20' },
  info:    { iconWrap: 'bg-info/10 text-info', iconColor: '', ring: 'ring-info/20' },
};

const MetricCard = ({ label, value, hint, icon: Icon, tone = 'neutral', className }: MetricCardProps) => {
  const t = toneStyles[tone];
  return (
    <div className={cn('flex flex-col gap-3 rounded-lg border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow', className)}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
        {Icon && (
          <span className={cn('flex h-8 w-8 items-center justify-center rounded-md ring-1', t.iconWrap, t.ring)} aria-hidden="true">
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      <div className="text-2xl font-semibold tabular-nums text-foreground">{value}</div>
      {hint && <div className="text-xs text-muted-foreground">{hint}</div>}
    </div>
  );
};
export default MetricCard;
```

---

## PageHeader — `frontend/src/components/ui/PageHeader.tsx`

Top-of-page context row: title + optional description + optional badge + right-aligned actions.

```tsx
const PageHeader = ({ title, description, actions, badge, className }: { title: string; description?: string; actions?: ReactNode; badge?: ReactNode; className?: string; }) => (
  <div className={cn('flex flex-col gap-3 pb-6 border-b border-border mb-6 sm:flex-row sm:items-end sm:justify-between', className)}>
    <div className="min-w-0">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
        {badge}
      </div>
      {description && <p className="mt-1 text-sm text-muted-foreground max-w-2xl">{description}</p>}
    </div>
    {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
  </div>
);
```

---

## Section — `frontend/src/components/ui/Section.tsx`

Card-shaped section with optional title row.

```tsx
const Section = ({ title, description, actions, children, className, contentClassName }: { title?: string; description?: string; actions?: ReactNode; children: ReactNode; className?: string; contentClassName?: string; }) => (
  <section className={cn('rounded-lg border border-border bg-card shadow-sm', className)}>
    {(title || actions) && (
      <header className="flex items-start justify-between gap-4 px-5 py-4 border-b border-border">
        <div className="min-w-0">
          {title && <h2 className="text-sm font-semibold text-foreground">{title}</h2>}
          {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
        </div>
        {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
      </header>
    )}
    <div className={cn('p-5', contentClassName)}>{children}</div>
  </section>
);
```