import preview from '../../.storybook/preview';
import primitives from '../../tokens/primitives.json';
import semantic from '../../tokens/semantic.json';
import { cssVarName, flatten, isReference, referenceToVar } from './tokenUtils';

const space = flatten(primitives).filter((t) => t.path[0] === 'space');
const inset = flatten(semantic).filter((t) => t.path[0] === 'space');
const heights = flatten(semantic).filter((t) => t.path[0] === 'control');

function Row({ name, caption, size }: { name: string; caption: string; size: string }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '28ch 1fr',
        alignItems: 'center',
        gap: 'var(--space-inset-md)',
        marginBottom: 'var(--space-inset-sm)',
      }}
    >
      <div>
        <code style={{ fontFamily: 'var(--text-family-mono)', fontSize: 'var(--text-caption-size)' }}>{name}</code>
        <div style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-caption-size)' }}>{caption}</div>
      </div>
      <div
        style={{
          width: size,
          height: 'var(--space-inset-lg)',
          background: 'var(--color-status-running-text)',
          borderRadius: 'var(--radius-control)',
        }}
      />
    </div>
  );
}

function Title({ children }: { children: string }) {
  return (
    <h3
      style={{
        margin: 0,
        marginTop: 'var(--space-inset-lg)',
        marginBottom: 'var(--space-inset-md)',
        fontSize: 'var(--text-body-size)',
        fontWeight: 'var(--text-label-weight)',
        color: 'var(--color-text-secondary)',
      }}
    >
      {children}
    </h3>
  );
}

const meta = preview.meta({
  title: 'Foundations/Spacing',
  parameters: { layout: 'padded' },
});

export const Scale = meta.story({
  name: 'Spacing',
  render: () => (
    <div>
      <Title>Primitives: space</Title>
      {space.map((t) => (
        <Row key={cssVarName(t.path)} name={cssVarName(t.path)} caption={t.value} size={`var(${cssVarName(t.path)})`} />
      ))}
      <Title>Semantic: space-inset</Title>
      {inset.map((t) => (
        <Row
          key={cssVarName(t.path)}
          name={cssVarName(t.path)}
          caption={isReference(t.value) ? `uses ${referenceToVar(t.value)}` : t.value}
          size={`var(${cssVarName(t.path)})`}
        />
      ))}
      <Title>Semantic: control-height</Title>
      {heights.map((t) => (
        <Row
          key={cssVarName(t.path)}
          name={cssVarName(t.path)}
          caption={isReference(t.value) ? `uses ${referenceToVar(t.value)}` : t.value}
          size={`var(${cssVarName(t.path)})`}
        />
      ))}
    </div>
  ),
});
