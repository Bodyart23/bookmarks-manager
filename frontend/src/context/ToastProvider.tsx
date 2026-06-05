import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from 'react';

type Toast = {
  id: number;
  message: string;
  icon?: ReactNode;
};

type ToastContextType = {
  showToast: (message: string, icon?: ReactNode) => void;
};

const ToastContext = createContext<ToastContextType | null>(null);

const TOAST_DURATION_MS = 5000;

type ToastProviderProps = {
  children: ReactNode;
};

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timeoutIds = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    const timeouts = timeoutIds.current;

    return () => {
      timeouts.forEach((timeoutId) => clearTimeout(timeoutId));
      timeouts.clear();
    };
  }, []);

  const closeToast = useCallback((id: number) => {
    const timeoutId = timeoutIds.current.get(id);

    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutIds.current.delete(id);
    }

    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, icon?: ReactNode) => {
      const id = Date.now();

      setToasts((prev) => [...prev, { id, message, icon }]);

      const timeoutId = setTimeout(() => {
        closeToast(id);
      }, TOAST_DURATION_MS);

      timeoutIds.current.set(id, timeoutId);
    },
    [closeToast],
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div style={styles.container} role="region" aria-label="Notifications">
        {toasts.map((toast) => (
          <div key={toast.id} style={styles.toast} role="status" aria-live="polite">
            <div style={styles.toastMessage}>
              {toast.icon}
              {toast.message}
            </div>
            <button
              type="button"
              style={styles.closeToast}
              onClick={() => closeToast(toast.id)}
              aria-label="Dismiss notification"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextType {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }

  return context;
}

const styles: Record<string, CSSProperties> = {
  container: {
    position: 'fixed',
    top: 95,
    right: 20,
  },
  toast: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'var(--toast-background)',
    color: 'var(--title-color)',
    fontWeight: '500',
    padding: '10px 16px',
    marginBottom: '10px',
    borderRadius: '6px',
  },
  toastMessage: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  closeToast: {
    background: 'transparent',
    border: 'none',
    color: 'var(--title-color)',
    marginLeft: '40px',
    cursor: 'pointer',
  },
};
