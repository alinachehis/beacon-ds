import type { ReactNode } from 'react';
import styles from './EmptyState.module.css';

export type EmptyStateVariant = 'no-data' | 'no-results';

export interface EmptyStateProps {
  /** Which empty scenario this is. Does not change rendering — copy and action come from the other props (K8). */
  variant: EmptyStateVariant;
  title: string;
  description?: string;
  /** A Button (C2). `no-data` has none; `no-results` passes a secondary "Clear search" Button. */
  action?: ReactNode;
}

/**
 * EmptyState — Components/Empty state.
 *
 * States: default only (S1), shown once per variant. The component is not
 * interactive, so hover, focus-visible, active, disabled and loading are
 * N/A; it is not an error screen, so error is N/A too.
 */
export function EmptyState({ variant, title, description, action }: EmptyStateProps) {
  return (
    <div className={styles.root} data-variant={variant}>
      <p className={styles.title}>{title}</p>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
