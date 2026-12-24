import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import styles from './Toast.module.css';

interface Toast {
  id: number;
  message: string;
  action?: { label: string; onSelect: () => void };
}

type ShowToast = (message: string, action?: Toast['action']) => void;

const ToastContext = createContext<ShowToast | null>(null);
const DURATION = 4000;
let nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);

  const show = useCallback<ShowToast>((message, action) => {
    setToast({ id: ++nextId, message, action });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), DURATION);
    return () => clearTimeout(timer);
  }, [toast]);

  const content = useMemo(
    () =>
      toast && (
        <div key={toast.id} className={styles.toast}>
          <span>{toast.message}</span>
          {toast.action && (
            <button
              type="button"
              className={styles.action}
              onClick={() => {
                toast.action?.onSelect();
                setToast(null);
              }}
            >
              {toast.action.label}
            </button>
          )}
        </div>
      ),
    [toast],
  );

  return (
    <ToastContext value={show}>
      {children}
      <div className={styles.region} role="status" aria-live="polite">
        {content}
      </div>
    </ToastContext>
  );
}

export function useToast(): ShowToast {
  const show = useContext(ToastContext);
  if (!show) throw new Error('useToast must be used inside <ToastProvider>');
  return show;
}
