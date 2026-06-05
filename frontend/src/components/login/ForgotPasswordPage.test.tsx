import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Route, Routes } from 'react-router-dom';
import ForgotPasswordPage from './ForgotPasswordPage';
import { getFieldByName, renderWithProviders } from '@/test/test-utils';

const mockRequestPasswordReset = vi.fn();

vi.mock('@/api/authApi', () => ({
  requestPasswordReset: (...args: unknown[]) => mockRequestPasswordReset(...args),
}));

function renderForgotPasswordRoutes() {
  return renderWithProviders(
    <Routes>
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<h1>Reset password page</h1>} />
      <Route path="/log-in" element={<h1>Login page</h1>} />
    </Routes>,
    { routerProps: { initialEntries: ['/forgot-password'] } },
  );
}

describe('ForgotPasswordPage', () => {
  beforeEach(() => {
    mockRequestPasswordReset.mockReset();
    mockRequestPasswordReset.mockResolvedValue({ message: 'Email verified' });
  });

  it('renders the forgot password form', () => {
    renderForgotPasswordRoutes();
    expect(screen.getByText('Forgot your password?')).toBeInTheDocument();
  });

  it('navigates to reset password when email is verified', async () => {
    const user = userEvent.setup();
    renderForgotPasswordRoutes();

    await user.type(getFieldByName('email'), 'user@example.com');
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    expect(mockRequestPasswordReset).toHaveBeenCalledWith('user@example.com');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Reset password page' }),
    ).toBeInTheDocument();
  });

  it('does not submit when email is empty', async () => {
    const user = userEvent.setup();
    renderForgotPasswordRoutes();

    await user.click(screen.getByRole('button', { name: 'Continue' }));

    expect(mockRequestPasswordReset).not.toHaveBeenCalled();
    expect(screen.getByText('Forgot your password?')).toBeInTheDocument();
  });
});
