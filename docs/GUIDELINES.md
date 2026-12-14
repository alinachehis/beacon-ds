# Beacon guidelines

Rules for anyone, human or coding agent, who builds or changes components in this repository.

Every rule has a stable ID (T1, S2, A3...). Reviewers and agents cite the ID when a rule is broken. A component is **not done** until every rule that applies to it is met and every required state has a story.

Beacon is a small design system for an operations console: a list of background tasks or deployments. Five components (Button, Status badge, Search input, Table, Empty state) and one static page (Operations console). Nothing else belongs here (see section 9).

Contents

1. Tokens
2. States
3. Composition
4. Content
5. Accessibility
6. Component index (for machines)
7. Do and Don't
8. Definition of done
9. Scope

---

## 1. Tokens

Tokens live in `tokens/*.json` and are built into `src/tokens/tokens.css` with `npm run tokens`. Never edit `tokens.css` by hand.

There are two layers.

- **Primitives** (`tokens/primitives.json`): raw values with no meaning. `--color-blue-600`, `--space-4`, `--radius-md`, `--font-size-sm`, `--duration-fast`, `--border-width-thin`.
- **Semantic** (`tokens/semantic.json`): the same values with a purpose. `--color-action-primary-background`, `--space-inset-md`, `--control-height-md`. Semantic tokens reference primitives and nothing else.

| ID | Rule |
|----|------|
| T1 | Component CSS uses **semantic tokens only**. Never reference a primitive in a component. |
| T2 | No raw values in component CSS: no hex, rgb or hsl colors; no `px`, `rem` or `ms` literals. Allowed without a token: `0`, `auto`, `none`, `inherit`, `currentColor`, `transparent`, and relative layout units (`%`, `ch`, `fr`, `em`). |
| T3 | If a value you need has no semantic token, **stop**. Add the token (primitive first if needed), run `npm run tokens`, then use it. Never hardcode it "for now". |
| T4 | Semantic token names describe purpose, not appearance. Good: `color-status-failed-text`. Bad: `color-red-text`. |
| T5 | Never rename a token that a component uses without updating every usage in the same change. |

Primitives may be referenced directly in only two places: `tokens/semantic.json` and the Foundations stories (Colors, Spacing, Typography), which exist to display them.

### Semantic token inventory

| Group | Tokens |
|-------|--------|
| Surface | `color-surface-default`, `-subtle`, `-muted`, `-pressed`, `-inverse` |
| Text | `color-text-primary`, `-secondary`, `-muted`, `-disabled`, `-inverse`, `-error` |
| Border | `color-border-default`, `-strong`, `-control`, `-focus`, `-error` |
| Action | `color-action-primary-background`, `-background-hover`, `-background-active`, `-text`; `color-action-disabled-background`, `-text` |
| Status | `color-status-{running,queued,failed,stopped}-text`, `-background` |
| Space | `space-inset-xs`, `-sm`, `-md`, `-lg` |
| Control | `control-height-sm`, `-md`, `-lg` (`-lg` is used only for Table row height) |
| Shape | `radius-control`, `radius-surface`, `radius-badge` |
| Border width | `border-width-default` |
| Focus | `focus-ring-width`, `focus-ring-offset` |
| Type | `text-family-base`, `text-family-mono`; `text-body-{size,weight,line-height}`, `text-label-{size,weight}`, `text-caption-size`, `text-heading-{size,weight,line-height}` |
| Motion | `motion-duration-interactive`, `motion-duration-spinner` |

CSS custom property names are the token path joined with `-`, with camelCase turned into kebab-case. The token `text.body.lineHeight` becomes `var(--text-body-line-height)`, never `--text-body-lineHeight`. When unsure, search `src/tokens/tokens.css` for the exact name before using it.

Which border token to use:

- `color-border-default` and `-strong` are for **decoration** (row dividers, card edges). Their contrast against the background is below 3:1.
- `color-border-control` is for the edge of **any interactive control** (Search input, secondary Button). It meets the 3:1 requirement for UI components.

---

## 2. States

Every interactive component must define all seven states below. If a state does not apply, the story file says `N/A` and gives the reason. Silence is not allowed.

| ID | Rule |
|----|------|
| S1 | Possible states: default, hover, focus-visible, active, disabled, loading, error. Each component must have every state marked `Y` for it in the coverage matrix below. A state marked `N/A` needs no design or story. A missing `Y` state means the component is not ready. |
| S2 | Every state that applies has its **own story**, named exactly as in section 6. States are shown, never only reachable by interaction. |
| S3 | Use `:focus-visible`, never `:focus`, for the focus ring. Exception: text inputs, where the ring shows on any focus. |
| S4 | The focus ring is `outline: var(--focus-ring-width) solid var(--color-border-focus)` with `outline-offset: var(--focus-ring-offset)`. Never `outline: none` without an equivalent replacement. |
| S5 | A state is told apart by more than color alone where the state carries meaning (error needs text, loading needs a spinner, disabled needs the native or ARIA attribute). |
| S6 | Loading must not change the component's size. The label stays in the layout but is visually hidden (`opacity: 0`, still read by screen readers), and the spinner is centered over the button. Width and height equal the default state. |
| S7 | The spinner is the only element that animates continuously. There are no transitions between states beyond the single `motion-duration-interactive` on color changes. With `prefers-reduced-motion: reduce`, the spinner stops rotating and remains visible. |

### Coverage matrix

`Y` = required and shown as a story. `N/A` = does not apply, reason given.

| State | Button | Status badge | Search input | Table | Empty state |
|-------|:------:|:------------:|:------------:|:-----:|:-----------:|
| default | Y | Y (4 statuses) | Y | Y | Y (2 variants) |
| hover | Y | N/A, not interactive | Y | Y (row) | N/A, not interactive |
| focus-visible | Y | N/A, not interactive | Y (focus) | Y (row action, it is a Button) | N/A, not interactive |
| active | Y | N/A, not interactive | N/A, text field has no pressed state | N/A, rows have no pressed state (the row action is a Button) | N/A, not interactive |
| disabled | Y | N/A, not interactive | Y | N/A, table is not disableable | N/A, not interactive |
| loading | Y | N/A, shows a fixed status | N/A, no async behavior | Y (skeleton) | N/A, not shown while loading |
| error | N/A, the caller reports a failed action | N/A, `failed` is a status, not an error state | Y | N/A, no data fetching in scope | N/A, not an error screen |

Component-specific state definitions:

- **Button hover**: primary uses `color-action-primary-background-hover`; secondary and ghost use `color-surface-muted`. **Active**: primary uses `-background-active`; secondary and ghost use `color-surface-pressed`. The secondary border stays `color-border-control` in every state. Never change hover by opacity.
- **Button disabled**: `color-action-disabled-background` and `-text`, native `disabled` attribute, no hover, no pointer events.
- **Button loading**: `aria-busy="true"` and `aria-disabled="true"`, clicks ignored, stays focusable, label kept in the layout but visually hidden, spinner centered over the button (S6, S7).
- **Search input hover**: background `color-surface-subtle`. **Error**: border `color-border-error`, message in `color-text-error`, `aria-invalid="true"`.
- **Search input clear button**: shown only when `value` is not empty and the field is not disabled. A ghost-style icon button, 32 px square (`control-height-sm`), icon `color-text-muted`, hover `color-surface-muted`, active `color-surface-pressed`. Field right padding is `space-inset-xs` when the clear button is shown, otherwise `space-inset-md`. Disabled is shown only with an empty value.
- **Table anatomy**: outer border `color-border-default` with `radius-surface`, content clipped. Header row height `control-height-md`, background `color-surface-subtle`, text `text-label-*` in `color-text-secondary`. Body row height `control-height-lg`, background `color-surface-default`, text `text-body-*` in `color-text-primary`, a bottom divider `color-border-default` on every row except the last. Horizontal cell padding `space-inset-md`, gap between cells `space-inset-md`. Column widths come from the column definition (C7); `Task` fills the remaining width.
- **Table row hover**: row background `color-surface-subtle`. Rows are not clickable, so no pointer cursor.
- **Table loading**: skeleton rows with `color-surface-muted` blocks of height `space-inset-lg` and `radius-control`. The skeleton is static, with no shimmer.
- **Table empty value**: `—` in `color-text-muted` (K4).

---

## 3. Composition

| ID | Rule |
|----|------|
| C1 | A component owns its own padding (`space-inset-*`) and nothing outside its box. **No outer margins on components.** Spacing between components is set by the parent. |
| C2 | Allowed nesting: Table cell may contain plain text, a Status badge, or one Button. Empty state may contain one Button. Page may contain header, Search input, Table, pagination, Empty state. |
| C3 | Forbidden nesting: Button inside Button, Button inside Status badge, interactive elements inside a Status badge, Table inside Table, Empty state inside a Table row. |
| C4 | The Empty state **replaces** the table body. It is never shown alongside rows. The table header may stay. |
| C5 | A Table row has at most **one** action. No row selection, no checkboxes, no bulk actions. |
| C6 | Use one control height per row of controls. Controls in the same row share the same `control-height-*`. Table row actions use `sm`. |
| C7 | A component never hardcodes its own width. Width comes from the parent, or from a column definition in the Table. |
| C8 | Pagination is part of the page, not a component. It is built from two Buttons and a text label (`Page 1 of 12`) inside `src/pages/`. |

Page order, top to bottom: page heading, Search input, Table (or Empty state), pagination. Vertical gaps use `space-inset-*` tokens.

---

## 4. Content

| ID | Rule |
|----|------|
| K1 | **Truncation.** Long text in a table cell is cut on a single line with an ellipsis (`overflow: hidden; text-overflow: ellipsis; white-space: nowrap`). The full text is available in the `title` attribute. Cells never wrap and never grow the row. |
| K2 | The truncating element needs `min-width: 0` inside flex or grid parents, otherwise truncation silently fails. |
| K3 | **Numbers** are right-aligned, use `font-variant-numeric: tabular-nums`, use thousands separators, and keep the same number of decimals within a column. The column header is right-aligned too. |
| K4 | **Empty value** in a table cell renders as `—` (em dash), with visually hidden text `No value` for screen readers. Never render blank, `N/A`, `null`, `undefined` or `0` for a missing value. |
| K5 | **Dates** show as `YYYY-MM-DD HH:mm` in 24-hour time. One format across the whole interface. |
| K6 | **Status text** is fixed: `Running`, `Queued`, `Failed`, `Stopped`. A badge never shows custom text. |
| K7 | **Button labels** are sentence case, a verb first, at most three words. A longer label is a design problem, not a truncation case. Never truncate a Button label. |
| K8 | Empty state copy: one sentence of title, one sentence of explanation. `no-data` says what is missing and what creates it. `no-results` repeats the search term and offers `Clear search`. |

---

## 5. Accessibility

Target: WCAG 2.2 AA.

| ID | Rule |
|----|------|
| A1 | **Status is never conveyed by color alone.** The badge always contains the status word (K6). |
| A2 | **Contrast.** Text: 4.5:1 minimum. Interactive control boundaries and focus indicators: 3:1 minimum. Disabled controls are exempt, but must remain legible. |
| A3 | Use native elements first: `<button>`, `<input>`, `<table>`. Add ARIA only where no native element expresses the meaning. |
| A4 | **Focus order** follows visual order: Search input, then row actions top to bottom, then pagination. No positive `tabindex` anywhere. |
| A5 | Every focusable element shows the focus ring (S4). Focus is never removed or hidden. |
| A6 | **Table roles.** Use `<table>`, `<thead>`, `<th scope="col">`. |
| A7 | Table in loading state sets `aria-busy="true"` on the table. Skeleton cells are `aria-hidden`. |
| A8 | **Search input** has a visible or `aria-label` label, sits in a `role="search"` container, and its clear button has `aria-label="Clear search"`. Error text is linked with `aria-describedby`. |
| A9 | Every icon-only control has an accessible name. Decorative icons are `aria-hidden="true"`. |
| A10 | Row action buttons carry a row-specific accessible name: `Restart nightly-backup`, not just `Restart`. |

### Verified contrast of token pairs

Computed with the WCAG relative luminance formula. Pairs below 4.5:1 for text are marked and **must not be used for text**.

| Pair | Ratio | Use |
|------|------:|-----|
| `text-primary` on `surface-default` | 17.85 | OK |
| `text-primary` on `surface-subtle` | 17.06 | OK |
| `text-primary` on `surface-muted` | 16.30 | OK |
| `text-secondary` on `surface-default` / `-subtle` / `-muted` | 7.58 / 7.24 / 6.92 | OK |
| `text-primary` on `surface-pressed` | 14.48 | OK |
| `text-secondary` on `surface-pressed` | 6.15 | OK |
| `text-muted` on `surface-default` | 4.76 | OK |
| `text-muted` on `surface-subtle` | 4.55 | OK |
| `text-muted` on `surface-muted` | **4.34** | **Forbidden for text** |
| `text-error` on `surface-default` | 6.47 | OK |
| `action-primary-text` on `-background` / `-hover` / `-active` | 5.17 / 6.70 / 8.72 | OK |
| Status running / queued / failed / stopped (text on background) | 8.01 / 6.84 / 7.60 / 9.45 | OK |
| `border-control` on `surface-default` | 4.76 | OK for control edges |
| `border-focus` on `surface-default` | 5.17 | OK |
| `border-error` on `surface-default` | 4.83 | OK |
| `border-default` on `surface-default` | **1.23** | Decoration only |
| `border-strong` on `surface-default` | **1.48** | Decoration only |

These values reflect the draft palette. When the primitive colors change, recompute this table before merging.

---

## 6. Component index (for machines)

Status values: `planned`, `built`. Update this table in the same change that adds or alters a component. Paths are relative to the repo root.

Files per component: `Component.tsx`, `Component.module.css`, `Component.stories.tsx`, `index.ts`, all in `src/components/<Component>/`.

### Button

- **File:** `src/components/Button/Button.tsx` · **Status:** built
- **Props:** `variant: 'primary' | 'secondary' | 'ghost'` (default `primary`); `size: 'sm' | 'md'` (default `md`); `disabled?: boolean`; `loading?: boolean`; `children: ReactNode`; native button attributes; `type` defaults to `'button'`.
- **Tokens:** `color-action-primary-*`, `color-action-disabled-*`, `color-surface-default`, `color-surface-muted`, `color-surface-pressed`, `color-text-primary`, `color-border-control`, `color-border-default` (disabled secondary border), `color-border-focus`, `border-width-default`, `focus-ring-*`, `control-height-*`, `space-inset-*`, `radius-control`, `text-family-base`, `text-label-*`, `motion-duration-interactive`, `motion-duration-spinner`.
- **Stories:** `Button / Primary`, `Secondary`, `Ghost`, `Hover`, `Focus-visible`, `Active`, `Disabled`, `Loading`, `Sizes`.

### Status badge

- **File:** `src/components/StatusBadge/StatusBadge.tsx` · **Status:** built
- **Props:** `status: 'running' | 'queued' | 'failed' | 'stopped'`. No other props.
- **Tokens:** `color-status-{status}-text`, `color-status-{status}-background`, `radius-badge`, `space-inset-xs`, `space-inset-sm`, `text-family-base`, `text-caption-size`, `text-label-weight`.
- **Stories:** `Status badge / Running`, `Queued`, `Failed`, `Stopped`, `All statuses`.

### Search input

- **File:** `src/components/SearchInput/SearchInput.tsx` · **Status:** built
- **Props:** `value: string`; `onChange: (value: string) => void`; `onClear?: () => void`; `label: string`; `placeholder?: string`; `disabled?: boolean`; `error?: string`.
- **Tokens:** `color-surface-default`, `color-surface-subtle`, `color-border-control`, `color-border-focus`, `color-border-error`, `color-text-primary`, `color-text-muted`, `color-text-disabled`, `color-text-error`, `color-surface-muted`, `color-surface-pressed`, `color-border-default`, `color-action-disabled-background`, `border-width-default`, `focus-ring-*`, `control-height-md`, `control-height-sm`, `space-inset-xs`, `space-inset-sm`, `space-inset-md`, `radius-control`, `text-family-base`, `text-body-*`, `text-caption-size`.
- **Stories:** `Search input / Default`, `Focus`, `Hover`, `With value and clear`, `Error`, `Disabled`.

### Table

- **File:** `src/components/Table/Table.tsx` · **Status:** built
- **Props:** `columns: Column[]` where `Column = { key: string; header: string; align?: 'left' | 'right'; width?: string; render?: (row) => ReactNode }`; `rows: Row[]`; `loading?: boolean`; `skeletonRows?: number` (default 5); `rowAction?: { label: string; onAction: (row) => void }`; `emptyState?: ReactNode`.
- **Tokens:** `color-surface-default`, `color-surface-subtle`, `color-surface-muted`, `color-border-default`, `color-text-primary`, `color-text-secondary`, `color-text-muted`, `border-width-default`, `radius-surface`, `radius-control`, `space-inset-md`, `space-inset-lg`, `control-height-md`, `control-height-lg`, `text-family-base`, `text-body-*`, `text-label-*`.
- **Stories:** `Table / Default`, `Hover`, `Focus-visible`, `Loading`, `Long values`, `Empty values`. `Hover` and `Focus-visible` were added to satisfy the state coverage matrix (S1/S2) — this list previously named only four stories. The stories that show the Empty state inside a Table are added later, together with the page, because the Empty state component does not exist yet. The `emptyState` prop only renders the node it receives in place of the body.
- **Row action:** a Button `ghost`, size `sm`, with one label for every row (`View`). Status cells use the Status badge component.

### Empty state

- **File:** `src/components/EmptyState/EmptyState.tsx` · **Status:** built
- **Props:** `variant: 'no-data' | 'no-results'`; `title: string`; `description?: string`; `action?: ReactNode` (a Button).
- **Tokens:** `color-surface-default`, `color-border-default`, `color-text-primary`, `color-text-secondary`, `border-width-default`, `radius-surface`, `space-inset-xs`, `space-inset-md`, `space-inset-lg`, `text-family-base`, `text-body-*`, `text-label-*`.
- **Anatomy:** centered column on `color-surface-default` with a `color-border-default` border and `radius-surface`, padding `space-inset-lg`. Title in `text-label-*` and `color-text-primary`, description in `text-body-*` and `color-text-secondary`, both centered, gap `space-inset-xs`. The action, when present, sits `space-inset-md` below the text.
- **Copy and action:** `no-data`: title `No tasks yet`, description `Tasks appear here once a job is queued.`, no action. `no-results`: title `No results for “nightly”` (the search term is shown), description `Try a different search term or clear the search.`, action Button `secondary`, size `md`, label `Clear search`.
- **Stories:** `Empty state / No data`, `No results`.

### Page (not a component)

- **File:** `src/pages/OperationsConsole.tsx` · **Status:** planned
- **Stories:** `Pages / Operations console / First page`, `Middle page`, `Last page`, `No results`. Static content only (X2): the same five sample rows on every page, only the pagination label and the disabled Buttons change.
- **Anatomy, top to bottom:** page heading `Operations console` (`text-heading-*`, `color-text-primary`); Search input; Table, or an Empty state `no-results` in its place when the search has no matches (C4); pagination. Vertical gap between these blocks is `space-inset-lg`; the Search input and the Table both take the full width of the page container, the page itself sets no fixed width on components (C7).
- **Pagination (C8):** one row, label on the left and the two Buttons on the right. Label `Page 6 of 12` in `text-body-*` and `color-text-secondary`. Buttons are `secondary`, size `sm`, labels `Previous` and `Next`, gap `space-inset-sm`. The label reads `Page 1 of 12` on the first page, `Page 6 of 12` on the middle page, `Page 12 of 12` on the last.
- **Reference columns:** `Task` (text, truncated), `Status` (badge), `Attempts` (number, right-aligned with a right-aligned header, K3), `Last run` (date or `—`), `Action` (one row action).
- **Pagination states shown:** first page, middle page, last page. `Previous` is disabled on the first page, `Next` on the last.

---

## 7. Do and Don't

These are the mistakes that happen most often.

**Tokens**

```css
/* Don't: primitive and raw value */
.button { background: var(--color-blue-600); padding: 12px; }

/* Do: semantic tokens */
.button {
  background: var(--color-action-primary-background);
  padding: 0 var(--space-inset-md);
}
```

**Focus**

```css
/* Don't: removes focus, or shows ring on mouse click */
.button:focus { outline: none; }

/* Do */
.button:focus-visible {
  outline: var(--focus-ring-width) solid var(--color-border-focus);
  outline-offset: var(--focus-ring-offset);
}
```

**Hover**

```css
/* Don't: opacity changes color and contrast unpredictably */
.button:hover { opacity: 0.8; }

/* Do: a defined token for the state */
.button:hover { background: var(--color-action-primary-background-hover); }
```

**Layout**

```css
/* Don't: outer margin and fixed width on a component */
.search { margin-bottom: 16px; width: 320px; }

/* Do: the parent decides */
.toolbar { display: flex; gap: var(--space-inset-md); }
```

**Other**

| Don't | Do |
|-------|----|
| Show status as a colored dot only | Show the status word in `color-status-*-text` on `color-status-*-background` |
| Leave a blank cell for a missing value | Render `—` with hidden text `No value` (K4) |
| Left-align numbers | Right-align with `tabular-nums` (K3) |
| Truncate without a `title` | Ellipsis plus the full text in `title` (K1) |
| Use `text-muted` on `surface-muted` | Use `text-secondary` there (section 5) |
| Draw a control edge with `border-default` | Use `border-control` (section 1) |
| Let the loading Button change width | Hide the label with opacity 0 and center the spinner over it, so size stays the same (S6) |
| Add a new variant "just in case" | Build only what this spec lists (section 9) |
| Add a state transition animation | Change color on a single `motion-duration-interactive` |
| Write a story for the happy path only | One story per state (S2) |

---

## 8. Definition of done

A component is done when every item is true.

1. Every file in the component index entry exists and the entry is updated (status `built`).
2. CSS contains no primitive tokens and no raw values (T1, T2). Search the component folder for `--color-neutral`, `--color-blue`, `--space-` (without `inset`), `#`, and `px` before submitting.
3. Every required state has a story, or an `N/A` with a reason (S1, S2).
4. Controls panel exposes the props listed in the index (`variant`, `size`, `disabled`, `loading` where they exist).
5. Keyboard only: you can reach, operate and leave the component, and the focus ring is visible (A4, A5).
6. Contrast of every text and boundary pair is in the table in section 5 or has been recomputed.
7. Content rules K1 to K8 are demonstrated by a story where they apply (for Table: `Long values` and `Empty values`).
8. `npm run build-storybook` finishes without errors.

---

## 9. Scope

| ID | Rule |
|----|------|
| X1 | Five components only: Button, Status badge, Search input, Table, Empty state. Do not add a sixth. |
| X2 | No running app: no routing, no data fetching, no real pagination, no row selection, no bulk actions. Pages are static compositions. |
| X3 | No animation between states (S7). |
| X4 | Storybook is a component showcase, not a product prototype. Interactivity (hover, focus, typing) comes from the components being real, not from simulated behavior. |
| X5 | If a request conflicts with this document, follow the document and flag the conflict. Do not silently work around a rule. |
