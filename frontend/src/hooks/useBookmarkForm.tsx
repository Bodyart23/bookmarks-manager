import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import CheckIcon from '@/components/icon/CheckIcon';
import { useBookmarks } from '@/hooks/useBookmarks';
import { useToast } from '@/context/ToastProvider';
import {
  bookmarkToFormValues,
  EMPTY_BOOKMARK_FORM,
  formValuesToCreatePayload,
  formValuesToUpdatePayload,
  validateBookmarkForm,
  type BookmarkFormErrors,
  type BookmarkFormField,
  type BookmarkFormValues,
} from '@/lib/bookmarkForm';
import type { Bookmark } from '@/types/Bookmark';

type UseBookmarkFormOptions = {
  isOpen: boolean;
  mode: 'add' | 'edit';
  bookmark?: Bookmark;
  onClose: () => void;
};

export function useBookmarkForm({ isOpen, mode, bookmark, onClose }: UseBookmarkFormOptions) {
  const { addItem, updateItem } = useBookmarks();
  const { showToast } = useToast();
  const [form, setForm] = useState<BookmarkFormValues>(EMPTY_BOOKMARK_FORM);
  const [errors, setErrors] = useState<BookmarkFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetForm = useCallback(() => {
    setForm(bookmarkToFormValues(bookmark, mode));
    setErrors({});
    setIsSubmitting(false);
  }, [bookmark, mode]);

  useEffect(() => {
    if (isOpen) {
      resetForm();
    }
  }, [isOpen, resetForm]);

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = event.target;
      const field = name as BookmarkFormField;

      setForm((previous) => ({ ...previous, [field]: value }));
      setErrors((previous) => {
        if (!previous[field]) {
          return previous;
        }
        const next = { ...previous };
        delete next[field];
        return next;
      });
    },
    [],
  );

  const handleClose = useCallback(() => {
    setForm(EMPTY_BOOKMARK_FORM);
    setErrors({});
    setIsSubmitting(false);
    onClose();
  }, [onClose]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const validationErrors = validateBookmarkForm(form);
      setErrors(validationErrors);
      if (Object.keys(validationErrors).length > 0) {
        return;
      }

      setIsSubmitting(true);

      try {
        if (mode === 'add') {
          await addItem(formValuesToCreatePayload(form));
          showToast('Bookmark added successfully.', <CheckIcon />);
        } else if (bookmark) {
          await updateItem(bookmark.id, formValuesToUpdatePayload(form));
          showToast('Changes saved.', <CheckIcon />);
        }
        handleClose();
      } catch {
        showToast('Something went wrong. Please try again.', <CheckIcon />);
      } finally {
        setIsSubmitting(false);
      }
    },
    [form, mode, bookmark, addItem, updateItem, showToast, handleClose],
  );

  return {
    form,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    handleClose,
  };
}
