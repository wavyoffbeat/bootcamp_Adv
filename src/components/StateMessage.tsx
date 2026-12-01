import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Icon } from './Icon';
import styles from './StateMessage.module.css';

type Props = {
  icon: LucideIcon;
  title: string;
  description: [string, string];
  actions?: ReactNode;
  role?: 'status' | 'alert';
};

/** Search "Empty State" / "Error State" card. */
export function StateMessage({ icon, title, description, actions, role = 'status' }: Props) {
  return (
    <section className={styles.state} role={role}>
      <span className={styles.iconCircle}>
        <Icon as={icon} />
      </span>
      <div className={styles.message}>
        <p className={styles.title}>{title}</p>
        <p className={styles.description}>
          {description[0]}
          <br />
          {description[1]}
        </p>
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </section>
  );
}
