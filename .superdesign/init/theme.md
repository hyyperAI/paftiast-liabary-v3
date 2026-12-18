# Theme & Design Tokens — PAF-IAST Library Booking

Tokens live in `frontend/src/index.css` via Tailwind v4's `@theme inline` block. **Tailwind v4 does NOT use `tailwind.config.js`** for tokens — the JS config file is intentionally minimal (only `content` + empty `extend`).

---

## Part 1 — Compact token summary

### Color palette — "heat" (signature orange) + "graphite" (neutrals)

```
heat-50:    255 240 230
heat-100:   255 220 200
heat-200:   253 196 158
heat-300:   252 162 100
heat-400:   251 121  53
heat-500:   250  93  25   ← brand primary #FA5D19
heat-600:   224  76  19
heat-700:   188  59  15
heat-800:   150  46  12
heat-900:   110  33   9

graphite-50:   249 249 249   ← paper #F9F9F9
graphite-100:  240 240 240
graphite-200:  224 224 224
graphite-300:  200 200 200
graphite-400:  150 150 150
graphite-500:  115 115 115
graphite-600:   82  82  82
graphite-700:   56  56  56
graphite-800:   38  38  38   ← graphite text #262626
graphite-900:   23  23  23
```

### Semantic tokens (light mode default)

```
background:        255 255 255
foreground:         38  38  38
card:              255 255 255
card-foreground:    38  38  38
popover:           255 255 255
popover-foreground: 38  38  38

primary:           250  93  25   heat-500 (brand)
primary-foreground: 255 255 255

secondary:         249 249 249   graphite-50
secondary-foreground: 38  38  38
muted:             249 249 249
muted-foreground:  115 115 115   graphite-500
accent:            240 240 240
accent-foreground:  38  38  38

border:            240 240 240   graphite-100
input:             224 224 224   graphite-200
ring:              250  93  25

destructive:        220  38  38
success:             22 163  74
warning:            202 138   4
info:                37  99 235
```

### Status tints

```
status-active:       22 163  74   green
status-pending:     202 138   4   amber
status-approved:     37  99 235   blue
status-rejected:    220  38  38   red
status-expired:     115 115 115   grey
```

### Dark mode overrides (`.dark`)

```
background:    23  23  23   graphite-900
foreground:   249 249 249
card:          38  38  38   graphite-800
border:        56  56  56
input:         82  82  82
ring:         251 121  53   heat-400 (slightly brighter for dark)
```

### Typography

```
sans:  'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif
mono:  'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace

base body:
  font-family: var(--font-family-sans)
  font-feature-settings: 'cv11', 'ss01'
  -webkit-font-smoothing: antialiased
```

### Radius

```
radius-sm:  4px
radius-md:  6px
radius-lg:  8px   ← default for cards/buttons
radius-xl: 12px
```

### Shadows

No custom shadow tokens. Components use Tailwind's `shadow-sm`, `shadow`, `shadow-md`, `shadow-lg` defaults.

### Breakpoints

Standard Tailwind: `sm 640px · md 768px · lg 1024px · xl 1280px · 2xl 1536px`.

### Status surface classes (custom utilities, used by slot cards + badges)

```css
.surface-active   → bg/status-active/8    + border /status-active/30   + text status-active
.surface-pending  → bg/status-pending/8   + border /status-pending/30  + text status-pending
.surface-approved → bg/status-approved/8  + border /status-approved/30 + text status-approved
.surface-rejected → bg/status-rejected/8  + border /status-rejected/30 + text status-rejected
.surface-muted    → bg muted              + border border             + text muted-foreground

/* Legacy aliases still used by TimeSlotGrid */
.slot-active   → same as .surface-active
.slot-pending  → same as .surface-pending
.slot-approved → same as .surface-approved
.slot-expired  → .surface-muted
```

---

## Part 2 — Raw source

### `frontend/tailwind.config.js` (intentionally minimal — Tailwind v4 reads from CSS)

```js
/** @type {import('tailwindcss').Config} */
// Tailwind v4 reads tokens from CSS via `@theme inline` in src/index.css.
// This file is intentionally minimal — it only documents intent and provides
// a hook for future content plugins. Do NOT re-add color scales here;
// use the semantic tokens in index.css instead.
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### `frontend/postcss.config.js`

```js
export default {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}
```

### `frontend/src/index.css` (key excerpt — first 105 lines)

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
@import "tailwindcss";

@theme inline {
  --color-heat-50:   255 240 230;
  --color-heat-100:  255 220 200;
  --color-heat-200:  253 196 158;
  --color-heat-300:  252 162 100;
  --color-heat-400:  251 121  53;
  --color-heat-500:  250  93  25;   /* #FA5D19 — signature */
  --color-heat-600:  224  76  19;
  --color-heat-700:  188  59  15;
  --color-heat-800:  150  46  12;
  --color-heat-900:  110  33   9;

  --color-graphite-50:   249 249 249;
  --color-graphite-100:  240 240 240;
  --color-graphite-200:  224 224 224;
  --color-graphite-300:  200 200 200;
  --color-graphite-400:  150 150 150;
  --color-graphite-500:  115 115 115;
  --color-graphite-600:   82  82  82;
  --color-graphite-700:   56  56  56;
  --color-graphite-800:   38  38  38;
  --color-graphite-900:   23  23  23;

  --color-background:           255 255 255;
  --color-foreground:            38  38  38;
  --color-card:                 255 255 255;
  --color-card-foreground:       38  38  38;
  --color-popover:              255 255 255;
  --color-popover-foreground:    38  38  38;

  --color-primary:              250  93  25;
  --color-primary-foreground:   255 255 255;

  --color-secondary:            249 249 249;
  --color-secondary-foreground:  38  38  38;
  --color-muted:                249 249 249;
  --color-muted-foreground:     115 115 115;
  --color-accent:               240 240 240;
  --color-accent-foreground:     38  38  38;

  --color-border:               240 240 240;
  --color-input:                224 224 224;
  --color-ring:                 250  93  25;

  --color-destructive:          220  38  38;
  --color-destructive-foreground: 255 255 255;
  --color-success:               22 163  74;
  --color-success-foreground:   255 255 255;
  --color-warning:              202 138   4;
  --color-warning-foreground:    38  38  38;
  --color-info:                  37  99 235;
  --color-info-foreground:      255 255 255;

  --color-status-active:         22 163  74;
  --color-status-pending:       202 138   4;
  --color-status-approved:       37  99 235;
  --color-status-rejected:      220  38  38;
  --color-status-expired:       115 115 115;

  --font-family-sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  --font-family-mono: 'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace;

  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
}

.dark {
  --color-background:            23  23  23;
  --color-foreground:           249 249 249;
  --color-card:                  38  38  38;
  --color-card-foreground:      249 249 249;
  --color-popover:               38  38  38;
  --color-popover-foreground:   249 249 249;

  --color-secondary:             56  56  56;
  --color-secondary-foreground: 249 249 249;
  --color-muted:                 56  56  56;
  --color-muted-foreground:     150 150 150;
  --color-accent:                56  56  56;
  --color-accent-foreground:    249 249 249;

  --color-border:                56  56  56;
  --color-input:                 82  82  82;
  --color-ring:                 251 121  53;
}

body {
  background-color: rgb(var(--color-background));
  color: rgb(var(--color-foreground));
  font-family: var(--font-family-sans);
  font-feature-settings: 'cv11', 'ss01';
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

---

## Visual character notes (for design replication)

The current system reads as **Firecrawl-inspired "terminal SaaS"**:

1. **Mono accents** are everywhere — `JetBrains Mono` is used for tab labels (`ROOMS`, `PICK DATE`), stat numbers (`3`, `5/5`), queue position (`#01`, `#02`), date stamps (`2026-09-22 · 9:00-10:00`), button labels (`refresh`, `sign out`).
2. **Sharp divider lines** between sections (`border-b border-border` after page header).
3. **Stat strip** is a `grid-cols-4` `gap-px bg-border` row of `bg-card` cells — the gap creates a hairline divider, giving a "spreadsheet" / "console" feel.
4. **All-caps uppercase tracking-wider micro-labels** (`PICK DATE`, `ROOMS`, `MEMBERS · 2`, `STATUS`, `APPLICANT`).
5. **Status pills** are full-row colored text on tinted backgrounds with a 1.5px status dot.
6. **Status left-border accent** on booking rows (`border-l-2 border-l-{color}`) — code-review style.

These are strong signals. The new design should preserve the **information density** (admin needs to scan many bookings fast) and the **mono accent** for technical data (queue position, time stamps, status) while shifting the overall visual feel to **calm-modern SaaS**: indigo/violet primary, off-white paper, softer shadows, rounded-lg, generous spacing.