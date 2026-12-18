import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

/**
 * Locks the shadcn/ui token foundation in place. If any of these CSS
 * variables disappear from index.css, every UI surface breaks silently
 * because Tailwind v4 generates utility classes from them.
 */

// Resolve relative to this file so the test works under any CWD.
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const css = readFileSync(resolve(__dirname, '../index.css'), 'utf8');

const SEMANTIC_TOKENS = [
  '--color-background',
  '--color-foreground',
  '--color-card',
  '--color-card-foreground',
  '--color-popover',
  '--color-popover-foreground',
  '--color-primary',
  '--color-primary-foreground',
  '--color-secondary',
  '--color-secondary-foreground',
  '--color-muted',
  '--color-muted-foreground',
  '--color-accent',
  '--color-accent-foreground',
  '--color-destructive',
  '--color-destructive-foreground',
  '--color-success',
  '--color-success-foreground',
  '--color-warning',
  '--color-warning-foreground',
  '--color-info',
  '--color-info-foreground',
  '--color-border',
  '--color-input',
  '--color-ring',
];

const STATUS_TOKENS = [
  '--color-status-active',
  '--color-status-pending',
  '--color-status-approved',
  '--color-status-rejected',
  '--color-status-expired',
];

const RADIUS_TOKENS = ['--radius-sm', '--radius-md', '--radius-lg'];

describe('design tokens — index.css', () => {
  it('declares every semantic token (shadcn set)', () => {
    for (const token of SEMANTIC_TOKENS) {
      expect(css, `missing semantic token: ${token}`).toMatch(
        new RegExp(`${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`),
      );
    }
  });

  it('declares the booking status tokens', () => {
    for (const token of STATUS_TOKENS) {
      expect(css, `missing status token: ${token}`).toMatch(
        new RegExp(`${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`),
      );
    }
  });

  it('exposes the radius scale', () => {
    for (const token of RADIUS_TOKENS) {
      expect(css, `missing radius token: ${token}`).toMatch(
        new RegExp(`${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`),
      );
    }
  });

  it('maps theme colors to the oklch source variables', () => {
    expect(css).toMatch(/--color-background:\s*var\(--background\)/);
    expect(css).toMatch(/--color-primary:\s*var\(--primary\)/);
  });

  it('stores source colors as oklch (so opacity + dark mode work)', () => {
    expect(css).toMatch(/--background:\s*oklch\(/);
    expect(css).toMatch(/--primary:\s*oklch\(/);
  });

  it('keeps the slot-* status classes (TimeSlotGrid still uses them)', () => {
    for (const cls of ['.slot-active', '.slot-pending', '.slot-approved', '.slot-expired']) {
      expect(css, `slot class removed: ${cls}`).toContain(cls);
    }
  });
});
