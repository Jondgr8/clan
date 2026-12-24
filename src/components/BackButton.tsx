import { useNavigate } from 'react-router';
import caretLeft from '@/assets/icons/caret-left.svg';
import styles from './TopBar.module.css';

/** Goes back, or to a fallback when the screen was opened directly, with no history. */
export function useGoBack(fallback: string) {
  const navigate = useNavigate();
  return () => {
    // React Router stores the entry's position; 0 means nothing of ours is behind it.
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate(fallback, { replace: true });
  };
}

export function BackButton({ fallback }: { fallback: string }) {
  return (
    <button type="button" className={styles.back} aria-label="Back" onClick={useGoBack(fallback)}>
      <img src={caretLeft} alt="" />
    </button>
  );
}
