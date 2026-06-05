import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ArchiveIcon from './ArchiveIcon';
import BurgerMenuIcon from './BurgerMenuIcon';
import CalendarIcon from './CalendarIcon';
import CheckIcon from './CheckIcon';
import DeleteIcon from './DeleteIcon';
import DotsIcon from './Dots';
import EditIcon from './EditIcon';
import HomeIcon from './HomeIcon';
import Icon from './Icon';
import LogoutIcon from './LogoutIcon';
import MoonIcon from './MoonIcon';
import PinIcon from './PinIcon';
import SortIcon from './SortIcon';
import SunIcon from './SunIcon';
import ThemeIcon from './ThemeIcon';
import TimeIcon from './TimeIcon';
import UnarchiveIcon from './UnarchiveIcon';
import UnpinIcon from './UnpinIcon';
import WatchIcon from './WatchIcon';

const standardIcons = [
  { name: 'ArchiveIcon', Component: ArchiveIcon, label: 'Archive' },
  { name: 'BurgerMenuIcon', Component: BurgerMenuIcon, label: 'Menu' },
  { name: 'CalendarIcon', Component: CalendarIcon, label: 'Calendar' },
  { name: 'CheckIcon', Component: CheckIcon, label: 'Check mark' },
  { name: 'DeleteIcon', Component: DeleteIcon, label: 'Delete' },
  { name: 'EditIcon', Component: EditIcon, label: 'Edit' },
  { name: 'HomeIcon', Component: HomeIcon, label: 'Home' },
  { name: 'Icon', Component: Icon, label: 'Bookmark' },
  { name: 'LogoutIcon', Component: LogoutIcon, label: 'Logout' },
  { name: 'MoonIcon', Component: MoonIcon, label: 'Moon' },
  { name: 'PinIcon', Component: PinIcon, label: 'Pin' },
  { name: 'SortIcon', Component: SortIcon, label: 'Sort' },
  { name: 'SunIcon', Component: SunIcon, label: 'Sun' },
  { name: 'ThemeIcon', Component: ThemeIcon, label: 'Theme' },
  { name: 'TimeIcon', Component: TimeIcon, label: 'Clock' },
  { name: 'UnarchiveIcon', Component: UnarchiveIcon, label: 'Unarchive' },
  { name: 'UnpinIcon', Component: UnpinIcon, label: 'Unpin' },
  { name: 'WatchIcon', Component: WatchIcon, label: 'Views' },
] as const;

describe('Icon components', () => {
  describe.each(standardIcons)('$name', ({ Component, label }) => {
    it('renders with the default accessible name', () => {
      render(<Component />);
      expect(screen.getByRole('img', { name: label })).toBeInTheDocument();
    });

    it('supports a custom aria label', () => {
      render(<Component ariaLabel="Custom label" />);
      expect(screen.getByRole('img', { name: 'Custom label' })).toBeInTheDocument();
    });
  });

  describe('DotsIcon', () => {
    it('renders and handles click', async () => {
      const user = userEvent.setup();
      const onClickHandler = vi.fn();

      render(<DotsIcon onClickHandler={onClickHandler} className="dots" />);

      await user.click(screen.getByRole('img', { name: 'More actions' }));
      expect(onClickHandler).toHaveBeenCalledOnce();
    });
  });
});
