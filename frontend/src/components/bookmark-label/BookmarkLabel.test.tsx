import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import BookmarkLabel from './BookmarkLabel';

describe('BookmarkLabel', () => {
  it('renders the app title and icon', () => {
    render(<BookmarkLabel />);

    expect(screen.getByRole('heading', { level: 3, name: 'Bookmark Manager' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Bookmark' })).toBeInTheDocument();
  });
});
