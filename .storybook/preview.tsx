import { definePreview } from '@storybook/react-vite';
import '../src/tokens/tokens.css';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    (Story) => (
      <div
        style={{
          fontFamily: 'var(--text-family-base)',
          fontSize: 'var(--text-body-size)',
          lineHeight: 'var(--text-body-line-height)',
          color: 'var(--color-text-primary)',
        }}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          'Foundations',
          ['Colors', 'Spacing', 'Typography'],
          'Components',
          ['Button', 'Status badge', 'Search input', 'Table', 'Empty state'],
          'Pages',
        ],
      },
    },
  },
});
