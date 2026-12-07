import { parse } from 'yaml';

const files = import.meta.glob<string>('../data/*.yml', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export function readYaml<T>(name: string): T {
  const path = '../data/' + name;
  const source = files[path];
  if (source === undefined) throw new Error('Missing data file: src/data/' + name);
  return parse(source) as T;
}
