import styles from './Chart.module.css';

/** Figma chart canvas: 314×150, plot baseline y=122, grid at 22/72/122. */
export const W = 314;
export const H = 150;
export const BASELINE = 122;
export const GRID_Y = [22, 72, 122];
/** 1px ↔ 60 credits (Figma bar heights). */
export const CREDITS_PER_PX = 60;

export const colCenter = (i: number, count: number) => (W / count) * (i + 0.5);

export function Grid() {
  return (
    <>
      {GRID_Y.map((y) => (
        <line key={y} x1={0} x2={W} y1={y + 0.5} y2={y + 0.5} className={styles.grid} />
      ))}
    </>
  );
}

export function XAxis({ labels }: { labels: string[] }) {
  return (
    <>
      {labels.map((l, i) => (
        <text key={l} x={colCenter(i, labels.length)} y={141} textAnchor="middle" className={styles.axis}>
          {l}
        </text>
      ))}
    </>
  );
}

/** Rect with only the top corners rounded. */
export function topRoundedRect(x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, h, w / 2);
  return `M${x},${y + h} V${y + rr} Q${x},${y} ${x + rr},${y} H${x + w - rr} Q${x + w},${y} ${x + w},${y + rr} V${y + h} Z`;
}

export function Legend({ items }: { items: { label: string; className: string }[] }) {
  return (
    <ul className={styles.legend}>
      {items.map((it) => (
        <li key={it.label}>
          <span className={`${styles.legendDot} ${it.className}`} aria-hidden="true" />
          {it.label}
        </li>
      ))}
    </ul>
  );
}
