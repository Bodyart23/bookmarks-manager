import './HomePage.css';
import SearchInput from '../search/SearchInput';
import { useState, useMemo, useCallback, useRef } from 'react';
import BookmarksContainer from '../bookmarks-container/BookmarksContainer';
import AddBookmarkModal from '../add-bookmark-modal/AddBookmarkModal';
import { useBookmarks } from '@/hooks/useBookmarks';
import UserInfoDropdown from '../user-info-dropdown/UserInfoDropdown';
import ArchiveIcon from '../icon/ArchiveIcon';
import HomeIcon from '../icon/HomeIcon';
import BurgerMenuIcon from '../icon/BurgerMenuIcon';
import SortDropdown from '../sort-dropdown/SortDropdown';
import { PageOption } from '@/types/PageOption';
import Sidebar from '../sidebar/Sidebar';
import { SortAction } from '@/types/SortActionTypes';

const pages: PageOption[] = [
  { name: 'Home', pageTitle: 'All bookmarks', icon: <HomeIcon /> },
  { name: 'Archived', pageTitle: 'Archived bookmarks', icon: <ArchiveIcon /> },
];

const sortActions: { action: SortAction }[] = [
  { action: 'Recently added' },
  { action: 'Most viewed' },
];

function HomePage() {
  const {
    bookmarks,
    loading,
    loadingMore,
    hasMore,
    error,
    reloadBookmarks,
    loadMoreBookmarks,
  } = useBookmarks();
  const [isSideBarOpen, setIsSidebarOpen] = useState(false);
  const [selectedPage, setSelectedPage] = useState<PageOption>(pages[0]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortAction>(sortActions[0].action);
  const [searchInput, setSearchInput] = useState('');
  const [openAddNew, setOpenAddNew] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const isArchivedView = selectedPage.name === 'Archived';

  const lastElementRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading || loadingMore || !hasMore) {
        return;
      }

      if (observerRef.current) {
        observerRef.current.disconnect();
      }

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0]?.isIntersecting) {
          loadMoreBookmarks();
        }
      });

      if (node) {
        observerRef.current.observe(node);
      }
    },
    [loading, loadingMore, hasMore, loadMoreBookmarks],
  );

  const bookmarksForPage = useMemo(() => {
    const filtered = isArchivedView
      ? bookmarks.filter((b) => b.archived)
      : bookmarks.filter((b) => !b.archived);
    return [...filtered].sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [isArchivedView, bookmarks]);

  const tagOptions = useMemo(() => {
    const counts: Record<string, number> = {};
    bookmarksForPage.forEach((b) => {
      b.tags.forEach((t) => {
        counts[t] = (counts[t] ?? 0) + 1;
      });
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [bookmarksForPage]);

  const filteredBookmarks = useMemo(() => {
    if (selectedTags.length === 0 && searchInput === '') return bookmarksForPage;
    const wanted = new Set(selectedTags);
    return bookmarksForPage.filter((b) => {
      if (!wanted.size) {
        return b.title.toLowerCase().includes(searchInput.toLowerCase());
      }
      return (
        b.tags.some((t) => wanted.has(t)) &&
        b.title.toLowerCase().includes(searchInput.toLowerCase())
      );
    });
  }, [bookmarksForPage, selectedTags, searchInput]);

  const displayedBookmarks = useMemo(() => {
    const list = [...filteredBookmarks];

    list.sort((a, b) => {
      if (!isArchivedView) {
        const pinDiff = Number(b.pinned) - Number(a.pinned);
        if (pinDiff !== 0) return pinDiff;
      }
      if (sortBy === 'Most viewed') {
        return (b.views ?? 0) - (a.views ?? 0);
      }
      return (b.timestamp ?? 0) - (a.timestamp ?? 0);
    });
    return list;
  }, [filteredBookmarks, sortBy, isArchivedView]);

  const handleSelectPage = useCallback(
    (pageOption: PageOption) => {
      setSelectedPage(pageOption);
      setSelectedTags([]);
      setSearchInput('');
      reloadBookmarks(pageOption.name === 'Archived');
    },
    [reloadBookmarks],
  );

  function toggleTag(tagName: string) {
    setSelectedTags((prev) =>
      prev.includes(tagName) ? prev.filter((t) => t !== tagName) : [...prev, tagName],
    );
  }

  const onSortSelected = useCallback((action: SortAction) => {
    setSortBy(action);
  }, []);

  const showInitialLoading = loading && bookmarks.length === 0;

  return (
    <>
      <Sidebar
        isOpen={isSideBarOpen}
        onClose={() => setIsSidebarOpen(false)}
        selectPage={handleSelectPage}
        selectedPage={selectedPage}
        selectedTags={selectedTags}
        onToggleTag={toggleTag}
        pages={pages}
        tags={tagOptions}
      />
      <div className="home-page">
        <header>
          <div className="menu-container">
            <button
              type="button"
              className={`burger-menu ${isSideBarOpen ? 'fade-out' : ''}`}
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <BurgerMenuIcon />
            </button>
            <SearchInput value={searchInput} onSearchChange={setSearchInput} />
          </div>
          <div className="logout-section">
            <button type="button" className="add-bookmark" onClick={() => setOpenAddNew(true)}>
              <span className="add-icon">+</span>
              <span className="add-text"> Add Bookmark</span>
            </button>
            <UserInfoDropdown />
          </div>
        </header>
        <div className="bookmarks-header">
          {!selectedTags.length ? (
            <h3>{selectedPage.pageTitle}</h3>
          ) : (
            <h3>
              Bookmarks tagged: <span>{selectedTags.join(', ')}</span>
            </h3>
          )}
          <SortDropdown
            sortActions={sortActions}
            sortHandler={onSortSelected}
            selectedAction={sortBy}
          />
        </div>
        {showInitialLoading && <p className="bookmarks-status">Loading bookmarks…</p>}
        {error && (
          <p className="bookmarks-status bookmarks-status--error">
            {error}.{' '}
            <button type="button" onClick={() => reloadBookmarks(isArchivedView)}>
              Retry
            </button>
          </p>
        )}
        {!showInitialLoading && !error && (
          <>
            <BookmarksContainer
              bookmarks={displayedBookmarks}
              lastElementRef={hasMore ? lastElementRef : undefined}
            />
            {loadingMore && <p className="bookmarks-status">Loading more bookmarks…</p>}
          </>
        )}

        <AddBookmarkModal
          mode="add"
          title="Add a bookmark"
          description="Save a link with details to keep your collection organized. We extract the favicon automatically from the URL."
          isOpen={openAddNew}
          onClose={() => setOpenAddNew(false)}
        />
      </div>
    </>
  );
}

export default HomePage;
