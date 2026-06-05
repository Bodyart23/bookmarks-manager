import { BookmarkActionType } from '@/types/BookmarkActionType';
import ModalWindow from '../modal-window/ModalWindow';
import './ConfirmModal.css';
import { DropdownAction } from '@/types/DropdownAction';

type ConfirmModalProps = {
  isOpen: boolean;
  action: DropdownAction;
  onClose: () => void;
  onConfirm: (action: BookmarkActionType) => void;
};

function ConfirmModal({ isOpen, action, onClose, onConfirm}: ConfirmModalProps) {
  return (
    <ModalWindow isOpen={isOpen} onClose={onClose}>
      <h3 className="confirm-title">{action.action} bookmark</h3>
      <p className="confirm-description">{action.description}</p>

      <div className="actions">
        <button type="button" className="cancel" onClick={onClose}>
          Cancel
        </button>
        <button
          type="button"
          className={`confirm ${action.action === 'Delete' ? 'delete' : ''}`}
          onClick={() => onConfirm(action.action)}
        >
          {action.name}
        </button>
      </div>
    </ModalWindow>
  );
}

export default ConfirmModal;
