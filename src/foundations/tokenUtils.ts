export type Token = { path: string[]; value: string; type?: string };

type TokenNode = { $value?: unknown; $type?: string; [key: string]: unknown };

/** Walks a token JSON tree and returns every leaf token with its path. */
export function flatten(
  node: TokenNode,
  path: string[] = [],
  inheritedType?: string,
): Token[] {
  const type = typeof node.$type === 'string' ? node.$type : inheritedType;
  const out: Token[] = [];
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    const c = child as TokenNode;
    if ('$value' in c) {
      out.push({
        path: [...path, key],
        value: String(c.$value),
        type: typeof c.$type === 'string' ? c.$type : type,
      });
    } else {
      out.push(...flatten(c, [...path, key], type));
    }
  }
  return out;
}

const kebab = (s: string) => s.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();

/** CSS custom property name: path joined with "-", camelCase to kebab-case. */
export const cssVarName = (path: string[]) => `--${path.map(kebab).join('-')}`;

/** "{color.blue.600}" becomes "--color-blue-600". */
export const referenceToVar = (value: string) =>
  cssVarName(value.replace(/[{}]/g, '').split('.'));

export const isReference = (value: string) => /^\{.+\}$/.test(value);

export function groupBy<T>(items: T[], key: (item: T) => string): [string, T[]][] {
  const map = new Map<string, T[]>();
  for (const item of items) {
    const k = key(item);
    map.set(k, [...(map.get(k) ?? []), item]);
  }
  return [...map.entries()];
}
