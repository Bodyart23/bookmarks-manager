import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from '@/context/ThemeProvider';
import SwitchTheme from './SwitchTheme';

describe('SwitchTheme', () => {
  it('toggles theme when clicked', async () => {
    const user = userEvent.setup();
    localStorage.setItem('theme', 'light');

    const { container } = render(
      <ThemeProvider>
        <SwitchTheme />
      </ThemeProvider>,
    );

    const toggle = container.querySelector('.switch')!;
    expect(toggle).not.toHaveClass('on');

    await user.click(toggle);
    expect(toggle).toHaveClass('on');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(screen.getByRole('img', { name: 'Sun' })).toBeInTheDocument();
  });
});
