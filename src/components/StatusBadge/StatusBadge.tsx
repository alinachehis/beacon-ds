import styles from './StatusBadge.module.css';

export type StatusBadgeStatus = 'running' | 'queued' | 'failed' | 'stopped';

export interface StatusBadgeProps {
  /** Which status to render. The label text is fixed per status (K6). */
  status: StatusBadgeStatus;
}

const STATUS_LABEL: Record<StatusBadgeStatus, string> = {
  running: 'Running',
  queued: 'Queued',
  failed: 'Failed',
  stopped: 'Stopped',
};

/**
 * StatusBadge — Components/Status badge.
 *
 * States: default only (S1). The badge is not interactive, so hover,
 * focus-visible, active, disabled and loading are N/A. `failed` is a fixed
 * status value, not an error state (A1, K6).
 */
export function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={[styles.badge, styles[status]].join(' ')}>{STATUS_LABEL[status]}</span>;
}
