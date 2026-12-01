import logoMark from '../assets/logo-mark.svg';
import styles from './Logo.module.css';

/** Figma `Logo` (34×34, 28×28 in chat sender). */
export function Logo({ size = 34 }: { size?: 34 | 28 }) {
  return (
    <span className={styles.logo} style={{ width: size, height: size }}>
      <img src={logoMark} alt="" width={12.85} height={16.83} className={styles.mark} />
    </span>
  );
}
