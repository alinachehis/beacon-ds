import preview from '../../../.storybook/preview';
import { StatusBadge } from './StatusBadge';

// S1 coverage for Status badge: only `default` applies (shown per status).
// hover, focus-visible, active, disabled and loading are N/A — the badge is
// not interactive. `error` is N/A — `failed` is a fixed status value (K6),
// not an error state.

function Row({ children }: { children: React.ReactNode }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-inset-md)' }}>{children}</div>;
}

const meta = preview.meta({
  title: 'Components/Status badge',
  component: StatusBadge,
  args: {
    status: 'running',
  },
  argTypes: {
    status: { control: 'radio', options: ['running', 'queued', 'failed', 'stopped'] },
  },
});

export const Running = meta.story({
  args: { status: 'running' },
});

export const Queued = meta.story({
  args: { status: 'queued' },
});

export const Failed = meta.story({
  args: { status: 'failed' },
});

export const Stopped = meta.story({
  args: { status: 'stopped' },
});

export const AllStatuses = meta.story({
  name: 'All statuses',
  render: () => (
    <Row>
      <StatusBadge status="running" />
      <StatusBadge status="queued" />
      <StatusBadge status="failed" />
      <StatusBadge status="stopped" />
    </Row>
  ),
});
