import { Link } from 'react-router';
import plus from '@/assets/icons/plus.svg';
import styles from './AddTribeCard.module.css';

export function AddTribeCard() {
  return (
    <Link to="/join" className={styles.tile}>
      {/* SVG rather than CSS `dashed`, whose dash length browsers choose themselves. */}
      <svg className={styles.outline} aria-hidden="true">
        <rect width="100%" height="100%" />
      </svg>
      <span className={styles.plus}>
        <img src={plus} alt="" />
      </span>
      <span className={styles.label}>Add tribe</span>
    </Link>
  );
}
