import type { LucideIcon } from 'lucide-react';

type IconProps = {
  as: LucideIcon;
  /** Figma icons are normalized to 14×14 (sun/moon: 16). */
  size?: 14 | 16;
  className?: string;
};

/** Lucide icon rendered to match the Figma spec: 14px, 1px stroke. */
export function Icon({ as: Component, size = 14, className }: IconProps) {
  return (
    <Component
      size={size}
      strokeWidth={1}
      absoluteStrokeWidth
      aria-hidden="true"
      focusable="false"
      className={className}
    />
  );
}
