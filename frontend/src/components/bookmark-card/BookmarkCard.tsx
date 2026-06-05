import './BookmarkCard.css';
import { useMemo, useState } from 'react';
import { useBookmarks } from '@/hooks/useBookmarks';
import AddBookmarkModal from '../add-bookmark-modal/AddBookmarkModal';
import ConfirmModal from '../confirm-modal/ConfirmModal';
import VisitIcon from '../icon/VisitIcon';
import CopyIcon from '../icon/CopyIcon';
import EditIcon from '../icon/EditIcon';
import UnpinIcon from '../icon/UnpinIcon';
import ArchiveIcon from '../icon/ArchiveIcon';
import UnarchiveIcon from '../icon/UnarchiveIcon';
import DeleteIcon from '../icon/DeleteIcon';
import PinIcon from '../icon/PinIcon';
import WatchIcon from '../icon/WatchIcon';
import TimeIcon from '../icon/TimeIcon';
import CalendarIcon from '../icon/CalendarIcon';
import { useToast } from '@/context/ToastProvider';
import type { Bookmark } from '@/types/Bookmark';
import { BookmarkActionType } from '@/types/BookmarkActionType';
import { DropdownAction } from '@/types/DropdownAction';
import ActionDropdown from '../actions-dropdown/ActionDropdown';
import { getSafeVisitUrl, copySafeBookmarkUrl } from '@/lib/bookmarkUrl';

const Actions = {
  VISIT: 'Visit',
  COPY: 'Copy URL',
  EDIT: 'Edit',
  PIN: 'Pin',
  UNPIN: 'Unpin',
  DELETE: 'Delete',
  ARCHIVE: 'Archive',
  UNARCHIVE: 'Unarchive',
} as const satisfies Record<string, BookmarkActionType>;

const actions: DropdownAction[] = [
  { action: Actions.VISIT, name: 'Visit', icon: <VisitIcon />, archived: false },
  { action: Actions.COPY, name: 'Copy URL', icon: <CopyIcon />, archived: false },
  { action: Actions.EDIT, name: 'Edit', icon: <EditIcon />, archived: false },
  { action: Actions.PIN, name: 'Pin', icon: <PinIcon />, archived: false },
  { action: Actions.UNPIN, name: 'Unpin', icon: <UnpinIcon />, archived: false },
  {
    action: Actions.ARCHIVE,
    name: 'Archive',
    description: 'Are you sure you want to archive this bookmark?',
    icon: <ArchiveIcon />,
    archived: false,
  },
  {
    action: Actions.DELETE,
    name: 'Delete permanently',
    description: 'Are you sure you want to delete this bookmark?',
    icon: <DeleteIcon />,
    archived: true,
  },
  {
    action: Actions.UNARCHIVE,
    name: 'Unarchive',
    description: 'Move this bookmark back to your active list?',
    icon: <UnarchiveIcon />,
    archived: true,
  },
];

type BookmarkCardProps = {
  bookmark: Bookmark;
  cardRef?: (node: HTMLDivElement | null) => void;
};

function BookmarkCard({ bookmark, cardRef }: BookmarkCardProps) {
  const { deleteItem, toggleArchived, togglePinned } = useBookmarks();
  const { showToast } = useToast();
  const [openAddNew, setOpenAddNew] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [confirmAction, setConfirmAction] = useState<DropdownAction | null>(null);

  const actionsForCard = useMemo(
    () =>
      actions
        .filter((action) => action.archived === bookmark.archived)
        .filter((action) =>
          bookmark.pinned ? action.action !== Actions.PIN : action.action !== Actions.UNPIN,
        ),
    [bookmark.archived, bookmark.pinned],
  );

  async function actionHandler(action: BookmarkActionType) {
    if (action === Actions.DELETE) {
      const deleteAction = actions.find((item) => item.action === Actions.DELETE);
      if (deleteAction) setConfirmAction(deleteAction);
      setOpenConfirm(true);
    }

    if (action === Actions.ARCHIVE || action === Actions.UNARCHIVE) {
      const selectedAction = actions.find((item) => item.action === action);
      if (selectedAction) setConfirmAction(selectedAction);
      setOpenConfirm(true);
    }

    if (action === Actions.PIN || action === Actions.UNPIN) {
      try {
        await togglePinned(bookmark.id);
        if (action === Actions.PIN) showToast('Bookmark pinned to top.', <PinIcon />);
        if (action === Actions.UNPIN) showToast('Bookmark unpinned from top.', <UnpinIcon />);
      } catch {
        showToast('Something went wrong. Please try again.', <PinIcon />);
      }
    }

    if (action === Actions.EDIT) {
      setOpenAddNew(true);
    }

    if (action === Actions.VISIT) {
      const href = getSafeVisitUrl(bookmark.url);
      if (!href) {
        showToast('Invalid or unsafe URL.', <VisitIcon />);
        return;
      }

      const tab = window.open(href, '_blank', 'noopener,noreferrer');
      if (!tab) {
        showToast('Could not open link. Check your popup blocker.', <VisitIcon />);
      }
    }

    if (action === Actions.COPY) {
      const result = await copySafeBookmarkUrl(bookmark.url);
      if (result === 'copied') {
        showToast('URL copied to clipboard.', <CopyIcon />);
      } else if (result === 'invalid') {
        showToast('Invalid or unsafe URL.', <CopyIcon />);
      } else {
        showToast('Could not copy URL. Check clipboard permissions.', <CopyIcon />);
      }
    }
  }

  async function handleConfirmActions(action: BookmarkActionType) {
    try {
      if (action === Actions.DELETE) {
        await deleteItem(bookmark.id);
        showToast('Bookmark deleted.', <DeleteIcon />);
      }

      if (action === Actions.ARCHIVE || action === Actions.UNARCHIVE) {
        await toggleArchived(bookmark.id);
        if (action === Actions.ARCHIVE) showToast('Bookmark archived.', <ArchiveIcon />);
        if (action === Actions.UNARCHIVE) showToast('Bookmark restored.', <UnarchiveIcon />);
      }
    } catch {
      showToast('Something went wrong. Please try again.', <DeleteIcon />);
    }
    setOpenConfirm(false);
  }

  return (
    <article className="bookmark-container" aria-label={`${bookmark.title}, ${bookmark.url}`}>
      <div ref={cardRef} className="bookmark-header">
        <div className='heater-text'>
          <p className="title">{bookmark.title}</p>
          <p className="url">{bookmark.url}</p>
        </div>
        <ActionDropdown actions={actionsForCard} onActionClicked={actionHandler} />
      </div>
      <div className="bookmark-content">
        <p>{bookmark.description}</p>
        <div className="tags">
          {bookmark.tags.map((tag: string) => (
            <div key={tag} className="tag">
              {tag}
            </div>
          ))}
        </div>
      </div>
      <div className="bookmark-footer">
        <div className="info">
          <div>
            <WatchIcon />
            {bookmark.views}
          </div>
          <div>
            <TimeIcon />
            {bookmark.time}
          </div>
          <div>
            <CalendarIcon />
            {bookmark.date}
          </div>
        </div>
        {bookmark.pinned && <PinIcon />}
        {bookmark.archived && <div className="tag">Archived</div>}
      </div>
      {openAddNew && (
        <AddBookmarkModal
          mode="edit"
          bookmark={bookmark}
          title="Edit bookmark"
          description="Update your saved link details — change the title, description, URL, or tags anytime."
          isOpen={openAddNew}
          onClose={() => setOpenAddNew(false)}
        />
      )}
      {openConfirm && confirmAction && (
        <ConfirmModal
          isOpen={openConfirm}
          onClose={() => setOpenConfirm(false)}
          onConfirm={handleConfirmActions}
          action={confirmAction}
        />
      )}
    </article>
  );
}

export default BookmarkCard;
