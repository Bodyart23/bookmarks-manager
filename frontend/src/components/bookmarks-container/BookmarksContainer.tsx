import './BookmarksContainer.css';
import type { RefCallback } from 'react';
import BookmarkCard from '../bookmark-card/BookmarkCard';
import { Bookmark } from '@/types/Bookmark';

type BookmarksProps = {
  bookmarks: Bookmark[];
  lastElementRef?: RefCallback<HTMLDivElement>;
};

function BookmarksContainer({ bookmarks, lastElementRef }: BookmarksProps) {
  return (
    <div className="bookmarks-container">
      {bookmarks.map((bookmark, index) => (
        <BookmarkCard
          key={bookmark.id}
          bookmark={bookmark}
          cardRef={index === bookmarks.length - 1 ? lastElementRef : undefined}
        />
      ))}
    </div>
  );
}

export default BookmarksContainer;
