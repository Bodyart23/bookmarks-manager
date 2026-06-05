import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import AddBookmarkModal from './AddBookmarkModal';
import { useBookmarks } from '@/hooks/useBookmarks';
import { activeBookmark } from '@/test/fixtures/bookmarks';
import { createBookmarksContext } from '@/test/mocks/bookmarksContext';
import { getFieldByName } from '@/test/test-utils';

vi.mock('@/hooks/useBookmarks');
vi.mock('@/context/ToastProvider', () => ({
  useToast: () => ({ showToast: vi.fn() }),
}));

const mockUseBookmarks = vi.mocked(useBookmarks);

const defaultProps = {
  mode: 'add' as const,
  title: 'Add a bookmark',
  description: 'Save a link with details.',
  isOpen: true,
  onClose: vi.fn(),
};

describe('AddBookmarkModal', () => {
  beforeEach(() => {
    mockUseBookmarks.mockReturnValue(createBookmarksContext());
    vi.clearAllMocks();
  });

  it('renders nothing when closed', () => {
    const { container } = render(<AddBookmarkModal {...defaultProps} isOpen={false} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders the form when open', () => {
    render(<AddBookmarkModal {...defaultProps} />);

    expect(screen.getByText('Add a bookmark')).toBeInTheDocument();
    expect(getFieldByName('title')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add Bookmark' })).toBeInTheDocument();
  });

  it('shows validation errors for an empty submit', async () => {
    const user = userEvent.setup();
    const addItem = vi.fn();
    mockUseBookmarks.mockReturnValue(createBookmarksContext({ addItem }));

    render(<AddBookmarkModal {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: 'Add Bookmark' }));

    expect(getFieldByName('title')).toHaveClass('error');
    expect(getFieldByName('description')).toHaveClass('error');
    expect(addItem).not.toHaveBeenCalled();
  });

  it('submits a new bookmark and closes', async () => {
    const user = userEvent.setup();
    const addItem = vi.fn().mockResolvedValue(activeBookmark);
    const onClose = vi.fn();
    mockUseBookmarks.mockReturnValue(createBookmarksContext({ addItem }));

    render(<AddBookmarkModal {...defaultProps} onClose={onClose} />);

    await user.type(getFieldByName('title'), 'New bookmark');
    await user.type(getFieldByName('description'), 'A useful resource');
    await user.type(getFieldByName('websiteUrl'), 'https://example.com');
    await user.type(getFieldByName('tags'), 'Tools, Learning');
    await user.click(screen.getByRole('button', { name: 'Add Bookmark' }));

    expect(addItem).toHaveBeenCalledOnce();
    expect(addItem).toHaveBeenCalledWith(
      expect.objectContaining({
        url: 'example.com',
      }),
    );
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('keeps the typed URL in the field but stores host on submit', async () => {
    const user = userEvent.setup();
    const addItem = vi.fn().mockResolvedValue(activeBookmark);
    mockUseBookmarks.mockReturnValue(createBookmarksContext({ addItem }));

    render(<AddBookmarkModal {...defaultProps} />);

    const urlField = getFieldByName('websiteUrl');
    await user.type(getFieldByName('title'), 'FM');
    await user.type(getFieldByName('description'), 'Challenges');
    await user.type(urlField, 'https://www.frontendmentor.io');
    await user.tab();

    expect(urlField).toHaveValue('https://www.frontendmentor.io');

    await user.type(getFieldByName('tags'), 'Learning');
    await user.click(screen.getByRole('button', { name: 'Add Bookmark' }));

    expect(addItem).toHaveBeenCalledWith(
      expect.objectContaining({
        url: 'frontendmentor.io',
      }),
    );
  });

  it('prefills fields in edit mode', () => {
    render(
      <AddBookmarkModal
        {...defaultProps}
        mode="edit"
        bookmark={activeBookmark}
        title="Edit bookmark"
      />,
    );

    expect(screen.getByDisplayValue(activeBookmark.title)).toBeInTheDocument();
    expect(screen.getByDisplayValue('https://www.react.dev')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save Bookmark' })).toBeInTheDocument();
  });
});
