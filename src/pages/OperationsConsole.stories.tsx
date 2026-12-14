import preview from '../../.storybook/preview';
import { OperationsConsole } from './OperationsConsole';

// Section 6 (Page): four stories, all using the same five sample rows (X2:
// static content only). First/Middle/Last page differ only in the
// pagination label and which Button is disabled. No results swaps the
// table body for the no-results Empty state via Table's `emptyState` prop
// (C4) and hides pagination, since there is nothing to paginate — this
// case is not spelled out in section 6, flagged per X5 rather than
// guessed silently.

const meta = preview.meta({
  title: 'Pages/Operations console',
  component: OperationsConsole,
  args: {
    currentPage: 1,
    totalPages: 12,
  },
});

export const FirstPage = meta.story({
  name: 'First page',
  args: { currentPage: 1, totalPages: 12 },
});

export const MiddlePage = meta.story({
  name: 'Middle page',
  args: { currentPage: 6, totalPages: 12 },
});

export const LastPage = meta.story({
  name: 'Last page',
  args: { currentPage: 12, totalPages: 12 },
});

// K8: the search term is repeated in the Empty state's title and a
// "Clear search" action is offered.
export const NoResults = meta.story({
  name: 'No results',
  args: {
    searchValue: 'nightly',
    rows: [],
  },
});
