import preview from '../../../.storybook/preview';
import { Button } from '../Button/Button';
import { EmptyState } from './EmptyState';

// S1 coverage for Empty state: default is the only required state, shown
// once per variant (section 2 coverage matrix: "Y (2 variants)"). The
// component is not interactive, so hover, focus-visible, active, disabled
// and loading are all N/A; it is not an error screen, so error is N/A too.

const meta = preview.meta({
  title: 'Components/Empty state',
  component: EmptyState,
  args: {
    variant: 'no-data',
    title: 'No tasks yet',
    description: 'Tasks appear here once a job is queued.',
  },
  argTypes: {
    variant: { control: 'radio', options: ['no-data', 'no-results'] },
  },
});

// K8: no-data says what is missing (tasks) and what creates it (a queued job).
export const NoData = meta.story({
  name: 'No data',
  args: {
    variant: 'no-data',
    title: 'No tasks yet',
    description: 'Tasks appear here once a job is queued.',
  },
});

// K8: no-results repeats the search term and offers a "Clear search" action.
export const NoResults = meta.story({
  name: 'No results',
  args: {
    variant: 'no-results',
    title: 'No results for “nightly”',
    description: 'Try a different search term or clear the search.',
    action: (
      <Button variant="secondary" size="md">
        Clear search
      </Button>
    ),
  },
});
