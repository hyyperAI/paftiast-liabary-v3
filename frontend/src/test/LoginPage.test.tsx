import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import LoginPage from '../pages/LoginPage';

// ── Mocks ───────────────────────────────────────────────────────────────────
// Mock the AuthContext so we don't pull in the real provider (and its
// localStorage + redirect side effects). We expose the same shape the
// LoginPage actually consumes.
vi.mock('../contexts/AuthContext', () => ({
  useAuth: () => ({
    login: vi.fn(),
    logout: vi.fn(),
    user: null,
    token: null,
    userType: 'STUDENT',
    isAuthenticated: false,
    isAdmin: false,
  }),
}));

// Mock the API so login attempts don't hit the network.
const loginAdmin = vi.fn();
vi.mock('../lib/api', () => ({
  auth: {
    loginAdmin: (...args: unknown[]) => loginAdmin(...args),
  },
}));

// Centralised render so each test gets the same Router + QueryClient context.
function renderLogin() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('<LoginPage />', () => {
  beforeEach(() => {
    loginAdmin.mockReset();
  });

  it('renders the split-screen structure with a brand panel and a form', () => {
    const { container } = renderLogin();

    // Brand panel — present, decorative (aria-hidden), desktop-only.
    const brandPanel = container.querySelector('aside[aria-hidden="true"]');
    expect(brandPanel).toBeInTheDocument();
    expect(brandPanel).toHaveClass('lg:flex');

    // Form region is the announced landmark for the login form.
    expect(
      screen.getByRole('main', { name: /login form/i }),
    ).toBeInTheDocument();
  });

  it('renders the form fields with semantic copy', () => {
    renderLogin();

    expect(screen.getByRole('heading', { name: /admin sign in/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/registration number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login as admin/i })).toBeInTheDocument();
  });

  it('shows validation errors when fields are submitted empty', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.click(screen.getByRole('button', { name: /login as admin/i }));

    expect(await screen.findByText(/registration number is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/password is required/i)).toBeInTheDocument();
    // API must not have been called when client-side validation fails.
    expect(loginAdmin).not.toHaveBeenCalled();
  });

  it('calls auth.loginAdmin with the entered credentials on submit', async () => {
    loginAdmin.mockResolvedValue({ success: true, data: { token: 't', user: {} } });
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText(/registration number/i), '2021-CS-001');
    await user.type(screen.getByLabelText(/^password$/i), 'secret');
    await user.click(screen.getByRole('button', { name: /login as admin/i }));

    expect(loginAdmin).toHaveBeenCalledWith('2021-CS-001', 'secret');
  });

  it('shows an error banner when the login API rejects', async () => {
    loginAdmin.mockRejectedValue(new Error('Invalid credentials'));
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText(/registration number/i), '2021-CS-001');
    await user.type(screen.getByLabelText(/^password$/i), 'wrong');
    await user.click(screen.getByRole('button', { name: /login as admin/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/invalid credentials/i);
  });
});
