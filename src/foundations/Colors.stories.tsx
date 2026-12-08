import preview from '../../.storybook/preview';
import primitives from '../../tokens/primitives.json';
import semantic from '../../tokens/semantic.json';
import { cssVarName, flatten, groupBy, isReference, referenceToVar } from './tokenUtils';

const primitiveColors = flatten(primitives).filter((t) => t.path[0] === 'color');
const semanticColors = flatten(semantic).filter((t) => t.path[0] === 'color');

function Swatch({ name, caption }: { name: string; caption: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-inset-md)' }}>
      <div
        style={{
          flexShrink: 0,
          width: 'var(--control-height-lg)',
          height: 'var(--control-height-md)',
          borderRadius: 'var(--radius-control)',
          border: 'var(--border-width-default) solid var(--color-border-default)',
          background: `var(${name})`,
        }}
      />
      <div>
        <code style={{ fontFamily: 'var(--text-family-mono)', fontSize: 'var(--text-caption-size)' }}>{name}</code>
        <div style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-caption-size)' }}>{caption}</div>
      </div>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 'var(--space-inset-lg)' }}>
      <h3
        style={{
          margin: 0,
          marginBottom: 'var(--space-inset-md)',
          fontSize: 'var(--text-body-size)',
          fontWeight: 'var(--text-label-weight)',
          color: 'var(--color-text-secondary)',
        }}
      >
        {title}
      </h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(28ch, 1fr))',
          gap: 'var(--space-inset-md)',
        }}
      >
        {children}
      </div>
    </section>
  );
}

const meta = preview.meta({
  title: 'Foundations/Colors',
  parameters: { layout: 'padded' },
});

export const Primitives = meta.story({
  name: 'Primitives',
  render: () => (
    <div>
      {groupBy(primitiveColors, (t) => t.path[1]).map(([group, tokens]) => (
        <Group key={group} title={`color / ${group}`}>
          {tokens.map((t) => (
            <Swatch key={cssVarName(t.path)} name={cssVarName(t.path)} caption={t.value} />
          ))}
        </Group>
      ))}
    </div>
  ),
});

export const Semantic = meta.story({
  name: 'Semantic',
  render: () => (
    <div>
      {groupBy(semanticColors, (t) => t.path[1]).map(([group, tokens]) => (
        <Group key={group} title={`color / ${group}`}>
          {tokens.map((t) => (
            <Swatch
              key={cssVarName(t.path)}
              name={cssVarName(t.path)}
              caption={isReference(t.value) ? `uses ${referenceToVar(t.value)}` : t.value}
            />
          ))}
        </Group>
      ))}
    </div>
  ),
});
