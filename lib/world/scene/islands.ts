import * as THREE from 'three';
import { pierDirection, type Place } from '../places';
import type { Point } from '../route';
import { GROUND, models } from './island-models';
import type { Kit, Part } from './kit';

interface Options {
  places: Place[];
  ferry: Point;
  calm: boolean;
  seen: Set<string>;
}

/** Bütün adalar: zemin, model, iskele, lamba, ağaçlar ve gezilince çekilen bayrak */
export function createIslands(scene: THREE.Scene, kit: Kit, { places, ferry, calm, seen }: Options) {
  const parts: Part[] = [];
  const flags = new Map<string, { flag: THREE.Object3D; raised: number }>();

  for (const place of places) {
    const island = new THREE.Group();
    island.position.set(place.x, 0, place.z);
    scene.add(island);
    kit.cylinder(place.r + 0.9, place.r + 2, 1.5, 18, '#ead8a8', 0, -0.6, 0, island);
    kit.cylinder(place.r - 0.5, place.r + 0.5, 1, 16, '#86a852', 0, GROUND - 1, 0, island);

    const part = models[place.model]({ kit, island, place, ferry, calm });
    if (part) parts.push(part);

    const flag = addPier(kit, island, place);
    flag.visible = seen.has(place.id);
    flags.set(place.id, { flag, raised: flag.visible ? 1 : 0 });
    addTrees(kit, island, place);
  }

  return {
    raiseFlag(id: string) {
      const entry = flags.get(id);
      if (entry) entry.flag.visible = true;
    },
    update(dt: number, time: number) {
      parts.forEach((part) => part.update(dt, time));
      flags.forEach((entry) => {
        if (!entry.flag.visible) return;
        entry.raised = Math.min(1, entry.raised + dt * 0.8);
        entry.flag.position.y = 2 + 3.8 * entry.raised;
      });
    },
  };
}

function addPier(kit: Kit, island: THREE.Group, place: Place) {
  const { box, cylinder, ball } = kit;
  const { r } = place;
  const direction = pierDirection(place);
  const pier = new THREE.Group();
  pier.rotation.y = Math.atan2(direction.x, direction.z);
  island.add(pier);

  box(2.4, 0.3, 7, '#b98a58', 0, 1.1, r + 1.6, pier);
  for (const z of [-1, 1.6, 4.4]) for (const x of [-1.1, 1.1]) cylinder(0.17, 0.17, 2.6, 6, '#7c5637', x, -0.7, r + z, pier);

  cylinder(0.08, 0.1, 2.4, 5, '#12343b', 1.1, 1.4, r + 4.4, pier);
  ball(0.3, 1, '#ffffff', 1.1, 4, r + 4.4, pier).material = kit.lamp;
  const glow = new THREE.Sprite(kit.glow);
  glow.position.set(1.1, 4, r + 4.4);
  glow.scale.setScalar(6);
  pier.add(glow);

  cylinder(0.07, 0.09, 5, 5, '#fbfaf5', -1.1, 1.4, r + 1.6, pier);
  return box(1.7, 1, 0.08, '#c8558e', -1.98, 1.5, r + 1.6, pier);
}

function addTrees(kit: Kit, island: THREE.Group, place: Place) {
  const { random } = kit;
  const direction = pierDirection(place);
  const pierAngle = Math.atan2(direction.x, direction.z);
  const crowded = place.model === 'tower'; // tramvay yolu ağaçlara yer bırakmaz
  const ring = place.r * (crowded ? 0.88 : 0.84);

  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2 + random() * 0.15;
    const fromPier = Math.abs(Math.atan2(Math.sin(angle - pierAngle), Math.cos(angle - pierAngle)));
    const front = Math.cos(angle); // 1: kameraya bakan yüz
    if (fromPier < 0.42 || (front > 0.2 && random() < 0.7) || (crowded && front > -0.2) || random() < 0.2) continue;
    addTree(kit, island, Math.sin(angle) * ring, Math.cos(angle) * ring, 0.75 + random() * 0.5);
  }
}

function addTree({ cylinder, ball, random }: Kit, island: THREE.Group, x: number, z: number, scale: number) {
  const tree = new THREE.Group();
  tree.position.set(x, GROUND - 0.1, z);
  tree.scale.setScalar(scale);
  island.add(tree);
  const isJudasTree = random() < 0.5; // erguvan, değilse servi
  cylinder(0.12, 0.18, 1, 5, '#6b4a3a', 0, 0, 0, tree);
  if (isJudasTree) {
    ball(0.95, 0, '#c8558e', 0, 1.6, 0, tree);
    ball(0.6, 0, '#d977a8', 0.55, 2.1, 0.2, tree);
  } else {
    cylinder(0, 0.65, 3.2, 6, '#2f6650', 0, 0.6, 0, tree);
  }
}
