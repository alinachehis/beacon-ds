import { useState } from 'react';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { SearchInput } from '../components/SearchInput';
import { StatusBadge, type StatusBadgeStatus } from '../components/StatusBadge';
import { Table, type TableColumn } from '../components/Table';
import styles from './OperationsConsole.module.css';

export interface OperationsConsoleTask {
  id: string;
  task: string;
  status: StatusBadgeStatus;
  attempts: number | null;
  lastRun: Date | null;
}

// Reference columns (section 6): Task (text, truncated), Status (badge),
// Attempts (number, right-aligned), Last run (date or em dash). Action is
// supplied separately via Table's `rowAction`.
const columns: TableColumn<OperationsConsoleTask>[] = [
  { key: 'task', header: 'Task' },
  { key: 'status', header: 'Status', width: '14ch', render: (row) => <StatusBadge status={row.status} /> },
  { key: 'attempts', header: 'Attempts', align: 'right', width: '10ch' },
  { key: 'lastRun', header: 'Last run', width: '18ch' },
];

const DEFAULT_ROWS: OperationsConsoleTask[] = [
  {
    id: 'nightly-backup',
    task: 'nightly-backup',
    status: 'running',
    attempts: 1,
    lastRun: new Date('2026-12-13T09:40:00'),
  },
  {
    id: 'email-digest',
    task: 'email-digest',
    status: 'queued',
    attempts: 0,
    lastRun: new Date('2026-12-13T09:35:00'),
  },
  {
    id: 'image-resize',
    task: 'image-resize',
    status: 'failed',
    attempts: 3,
    lastRun: new Date('2026-12-12T22:10:00'),
  },
  {
    id: 'log-cleanup',
    task: 'log-cleanup',
    status: 'stopped',
    attempts: 2,
    lastRun: new Date('2026-12-12T18:02:00'),
  },
  {
    id: 'report-export',
    task: 'report-export',
    status: 'running',
    attempts: 1,
    lastRun: new Date('2026-12-13T08:15:00'),
  },
];

export interface OperationsConsoleProps {
  /**
   * Initial value for the Search input. The field is a real, typable
   * control (X4), but it does not filter `rows` — pages are static
   * compositions with no data fetching in scope (X2).
   * @default ''
   */
  searchValue?: string;
  /**
   * Rows for the table body. Pass an empty array together with
   * `searchValue` to show the "no results" Empty state in the table's
   * place (C4).
   * @default the five sample tasks
   */
  rows?: OperationsConsoleTask[];
  /** @default 1 */
  currentPage?: number;
  /** @default 12 */
  totalPages?: number;
}

/**
 * Operations console — Pages/Operations console.
 *
 * Static composition (X2) of a page heading, Search input, Table (or an
 * Empty state in the table's place, C4) and pagination (C8), in the order
 * and with the vertical rhythm required by section 6. Neither the Search
 * input nor the pagination Buttons are wired to change `rows` — there is
 * no real pagination or filtering in scope.
 */
export function OperationsConsole({
  searchValue = '',
  rows = DEFAULT_ROWS,
  currentPage = 1,
  totalPages = 12,
}: OperationsConsoleProps) {
  const [search, setSearch] = useState(searchValue);
  const hasRows = rows.length > 0;

  return (
    <div className={styles.root}>
      <h1 className={styles.heading}>Operations console</h1>
      <SearchInput value={search} onChange={setSearch} label="Search tasks" placeholder="Search tasks" />
      <Table
        columns={columns}
        rows={rows}
        rowAction={{ label: 'View', onAction: () => {} }}
        emptyState={
          <EmptyState
            variant="no-results"
            title={`No results for “${searchValue}”`}
            description="Try a different search term or clear the search."
            action={
              <Button variant="secondary" size="md" onClick={() => setSearch('')}>
                Clear search
              </Button>
            }
          />
        }
      />
      {hasRows && (
        <div className={styles.pagination}>
          <p className={styles.paginationLabel}>
            Page {currentPage} of {totalPages}
          </p>
          <div className={styles.paginationActions}>
            <Button variant="secondary" size="sm" disabled={currentPage <= 1}>
              Previous
            </Button>
            <Button variant="secondary" size="sm" disabled={currentPage >= totalPages}>
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
