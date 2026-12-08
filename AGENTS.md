# Beacon: instructions for coding agents

Beacon is a small design system for an operations console (a list of background tasks or deployments). It has five components and one static page, published as a Storybook.

## Before you write any code

1. Read `docs/GUIDELINES.md` in full. Every rule there has an ID. If you cannot satisfy a rule, say which one and why in your final message. Do not work around it silently.
2. Read the component's entry in section 6 of the guidelines (file, props, tokens, story names).
3. The design source is the Figma file for this project. If a state, size or behavior is not drawn there and not described in the guidelines, ask. Do not invent it.

## Hard rules (full list in `docs/GUIDELINES.md`)

- T1 Components use semantic tokens only. Never a primitive token.
- T2 No raw values: no hex colors, no `px`, `rem` or `ms` literals.
- T3 Missing token: stop, add it to `tokens/`, run `npm run tokens`, then use it.
- Token names in CSS are kebab-case: `text.body.lineHeight` is `var(--text-body-line-height)`. Check `src/tokens/tokens.css` for the exact name.
- S1 Seven states: default, hover, focus-visible, active, disabled, loading, error. Not applicable states are written as `N/A` with a reason.
- S4 Focus ring on `:focus-visible` using the focus tokens. Never remove it.
- C1 No outer margins on components.
- A1 Status is never shown by color alone.
- X1 Five components only. No row selection, bulk actions, data fetching, routing or state transition animations.

## Commands

| Command | What it does |
|---------|--------------|
| `npm run tokens` | Builds `src/tokens/tokens.css` from `tokens/*.json`. Run after any token change. Never edit `tokens.css` by hand. |
| `npm run storybook` | Starts Storybook locally on port 6006. |
| `npm run build-storybook` | Builds the static Storybook. Must pass before you finish. |

## Layout

```
tokens/          source tokens (primitives.json, semantic.json)
src/tokens/      generated CSS variables
src/components/  one folder per component: .tsx, .module.css, .stories.tsx, index.ts
src/pages/       static pages composed from components
src/foundations/ Foundations stories (Colors, Spacing, Typography) generated from the token JSON
docs/            guidelines
```

## Stories

Stories use Storybook CSF Next, as in the existing files: `import preview from '../../.storybook/preview'`, `const meta = preview.meta({ title, component })`, and `export const Name = meta.story({ ... })`. Titles follow the menu: `Components/Button`, `Components/Status badge`, `Components/Search input`, `Components/Table`, `Components/Empty state`, `Pages/Operations console`, `Foundations/Colors`, `Foundations/Spacing`, `Foundations/Typography`.

## Finishing a task

Work through section 8 (Definition of done) of the guidelines. Report: files changed, which states have stories, any rule you could not meet, and anything ambiguous you had to decide.
