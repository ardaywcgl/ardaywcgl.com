import { expect, test } from 'vitest';
import en from '@/messages/en.json';
import tr from '@/messages/tr.json';

function keysOf(value: object, prefix = ''): string[] {
  return Object.entries(value)
    .flatMap(([key, child]) => (typeof child === 'object' ? keysOf(child, `${prefix}${key}.`) : [`${prefix}${key}`]))
    .sort();
}

test('iki dilde aynı anahtarlar var', () => {
  expect(keysOf(tr)).toEqual(keysOf(en));
});
