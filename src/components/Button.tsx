import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Icon } from './Icon';
import styles from './Button.module.css';

export type ButtonType = 'main' | 'alternative' | 'outlined' | 'ghost';
export type ButtonSize = 'medium' | 'small';

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> & {
  variant?: ButtonType;
  size?: ButtonSize;
  icon?: LucideIcon;
  /** Icon rendered after the label (e.g. chevron). */
  trailingIcon?: LucideIcon;
  /** Required for icon-only buttons; used as aria-label. */
  label?: string;
  children?: ReactNode;
  htmlType?: 'button' | 'submit';
};

/** Figma `Button` — Type × Size × State × Icon only. */
export function Button({
  variant = 'main',
  size = 'medium',
  icon,
  trailingIcon,
  label,
  children,
  className,
  htmlType = 'button',
  ...rest
}: ButtonProps) {
  const iconOnly = !children;
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    iconOnly ? styles.iconOnly : '',
    className ?? '',
  ].join(' ');

  return (
    <button
      type={htmlType}
      className={classes}
      aria-label={iconOnly ? label : undefined}
      title={iconOnly ? label : undefined}
      {...rest}
    >
      {icon && <Icon as={icon} />}
      {children && <span className={styles.label}>{children}</span>}
      {trailingIcon && <Icon as={trailingIcon} />}
    </button>
  );
}
