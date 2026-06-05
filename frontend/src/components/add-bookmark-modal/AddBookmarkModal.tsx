import './AddBookmarkModal.css';
import ModalWindow from '../modal-window/ModalWindow';
import Input from '../input/Input';
import TextAreaWithCount from '../textarea/TextAreaWithCount';
import { useBookmarkForm } from '@/hooks/useBookmarkForm';
import type { Bookmark } from '@/types/Bookmark';

type AddBookmarkModalProps = {
  title: string;
  description: string;
  isOpen: boolean;
  onClose: () => void;
} & ({ mode: 'add' } | { mode: 'edit'; bookmark: Bookmark });

function AddBookmarkModal(props: AddBookmarkModalProps) {
  const { title, description, isOpen, onClose, mode } = props;
  const bookmark = mode === 'edit' ? props.bookmark : undefined;

  const { form, errors, isSubmitting, handleChange, handleSubmit, handleClose } = useBookmarkForm({
    isOpen,
    mode,
    bookmark,
    onClose,
  });

  if (!isOpen) {
    return null;
  }

  const submitLabel = mode === 'edit' ? 'Save Bookmark' : 'Add Bookmark';

  return (
    <ModalWindow isOpen={isOpen} onClose={handleClose}>
      <p className="title">{title}</p>
      <p className="description">{description}</p>
      <form className="add-form" onSubmit={handleSubmit} noValidate>
        <Input
          label="Title *"
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          isError={errors.title}
          disabled={isSubmitting}
        />
        <TextAreaWithCount
          label="Description *"
          name="description"
          maxLength={280}
          value={form.description}
          onChange={handleChange}
          placeholder=""
          isError={errors.description}
        />
        <Input
          label="Website URL *"
          type="url"
          name="websiteUrl"
          value={form.websiteUrl}
          onChange={handleChange}
          isError={errors.websiteUrl}
          disabled={isSubmitting}
          autoComplete="url"
        />
        <Input
          label="Tags *"
          type="text"
          name="tags"
          value={form.tags}
          onChange={handleChange}
          placeholder="e.g. Design, Learning, Tools"
          isError={errors.tags}
          disabled={isSubmitting}
        />
        <div className="add-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button type="submit" className="add-button" disabled={isSubmitting}>
            {isSubmitting ? 'Saving…' : submitLabel}
          </button>
        </div>
      </form>
    </ModalWindow>
  );
}

export default AddBookmarkModal;
