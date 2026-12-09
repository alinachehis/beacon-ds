import preview from '../../../.storybook/preview';
import { Button } from './Button';
import styles from './Button.module.css';

// S1 coverage for Button: default, hover, focus-visible, active, disabled and
// loading are all required (Y) and each has its own story below (S2).
// `error` is N/A — the caller (a Table row action, a page-level message)
// reports a failed action; the Button itself has no error state to show.

function Row({ children }: { children: React.ReactNode }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-inset-md)' }}>{children}</div>;
}

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
  },
  argTypes: {
    variant: { control: 'radio', options: ['primary', 'secondary', 'ghost'] },
    size: { control: 'radio', options: ['sm', 'md'] },
  },
});

export const Primary = meta.story({
  args: { variant: 'primary' },
});

export const Secondary = meta.story({
  args: { variant: 'secondary' },
});

export const Ghost = meta.story({
  args: { variant: 'ghost' },
});

// Hover is a real pseudo-class, but S2 requires it to be visible without
// requiring mouse interaction — `.stateHover` applies the same declarations
// as `:hover` so the story shows the state at rest.
export const Hover = meta.story({
  render: () => (
    <Row>
      <Button variant="primary" className={styles.stateHover}>
        Button
      </Button>
      <Button variant="secondary" className={styles.stateHover}>
        Button
      </Button>
      <Button variant="ghost" className={styles.stateHover}>
        Button
      </Button>
    </Row>
  ),
});

export const FocusVisible = meta.story({
  name: 'Focus-visible',
  render: () => (
    <Row>
      <Button variant="primary" className={styles.stateFocusVisible}>
        Button
      </Button>
      <Button variant="secondary" className={styles.stateFocusVisible}>
        Button
      </Button>
      <Button variant="ghost" className={styles.stateFocusVisible}>
        Button
      </Button>
    </Row>
  ),
});

export const Active = meta.story({
  render: () => (
    <Row>
      <Button variant="primary" className={styles.stateActive}>
        Button
      </Button>
      <Button variant="secondary" className={styles.stateActive}>
        Button
      </Button>
      <Button variant="ghost" className={styles.stateActive}>
        Button
      </Button>
    </Row>
  ),
});

export const Disabled = meta.story({
  render: () => (
    <Row>
      <Button variant="primary" disabled>
        Button
      </Button>
      <Button variant="secondary" disabled>
        Button
      </Button>
      <Button variant="ghost" disabled>
        Button
      </Button>
    </Row>
  ),
});

export const Loading = meta.story({
  render: () => (
    <Row>
      <Button variant="primary" loading>
        Button
      </Button>
      <Button variant="secondary" loading>
        Button
      </Button>
      <Button variant="ghost" loading>
        Button
      </Button>
    </Row>
  ),
});

export const Sizes = meta.story({
  render: () => (
    <Row>
      <Button variant="primary" size="sm">
        Button
      </Button>
      <Button variant="primary" size="md">
        Button
      </Button>
    </Row>
  ),
});
