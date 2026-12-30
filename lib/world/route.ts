import type { Circle } from './places';

export type Point = { x: number; z: number };

/** Dünya, bu yarıçapta bir daire. */
export const WORLD_LIMIT = 96;

const CELL = 2;
const SIZE = 102; // ızgaranın bir kenarındaki hücre sayısı
const CLEARANCE = 2.1; // vapurun katı cisimlerden uzaklığı
const SIGHT_STEP = 0.7;

const column = (cell: number) => cell % SIZE;
const row = (cell: number) => Math.floor(cell / SIZE);
const toWorld = (index: number) => (index + 0.5) * CELL - (SIZE * CELL) / 2;
const centerOf = (cell: number): Point => ({ x: toWorld(column(cell)), z: toWorld(row(cell)) });

/** Izgara üzerinde A* ile yol bulur, sonra yolu gereksiz köşelerden arındırır. */
export function createNavigator(solids: Circle[]) {
  const isFree = (x: number, z: number) =>
    Math.hypot(x, z) < WORLD_LIMIT && solids.every((s) => Math.hypot(x - s.x, z - s.z) > s.r + CLEARANCE);

  const freeCells = Array.from({ length: SIZE * SIZE }, (_, cell) => {
    const { x, z } = centerOf(cell);
    return isFree(x, z);
  });

  function nearestFreeCell(point: Point): number {
    let nearest = 0;
    let shortest = Infinity;
    freeCells.forEach((free, cell) => {
      if (!free) return;
      const center = centerOf(cell);
      const distance = Math.hypot(center.x - point.x, center.z - point.z);
      if (distance < shortest) {
        shortest = distance;
        nearest = cell;
      }
    });
    return nearest;
  }

  function canSee(from: Point, to: Point): boolean {
    const steps = Math.ceil(Math.hypot(to.x - from.x, to.z - from.z) / SIGHT_STEP);
    for (let i = 1; i < steps; i++)
      if (!isFree(from.x + ((to.x - from.x) * i) / steps, from.z + ((to.z - from.z) * i) / steps)) return false;
    return true;
  }

  function neighbours(cell: number): number[] {
    const found: number[] = [];
    for (let dz = -1; dz <= 1; dz++)
      for (let dx = -1; dx <= 1; dx++) {
        const x = column(cell) + dx;
        const z = row(cell) + dz;
        if ((dx || dz) && x >= 0 && z >= 0 && x < SIZE && z < SIZE && freeCells[z * SIZE + x]) found.push(z * SIZE + x);
      }
    return found;
  }

  function findCells(start: number, goal: number): number[] {
    const between = (a: number, b: number) => Math.hypot(column(a) - column(b), row(a) - row(b));
    const cost = new Map([[start, 0]]);
    const previous = new Map<number, number>();
    const open = new Set([start]);
    const closed = new Set<number>();

    while (open.size) {
      let current = -1;
      let best = Infinity;
      open.forEach((cell) => {
        const estimate = cost.get(cell)! + between(cell, goal);
        if (estimate < best) {
          best = estimate;
          current = cell;
        }
      });
      if (current === goal) break;
      open.delete(current);
      closed.add(current);

      for (const next of neighbours(current)) {
        if (closed.has(next)) continue;
        const nextCost = cost.get(current)! + between(current, next);
        if (nextCost < (cost.get(next) ?? Infinity)) {
          cost.set(next, nextCost);
          previous.set(next, current);
          open.add(next);
        }
      }
    }

    const cells = [goal];
    while (previous.has(cells[0])) cells.unshift(previous.get(cells[0])!);
    return cells;
  }

  /** Başlangıç hariç, hedef dahil köşe noktaları. Hedef karadaysa en yakın suda biter. */
  function route(from: Point, to: Point): Point[] {
    const points = findCells(nearestFreeCell(from), nearestFreeCell(to)).map(centerOf);
    if (isFree(to.x, to.z)) points[points.length - 1] = { x: to.x, z: to.z };

    const corners: Point[] = [];
    let position = from;
    let next = 0;
    while (next < points.length) {
      let farthest = points.length - 1;
      while (farthest > next && !canSee(position, points[farthest])) farthest--;
      position = points[farthest];
      corners.push(position);
      next = farthest + 1;
    }
    return corners;
  }

  return { isFree, route };
}

export type Navigator = ReturnType<typeof createNavigator>;
