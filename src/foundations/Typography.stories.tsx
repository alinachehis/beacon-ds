import preview from '../../.storybook/preview';
import primitives from '../../tokens/primitives.json';
import { cssVarName, flatten } from './tokenUtils';

const sizes = flatten(primitives).filter((t) => t.path[0] === 'font' && t.path[1] === 'size');
const weights = flatten(primitives).filter((t) => t.path[0] === 'font' && t.path[1] === 'weight');
const lineHeights = flatten(primitives).filter((t) => t.path[0] === 'font' && t.path[1] === 'lineHeight');

const SAMPLE = 'Deployment finished without errors';

const caption = {
  fontFamily: 'var(--text-family-mono)',
  fontSize: 'var(--text-caption-size)',
  color: 'var(--color-text-secondary)',
} as const;

const title = {
  margin: 0,
  marginTop: 'var(--space-inset-lg)',
  marginBottom: 'var(--space-inset-md)',
  fontSize: 'var(--text-body-size)',
  fontWeight: 'var(--text-label-weight)',
  color: 'var(--color-text-secondary)',
} as const;

const meta = preview.meta({
  title: 'Foundations/Typography',
  parameters: { layout: 'padded' },
});

export const Styles = meta.story({
  name: 'Text styles',
  render: () => (
    <div>
      <h3 style={title}>Semantic text styles</h3>
      <div style={{ marginBottom: 'var(--space-inset-md)' }}>
        <div style={caption}>--text-heading-*</div>
        <div
          style={{
            fontSize: 'var(--text-heading-size)',
            fontWeight: 'var(--text-heading-weight)',
            lineHeight: 'var(--text-heading-line-height)',
          }}
        >
          {SAMPLE}
        </div>
      </div>
      <div style={{ marginBottom: 'var(--space-inset-md)' }}>
        <div style={caption}>--text-body-*</div>
        <div
          style={{
            fontSize: 'var(--text-body-size)',
            fontWeight: 'var(--text-body-weight)',
            lineHeight: 'var(--text-body-line-height)',
          }}
        >
          {SAMPLE}
        </div>
      </div>
      <div style={{ marginBottom: 'var(--space-inset-md)' }}>
        <div style={caption}>--text-label-*</div>
        <div style={{ fontSize: 'var(--text-label-size)', fontWeight: 'var(--text-label-weight)' }}>{SAMPLE}</div>
      </div>
      <div style={{ marginBottom: 'var(--space-inset-md)' }}>
        <div style={caption}>--text-caption-size</div>
        <div style={{ fontSize: 'var(--text-caption-size)' }}>{SAMPLE}</div>
      </div>

      <h3 style={title}>Primitives: font size</h3>
      {sizes.map((t) => (
        <div key={cssVarName(t.path)} style={{ marginBottom: 'var(--space-inset-sm)' }}>
          <div style={caption}>
            {cssVarName(t.path)} · {t.value}
          </div>
          <div style={{ fontSize: `var(${cssVarName(t.path)})` }}>{SAMPLE}</div>
        </div>
      ))}

      <h3 style={title}>Primitives: font weight</h3>
      {weights.map((t) => (
        <div key={cssVarName(t.path)} style={{ marginBottom: 'var(--space-inset-sm)' }}>
          <div style={caption}>
            {cssVarName(t.path)} · {t.value}
          </div>
          <div style={{ fontWeight: `var(${cssVarName(t.path)})` }}>{SAMPLE}</div>
        </div>
      ))}

      <h3 style={title}>Primitives: line height</h3>
      {lineHeights.map((t) => (
        <div key={cssVarName(t.path)} style={{ marginBottom: 'var(--space-inset-md)', maxWidth: '40ch' }}>
          <div style={caption}>
            {cssVarName(t.path)} · {t.value}
          </div>
          <div style={{ lineHeight: `var(${cssVarName(t.path)})` }}>
            {SAMPLE}. {SAMPLE}. {SAMPLE}.
          </div>
        </div>
      ))}
    </div>
  ),
});
