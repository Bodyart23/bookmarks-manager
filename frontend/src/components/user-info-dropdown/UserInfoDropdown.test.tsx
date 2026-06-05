import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Route, Routes } from 'react-router-dom';
import UserInfoDropdown from './UserInfoDropdown';
import { renderWithProviders } from '@/test/test-utils';

const mockLogout = vi.fn();

vi.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({
    user: {
      id: 1,
      fullName: 'Bohdan Dehtiar',
      email: 'bohdan.dehtiar@gmail.com',
    },
    isAuthenticated: true,
    loading: false,
    login: vi.fn(),
    register: vi.fn(),
    logout: mockLogout,
  }),
}));

function renderDropdown(initialEntry = '/home') {
  return renderWithProviders(
    <Routes>
      <Route path="/home" element={<UserInfoDropdown />} />
      <Route path="/log-in" element={<h1>Login page</h1>} />
    </Routes>,
    { routerProps: { initialEntries: [initialEntry] }, withTheme: true },
  );
}

describe('UserInfoDropdown', () => {
  it('opens the menu and shows user details', async () => {
    const user = userEvent.setup();
    const { container } = renderDropdown();

    await user.click(container.querySelector('.user-icon')!);

    expect(screen.getByText('Bohdan Dehtiar')).toBeInTheDocument();
    expect(screen.getByText('bohdan.dehtiar@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('Theme')).toBeInTheDocument();
  });

  it('logs out to the login page', async () => {
    const user = userEvent.setup();
    const { container } = renderDropdown();

    await user.click(container.querySelector('.user-icon')!);
    await user.click(screen.getByRole('button', { name: /Logout/i }));

    expect(mockLogout).toHaveBeenCalled();
    expect(screen.getByRole('heading', { level: 1, name: 'Login page' })).toBeInTheDocument();
  });
});
