import type { ReactNode } from 'react';
import { Button } from '../Button/Button';
import buttonStyles from '../Button/Button.module.css';
import styles from './Table.module.css';

export interface TableColumn<Row> {
  /** Key read from the row for the default cell value when `render` is not given. */
  key: string;
  header: string;
  /** @default 'left' */
  align?: 'left' | 'right';
  /** CSS width (C7). Omit on the column that should fill the remaining width — usually `Task`. */
  width?: string;
  render?: (row: Row) => ReactNode;
}

export interface TableRowAction<Row> {
  /** Shown for every row, e.g. "View" (K7). */
  label: string;
  onAction: (row: Row) => void;
}

export interface TableProps<Row extends { id: string }> {
  columns: TableColumn<Row>[];
  rows: Row[];
  /** Shows skeleton rows in place of the body. The table keeps its header and column widths. */
  loading?: boolean;
  /** @default 5 */
  skeletonRows?: number;
  /** Rendered as its own trailing column (C5: a row has at most one action). */
  rowAction?: TableRowAction<Row>;
  /** Replaces the table body when there are no rows (C4). The header stays. */
  emptyState?: ReactNode;
  /**
   * Not in the component's spec prop list (section 6). Added so stories can
   * show the row hover background and the row action's focus-visible ring
   * without requiring mouse interaction (S2), the same way Button and
   * Search input expose a force-state hook via `className`.
   */
  forceRowState?: 'hover' | 'focus-visible';
}

function DefaultCell({ value }: { value: unknown }) {
  if (value === null || value === undefined || value === '') {
    // K4: empty value renders as an em dash, never blank, "N/A", or 0.
    return (
      <span className={styles.emptyValue}>
        {'—'}
        <span className={styles.visuallyHidden}>No value</span>
      </span>
    );
  }
  if (value instanceof Date) {
    // K5: one date format across the interface, 24-hour time.
    const pad = (n: number) => String(n).padStart(2, '0');
    const formatted = `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())} ${pad(
      value.getHours(),
    )}:${pad(value.getMinutes())}`;
    return <span className={styles.tabularNums}>{formatted}</span>;
  }
  if (typeof value === 'number') {
    // K3: thousands separators, tabular figures. Alignment comes from the column's `align`.
    return <span className={styles.tabularNums}>{value.toLocaleString('en-US')}</span>;
  }
  const text = String(value);
  return (
    // K1: single line, ellipsis, full text in `title`. K2: min-width: 0 so truncation doesn't silently fail.
    <span className={styles.cellText} title={text}>
      {text}
    </span>
  );
}

/**
 * Table — Components/Table.
 *
 * States (S1): default, hover (row) and loading (skeleton) are required and
 * each has its own story below (S2). Focus-visible is required too, but it
 * belongs to the row action, which is a real Button — the Focus-visible
 * story below shows that Button in its forced focus state inside a Table.
 * `active` is N/A — rows have no pressed state, and the row action's own
 * active state is Button's concern, already covered by Button's stories.
 * `disabled` is N/A — the table itself cannot be disabled. `error` is N/A —
 * there is no data fetching in scope (X2); a failed load is a page-level
 * concern outside this component.
 */
export function Table<Row extends { id: string }>({
  columns,
  rows,
  loading = false,
  skeletonRows = 5,
  rowAction,
  emptyState,
  forceRowState,
}: TableProps<Row>) {
  const columnCount = columns.length + (rowAction ? 1 : 0);
  const showEmptyState = !loading && rows.length === 0 && Boolean(emptyState);

  return (
    <div className={styles.root}>
      <table className={styles.table} aria-busy={loading || undefined}>
        <colgroup>
          {columns.map((column) => (
            <col key={column.key} style={column.width ? { width: column.width } : undefined} />
          ))}
          {rowAction && <col className={styles.actionCol} />}
        </colgroup>
        <thead>
          <tr className={styles.headerRow}>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={styles.headerCell}
                style={{ textAlign: column.align ?? 'left' }}
              >
                {column.header}
              </th>
            ))}
            {rowAction && (
              <th scope="col" className={styles.headerCell}>
                Action
              </th>
            )}
          </tr>
        </thead>
        {loading ? (
          <tbody>
            {Array.from({ length: skeletonRows }).map((_, rowIndex) => (
              <tr key={rowIndex} className={styles.row}>
                {Array.from({ length: columnCount }).map((__, cellIndex) => (
                  <td key={cellIndex} className={styles.cell} aria-hidden="true">
                    <span className={styles.skeletonBlock} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ) : showEmptyState ? (
          <tbody>
            <tr>
              <td colSpan={columnCount} className={styles.emptyStateCell}>
                {emptyState}
              </td>
            </tr>
          </tbody>
        ) : (
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className={[styles.row, forceRowState === 'hover' && styles.stateHover].filter(Boolean).join(' ')}
              >
                {columns.map((column) => (
                  <td key={column.key} className={styles.cell} style={{ textAlign: column.align ?? 'left' }}>
                    {column.render ? column.render(row) : <DefaultCell value={(row as Record<string, unknown>)[column.key]} />}
                  </td>
                ))}
                {rowAction && (
                  <td className={styles.cell}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={forceRowState === 'focus-visible' ? buttonStyles.stateFocusVisible : undefined}
                      aria-label={`${rowAction.label} ${row.id}`}
                      onClick={() => rowAction.onAction(row)}
                    >
                      {rowAction.label}
                    </Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        )}
      </table>
    </div>
  );
}
