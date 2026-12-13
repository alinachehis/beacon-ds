import preview from '../../../.storybook/preview';
import { StatusBadge, type StatusBadgeStatus } from '../StatusBadge';
import { Table, type TableColumn, type TableProps } from './Table';

// S1 coverage for Table: default, hover (row) and loading (skeleton) are
// required (Y) and each has its own story below (S2). Focus-visible is
// required too (the row action, a Button) and is shown in its own story.
// `active` is N/A — rows have no pressed state. `disabled` is N/A — the
// table is not disableable. `error` is N/A — no data fetching in scope.
//
// Section 6 lists this component's story names as Default, Loading, Long
// values and Empty values. That list does not include Hover or
// Focus-visible, even though the coverage matrix (section 2) marks both
// required for Table. Hover and Focus-visible are added here to satisfy
// S2 and Definition of done item 3 — flagged per X5 rather than silently
// dropping either state.

interface TaskRow {
  id: string;
  task: string;
  status: StatusBadgeStatus;
  attempts: number | null;
  lastRun: Date | null;
}

const ROWS: TaskRow[] = [
  { id: 'nightly-backup', task: 'nightly-backup', status: 'running', attempts: 1, lastRun: new Date('2026-12-13T09:40:00') },
  { id: 'email-digest', task: 'email-digest', status: 'queued', attempts: 0, lastRun: new Date('2026-12-13T09:35:00') },
  { id: 'image-resize', task: 'image-resize', status: 'failed', attempts: 3, lastRun: new Date('2026-12-12T22:10:00') },
  { id: 'log-cleanup', task: 'log-cleanup', status: 'stopped', attempts: 2, lastRun: new Date('2026-12-12T18:02:00') },
  { id: 'report-export', task: 'report-export', status: 'running', attempts: 1, lastRun: new Date('2026-12-13T08:15:00') },
];

const LONG_VALUE_ROWS: TaskRow[] = [
  { ...ROWS[0], task: 'nightly-database-backup-and-restore-verification-and-notification' },
  ROWS[1],
  { ...ROWS[2], task: 'image-resize-and-thumbnail-generation-for-user-uploads' },
  ROWS[3],
  ROWS[4],
];

const EMPTY_VALUE_ROWS: TaskRow[] = ROWS.map((row) =>
  row.id === 'email-digest' || row.id === 'log-cleanup' ? { ...row, attempts: null, lastRun: null } : row,
);

const columns: TableColumn<TaskRow>[] = [
  { key: 'task', header: 'Task' },
  { key: 'status', header: 'Status', width: '14ch', render: (row) => <StatusBadge status={row.status} /> },
  { key: 'attempts', header: 'Attempts', align: 'right', width: '10ch' },
  { key: 'lastRun', header: 'Last run', width: '18ch' },
];

// A plain, non-generic wrapper so Storybook's `component` can infer a
// concrete props type (Table itself is generic over the row shape).
function TaskTable(props: TableProps<TaskRow>) {
  return <Table {...props} />;
}

const meta = preview.meta({
  title: 'Components/Table',
  component: TaskTable,
  args: {
    columns,
    rows: ROWS,
    loading: false,
    skeletonRows: 5,
    rowAction: { label: 'View', onAction: () => {} },
  },
  argTypes: {
    loading: { control: 'boolean' },
    skeletonRows: { control: 'number' },
  },
});

export const Default = meta.story({});

// Hover is a real pseudo-class, but S2 requires it to be visible without
// requiring mouse interaction — `forceRowState="hover"` applies the same
// declaration as `:hover` so every row shows the state at rest (see
// Button's and Search input's `stateHover` stories).
export const Hover = meta.story({
  args: { forceRowState: 'hover' },
});

export const FocusVisible = meta.story({
  name: 'Focus-visible',
  args: { forceRowState: 'focus-visible' },
});

export const Loading = meta.story({
  args: { loading: true },
});

// K1: long task names are cut to a single line with an ellipsis; the full
// name is available in the cell's `title` attribute on hover/inspection.
export const LongValues = meta.story({
  name: 'Long values',
  args: { rows: LONG_VALUE_ROWS },
});

// K4: a missing value renders as an em dash with visually hidden "No
// value" text — never a blank cell, "N/A", or 0.
export const EmptyValues = meta.story({
  name: 'Empty values',
  args: { rows: EMPTY_VALUE_ROWS },
});
