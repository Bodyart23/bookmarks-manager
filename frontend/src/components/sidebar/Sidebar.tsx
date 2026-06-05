import type { ReactNode } from 'react';
import BookmarkLabel from '../bookmark-label/BookmarkLabel';
import './Sidebar.css';
import { PageOption } from '@/types/PageOption';
import { TagOption } from '@/types/TagOption';

type SidebarProps = {
  pages: PageOption[];
  tags: TagOption[];
  isOpen: boolean;
  onClose: () => void;
  selectPage: (page: PageOption) => void;
  selectedPage: PageOption;
  selectedTags: string[];
  onToggleTag: (tagName: string) => void;
};

function Sidebar({
  pages,
  tags,
  isOpen,
  onClose,
  selectPage,
  selectedPage,
  selectedTags,
  onToggleTag,
}: SidebarProps) {
  return (
    <aside
      id="sidebar-navigation"
      className={`sidebar ${isOpen ? 'open' : ''}`}
      aria-label="Bookmark navigation"
    >
      <div className="sidebar-inner">
        <div className="label">
          <BookmarkLabel />
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close navigation menu">
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <menu className="sidebar-menu" aria-label="Pages">
          {pages.map((page) => (
            <button
              key={page.name}
              type="button"
              className={`sidebar-item ${selectedPage.name === page.name ? 'active' : ''}`}
              onClick={() => selectPage(page)}
              aria-label={`View ${page.name} bookmarks`}
              aria-current={selectedPage.name === page.name ? 'page' : undefined}
            >
              <span aria-hidden="true">{page.icon}</span>
              <span>{page.name}</span>
            </button>
          ))}
        </menu>
        <div className="tags-container" role="group" aria-label="Filter by tags">
          <p className="tags-label">TAGS</p>
          {tags.map((tag) => (
            <label key={tag.name} className="tag-item">
              <div className="tag-item-main">
                <input
                  type="checkbox"
                  className="tag-checkbox-input"
                  checked={selectedTags.includes(tag.name)}
                  onChange={() => onToggleTag(tag.name)}
                  aria-label={`Filter by ${tag.name}, ${tag.count} bookmarks`}
                />
                <span className="tag-checkbox-ui" aria-hidden="true" />
                <span className="tag-name">{tag.name}</span>
              </div>
              <span className="tag-count">{tag.count}</span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
