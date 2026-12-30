import { expect, test } from 'vitest';
import { projects } from '@/lib/projects';
import { CONTACT_ID, PLACES, dockOf } from '@/lib/world/places';

test('her projenin bir adası var', () => {
  expect(PLACES.map((p) => p.id).sort()).toEqual([...projects.map((p) => p.id), CONTACT_ID].sort());
});

test('adalar çakışmıyor', () => {
  for (const a of PLACES)
    for (const b of PLACES)
      if (a !== b) expect(Math.hypot(a.x - b.x, a.z - b.z)).toBeGreaterThan(a.r + b.r + 6);
});

test('iskele adanın merkeze bakan tarafında', () => {
  for (const p of PLACES) {
    const dock = dockOf(p);
    expect(Math.hypot(dock.x - p.x, dock.z - p.z)).toBeCloseTo(p.r + 8.6);
    expect(Math.hypot(dock.x, dock.z)).toBeLessThan(Math.hypot(p.x, p.z));
  }
});
