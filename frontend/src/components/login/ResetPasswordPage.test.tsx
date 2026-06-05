import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Route, Routes } from 'react-router-dom';
import ResetPasswordPage from './ResetPasswordPage';
import { getFieldByName, renderWithProviders } from '@/test/test-utils';

const mockResetPassword = vi.fn();

vi.mock('@/api/authApi', () => ({
  resetPassword: (...args: unknown[]) => mockResetPassword(...args),
}));

function renderResetPasswordRoutes(initialEntry = '/reset-password') {
  return renderWithProviders(
    <Routes>
      <Route path="/forgot-password" element={<h1>Forgot password page</h1>} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/log-in" element={<h1>Login page</h1>} />
    </Routes>,
    {
      routerProps: {
        initialEntries: [
          { pathname: '/reset-password', state: { email: 'user@example.com' } },
        ],
      },
    },
  );
}

describe('ResetPasswordPage', () => {
  beforeEach(() => {
    mockResetPassword.mockReset();
    mockResetPassword.mockResolvedValue({ message: 'Password updated successfully' });
  });

  it('renders the reset password form with the selected email', () => {
    renderResetPasswordRoutes();
    expect(screen.getByText('Reset Your Password')).toBeInTheDocument();
    expect(screen.getByText('user@example.com')).toBeInTheDocument();
  });

  it('redirects to forgot password when email is missing', () => {
    renderWithProviders(
      <Routes>
        <Route path="/forgot-password" element={<h1>Forgot password page</h1>} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Routes>,
      { routerProps: { initialEntries: ['/reset-password'] } },
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Forgot password page' })).toBeInTheDocument();
  });

  it('does not submit when passwords do not match', async () => {
    const user = userEvent.setup();
    renderResetPasswordRoutes();

    await user.type(getFieldByName('password'), 'password123');
    await user.type(getFieldByName('confirmPassword'), 'different');
    await user.click(screen.getByRole('button', { name: 'Reset password' }));

    expect(mockResetPassword).not.toHaveBeenCalled();
    expect(screen.getByText('Reset Your Password')).toBeInTheDocument();
  });

  it('navigates to login when reset succeeds', async () => {
    const user = userEvent.setup();
    renderResetPasswordRoutes();

    await user.type(getFieldByName('password'), 'password123');
    await user.type(getFieldByName('confirmPassword'), 'password123');
    await user.click(screen.getByRole('button', { name: 'Reset password' }));

    expect(mockResetPassword).toHaveBeenCalledWith({
      email: 'user@example.com',
      password: 'password123',
    });
    expect(screen.getByRole('heading', { level: 1, name: 'Login page' })).toBeInTheDocument();
  });
});
