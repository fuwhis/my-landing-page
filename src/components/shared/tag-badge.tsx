import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/** Sky-family tones only — enough distinct pills for more than two badges. */
export type TagBadgeColor = 'neutral' | 'sky-soft' | 'sky' | 'sky-strong';

type TagBadgeProps = {
  label: string;
  icon?: ReactNode;
  /** Enables hover scale transition via `.tag-badge--animated` in tag-badge.css */
  animate?: boolean;
  /** Default `neutral` keeps existing tech-stack pills unchanged. */
  color?: TagBadgeColor;
};

const tagBadgeColorClass: Record<TagBadgeColor, string> = {
  neutral: 'border-border bg-muted text-surface-foreground',
  'sky-soft':
    'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200',
  sky: 'border-sky-300 bg-sky-100 text-sky-900 dark:border-sky-700 dark:bg-sky-900/45 dark:text-sky-100',
  'sky-strong':
    'border-sky-700 bg-sky-700 text-white dark:border-sky-400 dark:bg-sky-400 dark:text-sky-950',
};

const tagBadgeIconClass: Record<TagBadgeColor, string> = {
  neutral: 'text-muted-foreground',
  'sky-soft': 'text-sky-600 dark:text-sky-300',
  sky: 'text-sky-700 dark:text-sky-300',
  'sky-strong': 'text-white dark:text-sky-950',
};

export function TagBadge({
  label,
  icon,
  animate = false,
  color = 'neutral',
}: TagBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium',
        tagBadgeColorClass[color],
        animate && 'tag-badge--animated',
      )}
    >
      {icon ? <span className={tagBadgeIconClass[color]}>{icon}</span> : null}
      {label}
    </span>
  );
}
