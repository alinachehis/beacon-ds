import { useEffect, useRef, useState } from 'react';
import preview from '../../../.storybook/preview';
import { SearchInput, type SearchInputProps } from './SearchInput';
import styles from './SearchInput.module.css';

// S1 coverage for Search input: default, hover, focus, disabled and error
// are all required (Y) and each has its own story below (S2). `active` is
// N/A — a text field has no pressed state. `loading` is N/A — there is no
// async behavior in scope.

// A real controlled field, so typing and clearing in these stories exercise
// the actual component behavior (X4) rather than a simulated prop.
function Controlled({ value, onChange, ...rest }: SearchInputProps) {
  const [current, setCurrent] = useState(value);
  return (
    <SearchInput
      {...rest}
      value={current}
      onChange={(next) => {
        setCurrent(next);
        onChange(next);
      }}
    />
  );
}

// The Focus story triggers a real `focus()` call so the field is shown in
// its genuine focus state (S2) rather than a faked class.
function AutoFocused(props: SearchInputProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    containerRef.current?.querySelector('input')?.focus();
  }, []);
  return (
    <div ref={containerRef}>
      <Controlled {...props} />
    </div>
  );
}

const meta = preview.meta({
  title: 'Components/Search input',
  component: SearchInput,
  args: {
    value: '',
    onChange: () => {},
    label: 'Search tasks',
    placeholder: 'Search tasks',
    disabled: false,
  },
  argTypes: {
    onChange: { action: 'change' },
    onClear: { action: 'clear' },
  },
  render: (args) => <Controlled {...args} />,
});

export const Default = meta.story({});

export const Focus = meta.story({
  render: (args) => <AutoFocused {...args} />,
});

// Hover is a real pseudo-class, but S2 requires it to be visible without
// requiring mouse interaction — `.stateHover` applies the same declaration
// as `:hover` so the story shows the state at rest (see Button's stories).
export const Hover = meta.story({
  render: (args) => <Controlled {...args} className={styles.stateHover} />,
});

export const WithValueAndClear = meta.story({
  name: 'With value and clear',
  args: { value: 'nightly-backup' },
});

export const Error = meta.story({
  args: { error: 'Enter at least 2 characters' },
});

export const Disabled = meta.story({
  args: { disabled: true },
});
