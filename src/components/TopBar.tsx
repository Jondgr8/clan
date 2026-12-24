import { useNavigate } from 'react-router';
import caretLeft from '@/assets/icons/caret-left.svg';
import styles from './TopBar.module.css';

interface TopBarProps {
  title: string;
  /** Where Back goes when this screen was opened directly, with no history. */
  fallback: string;
}

export function TopBar({ title, fallback }: TopBarProps) {
  const navigate = useNavigate();

  function goBack() {
    // React Router stores the entry's position; 0 means nothing of ours is behind it.
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate(fallback, { replace: true });
  }

  return (
    <div className={styles.bar}>
      <button type="button" className={styles.back} aria-label="Back" onClick={goBack}>
        <img src={caretLeft} alt="" />
      </button>
      <h1 className={styles.title}>{title}</h1>
    </div>
  );
}
