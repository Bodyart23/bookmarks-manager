import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Route, Routes } from 'react-router-dom';
import CreateAccountPage from './CreateAccountPage';
import { getFieldByName, renderWithProviders } from '@/test/test-utils';

const mockRegister = vi.fn();

vi.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({
    user: null,
    isAuthenticated: false,
    loading: false,
    login: vi.fn(),
    register: mockRegister,
    logout: vi.fn(),
  }),
}));

function renderCreateAccountRoutes() {
  return renderWithProviders(
    <Routes>
      <Route path="/create-account" element={<CreateAccountPage />} />
      <Route path="/home" element={<h1>Home page</h1>} />
      <Route path="/log-in" element={<h1>Login page</h1>} />
    </Routes>,
    { routerProps: { initialEntries: ['/create-account'] } },
  );
}

describe('CreateAccountPage', () => {
  beforeEach(() => {
    mockRegister.mockReset();
    mockRegister.mockResolvedValue(undefined);
  });

  it('renders the sign-up form', () => {
    renderCreateAccountRoutes();
    expect(screen.getByText('Create your account')).toBeInTheDocument();
  });

  it('shows validation errors when submitted empty', async () => {
    const user = userEvent.setup();
    renderCreateAccountRoutes();

    await user.click(screen.getByRole('button', { name: 'Create account' }));

    expect(screen.getByText('Create your account')).toBeInTheDocument();
    expect(mockRegister).not.toHaveBeenCalled();
    expect(screen.queryByRole('heading', { level: 1, name: 'Home page' })).not.toBeInTheDocument();
  });

  it('navigates to home when the form is valid', async () => {
    const user = userEvent.setup();
    renderCreateAccountRoutes();

    await user.type(getFieldByName('fullName'), 'Jane Doe');
    await user.type(getFieldByName('email'), 'jane@example.com');
    await user.type(getFieldByName('password'), 'password123');
    await user.click(screen.getByRole('button', { name: 'Create account' }));

    expect(mockRegister).toHaveBeenCalledWith('Jane Doe', 'jane@example.com', 'password123');
    expect(screen.getByRole('heading', { level: 1, name: 'Home page' })).toBeInTheDocument();
  });
});
