import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Route, Routes } from 'react-router-dom';
import LoginPage from './LoginPage';
import { getFieldByName, renderWithProviders } from '@/test/test-utils';

const mockLogin = vi.fn();

vi.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({
    user: null,
    isAuthenticated: false,
    loading: false,
    login: mockLogin,
    register: vi.fn(),
    logout: vi.fn(),
  }),
}));

function renderLoginRoutes(initialEntry = '/log-in') {
  return renderWithProviders(
    <Routes>
      <Route path="/log-in" element={<LoginPage />} />
      <Route path="/home" element={<h1>Home page</h1>} />
      <Route path="/forgot-password" element={<h1>Forgot password page</h1>} />
      <Route path="/create-account" element={<h1>Create account page</h1>} />
    </Routes>,
    { routerProps: { initialEntries: [initialEntry] } },
  );
}

describe('LoginPage', () => {
  beforeEach(() => {
    mockLogin.mockReset();
    mockLogin.mockResolvedValue(undefined);
  });

  it('renders the login form', () => {
    renderLoginRoutes();
    expect(screen.getByText('Log in to your account')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Log In' })).toBeInTheDocument();
  });

  it('navigates to home when credentials are provided', async () => {
    const user = userEvent.setup();
    renderLoginRoutes();

    await user.type(getFieldByName('email'), 'user@example.com');
    await user.type(getFieldByName('password'), 'secret');
    await user.click(screen.getByRole('button', { name: 'Log In' }));

    expect(mockLogin).toHaveBeenCalledWith('user@example.com', 'secret');
    expect(screen.getByRole('heading', { level: 1, name: 'Home page' })).toBeInTheDocument();
  });

  it('does not navigate when the form is empty', async () => {
    const user = userEvent.setup();
    renderLoginRoutes();

    await user.click(screen.getByRole('button', { name: 'Log In' }));
    expect(mockLogin).not.toHaveBeenCalled();
    expect(screen.getByText('Log in to your account')).toBeInTheDocument();
  });
});
