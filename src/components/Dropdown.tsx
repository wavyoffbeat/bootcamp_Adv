import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDown, type LucideIcon } from 'lucide-react';
import { Icon } from './Icon';
import styles from './Dropdown.module.css';

export type Option = { value: string; label: string };

type DropdownProps = {
  label: string; // accessible name
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  icon?: LucideIcon;
  /**
   * `select`  — Figma `Field/Select` (radius 14, 32/28px).
   * `scope`   — Composer domain chip (pill, no border).
   */
  appearance?: 'select' | 'scope';
  size?: 'medium' | 'small';
  /** Shows the placeholder colour when value equals the first ("all") option. */
  placeholderValue?: string;
  disabled?: boolean;
  align?: 'start' | 'end';
};

/** Trigger + Figma `Menu/List`. Keyboard: ↑/↓/Home/End/Enter/Escape. */
export function Dropdown({
  label,
  options,
  value,
  onChange,
  icon,
  appearance = 'select',
  size = 'medium',
  placeholderValue,
  disabled,
  align = 'start',
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const selected = options.find((o) => o.value === value) ?? options[0];
  const isPlaceholder = placeholderValue !== undefined && value === placeholderValue;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  const openMenu = () => {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };

  const choose = (v: string) => {
    onChange(v);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openMenu();
      }
      return;
    }
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActive((i) => (i + 1) % options.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActive((i) => (i - 1 + options.length) % options.length);
        break;
      case 'Home':
        e.preventDefault();
        setActive(0);
        break;
      case 'End':
        e.preventDefault();
        setActive(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        choose(options[active].value);
        break;
      case 'Escape':
      case 'Tab':
        setOpen(false);
        break;
    }
  };

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className={[
          styles.trigger,
          styles[appearance],
          styles[size],
          open ? styles.open : '',
          isPlaceholder ? styles.placeholder : '',
        ].join(' ')}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`${label}: ${selected.label}`}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onKeyDown}
      >
        {icon && <Icon as={icon} />}
        <span className={styles.value}>{selected.label}</span>
        <Icon as={ChevronDown} className={styles.chevron} />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className={`${styles.menu} ${align === 'end' ? styles.alignEnd : ''}`}
        >
          {options.map((o, i) => (
            <li
              key={o.value}
              role="option"
              aria-selected={o.value === value}
              className={[
                styles.option,
                o.value === value ? styles.selected : '',
                i === active ? styles.activeOption : '',
              ].join(' ')}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(o.value)}
            >
              {o.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
