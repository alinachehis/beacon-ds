import { useId, useState, type ChangeEvent } from 'react';
import styles from './SearchInput.module.css';

export interface SearchInputProps {
  /** Current value. The field is always controlled. */
  value: string;
  onChange: (value: string) => void;
  /** Called when the clear button is pressed, in addition to `onChange('')`. */
  onClear?: () => void;
  /** Accessible name for the field (A8). Rendered visually hidden — use `placeholder` for visible hint text. */
  label: string;
  placeholder?: string;
  disabled?: boolean;
  /** Error message. Shown below the field and linked with `aria-describedby` (A8). */
  error?: string;
  /**
   * Not in the component's spec prop list (section 6). Added so stories can
   * demonstrate the hover state without requiring mouse interaction (S2),
   * the same way Button exposes `className` for its `stateHover` story.
   * Applies to the outer container only.
   */
  className?: string;
}

/**
 * SearchInput — Components/Search input.
 *
 * States (S1): default, hover, focus, disabled and error are required and
 * each has its own story. `active` is N/A — a text field has no pressed
 * state. `loading` is N/A — there is no async behavior in scope.
 *
 * Focus (S3 exception): text inputs show the ring on any focus, not only
 * `:focus-visible`. This is implemented with real `onFocus`/`onBlur`
 * handlers on the `<input>` rather than a CSS pseudo-class, so the ring
 * wraps the whole field (icon + input) exactly as in the Focus design
 * variant, and only the input's own focus triggers it — not the clear
 * button's.
 */
export function SearchInput({
  value,
  onChange,
  onClear,
  label,
  placeholder,
  disabled = false,
  error,
  className,
}: SearchInputProps) {
  const inputId = useId();
  const errorId = useId();
  const [isFocused, setIsFocused] = useState(false);

  const showClear = value.length > 0 && !disabled;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  const handleClear = () => {
    onChange('');
    onClear?.();
  };

  const fieldClasses = [
    styles.field,
    isFocused && styles.focused,
    error && styles.error,
    disabled && styles.disabled,
    showClear && styles.withClear,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div role="search" className={[styles.root, className].filter(Boolean).join(' ')}>
      <div className={fieldClasses}>
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
        <svg className={styles.searchIcon} aria-hidden="true" viewBox="0 0 16 16" fill="none">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
          <line x1="10.8" y1="10.8" x2="14" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          id={inputId}
          type="search"
          className={styles.input}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        {showClear && (
          <button type="button" className={styles.clear} aria-label="Clear search" onClick={handleClear}>
            <svg className={styles.clearIcon} aria-hidden="true" viewBox="0 0 16 16" fill="none">
              <line x1="4" y1="4" x2="12" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="12" y1="4" x2="4" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>
      {error && (
        <p id={errorId} className={styles.message}>
          {error}
        </p>
      )}
    </div>
  );
}
