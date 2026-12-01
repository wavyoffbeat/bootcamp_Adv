import { BookOpen, MessageSquare, Search, type LucideIcon } from 'lucide-react';
import { href, type Route } from '../app/router';
import { Icon } from './Icon';
import { Logo } from './Logo';
import styles from './Sidebar.module.css';

type NavItem = { label: string; icon: LucideIcon; route?: Route };

const NAV: NavItem[] = [
  { label: '가이드', icon: BookOpen }, // 화면 미정의 — 링크 없음
  { label: '채팅 목록', icon: MessageSquare, route: 'chat' },
  { label: '검색', icon: Search, route: 'search' },
];

/** Figma `Sidebar` (76px). Collapses to a top bar ≤768px. */
export function Sidebar({ current }: { current: Route }) {
  return (
    <nav className={styles.sidebar} aria-label="주요 메뉴">
      <a href={href('home')} className={styles.logoLink} aria-label="홈">
        <Logo />
      </a>
      <ul className={styles.nav}>
        {NAV.map((item) => {
          const active = item.route === current;
          return (
            <li key={item.label}>
              {item.route ? (
                <a
                  href={href(item.route)}
                  className={`${styles.item} ${active ? styles.active : ''}`}
                  aria-label={item.label}
                  aria-current={active ? 'page' : undefined}
                  title={item.label}
                >
                  <Icon as={item.icon} />
                </a>
              ) : (
                <button
                  type="button"
                  className={styles.item}
                  aria-label={`${item.label} (준비 중)`}
                  title={`${item.label} (준비 중)`}
                  aria-disabled="true"
                >
                  <Icon as={item.icon} />
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
