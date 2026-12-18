import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../components/ui/button';
import { Spinner } from '../components/ui/spinner';

/**
 * Cheap smoke render of the shadcn Button to prove the Vitest + RTL
 * pipeline works against the real React components. This will catch
 * regressions in import paths, class-merging, and event wiring.
 */
describe('<Button />', () => {
  it('renders its children', () => {
    render(<Button>Login as Admin</Button>);
    expect(screen.getByRole('button', { name: /login as admin/i })).toBeInTheDocument();
  });

  it('fires onClick when clicked', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    fireEvent.click(screen.getByRole('button', { name: /click me/i }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders a disabled loading state composed with a Spinner', () => {
    render(
      <Button disabled>
        <Spinner data-icon="inline-start" />
        Logging in...
      </Button>,
    );
    const btn = screen.getByRole('button');
    expect(btn).toBeDisabled();
    expect(btn).toHaveTextContent('Logging in...');
  });

  it('does not fire onClick when disabled', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick} disabled>Go</Button>);
    fireEvent.click(screen.getByRole('button', { name: /go/i }));
    expect(onClick).not.toHaveBeenCalled();
  });
});
