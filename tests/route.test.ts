import { expect, test } from 'vitest';
import { PLACES, dockOf, solidsOf } from '@/lib/world/places';
import { WORLD_LIMIT, createNavigator, type Point } from '@/lib/world/route';

const { isFree, route } = createNavigator(solidsOf(PLACES));

/** Yolu yarım birimde bir örnekler. */
function pointsAlong(from: Point, path: Point[]): Point[] {
  const points: Point[] = [];
  let start = from;
  for (const end of path) {
    const steps = Math.ceil(Math.hypot(end.x - start.x, end.z - start.z) / 0.5);
    for (let i = 0; i <= steps; i++)
      points.push({ x: start.x + ((end.x - start.x) * i) / steps, z: start.z + ((end.z - start.z) * i) / steps });
    start = end;
  }
  return points;
}

test('her iskeleden her iskeleye adalara çarpmadan gidilir', () => {
  for (const a of PLACES)
    for (const b of PLACES) {
      if (a === b) continue;
      const from = dockOf(a);
      const to = dockOf(b);
      const path = route(from, to);
      const end = path[path.length - 1];
      expect(Math.hypot(end.x - to.x, end.z - to.z), `${a.id} > ${b.id}`).toBeLessThan(0.01);
      const closest = Math.min(
        ...pointsAlong(from, path).flatMap((q) => PLACES.map((p) => Math.hypot(q.x - p.x, q.z - p.z) - p.r)),
      );
      expect(closest, `${a.id} > ${b.id}`).toBeGreaterThan(1.6);
    }
});

test('karaya tıklanınca en yakın suya gider', () => {
  for (const place of PLACES) {
    const path = route({ x: 0, z: 6 }, place);
    const end = path[path.length - 1];
    expect(isFree(end.x, end.z), place.id).toBe(true);
  }
});

test('dünyanın dışına çıkmaz', () => {
  const path = route({ x: 0, z: 6 }, { x: 500, z: 500 });
  const end = path[path.length - 1];
  expect(Math.hypot(end.x, end.z)).toBeLessThan(WORLD_LIMIT);
});
