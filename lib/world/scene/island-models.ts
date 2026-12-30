import * as THREE from 'three';
import type { ModelName, Place } from '../places';
import type { Point } from '../route';
import { CAR_GLASS, INK, PALE_GLASS, PAPER, SCREEN_PIXEL, WINDOW, type Kit, type Part } from './kit';

/** Adanın üst yüzeyinin denizden yüksekliği */
export const GROUND = 1.7;

export interface ModelContext {
  kit: Kit;
  island: THREE.Group;
  place: Place;
  ferry: Point;
  calm: boolean;
}

type Model = (context: ModelContext) => Part | void;

function groupAt(parent: THREE.Object3D, x: number, y: number, z: number) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  parent.add(group);
  return group;
}

/** BudgetTracker: banka ve bozuk para kuleleri */
const bank: Model = ({ kit: { box, cylinder, gable, random }, island }) => {
  box(8, 0.6, 6, '#d9d3c2', 0, GROUND, -2, island);
  box(6.4, 3.2, 4.2, '#f3ead6', 0, GROUND + 0.6, -2.4, island);
  for (let i = 0; i < 5; i++) cylinder(0.32, 0.36, 3.2, 8, '#fffaf0', -3 + i * 1.5, GROUND + 0.6, 0.3, island);
  box(7.4, 0.5, 6, '#e6dcc4', 0, GROUND + 3.8, -1.9, island);
  gable(7.4, 6, 1.7, '#c4573a', 0, GROUND + 4.3, -1.9, island);
  box(1.3, 2.1, 0.1, WINDOW, 0, GROUND + 0.6, -0.25, island);
  for (const [x, z, coins] of [[-6, 1.5, 7], [-5.1, 3.6, 4], [6, 2, 9], [5, 4.2, 3]])
    for (let i = 0; i < coins; i++)
      cylinder(0.95, 0.95, 0.32, 14, i % 2 ? '#f2b632' : '#dd9a1f', x + (random() - 0.5) * 0.2, GROUND + i * 0.34, z, island);
};

/** Smart Parking: katlı otopark; arabalar girip çıkar */
const carPark: Model = ({ kit: { box, random }, island }) => {
  const cars: THREE.Group[] = [];
  const paints = ['#c4573a', '#f2b632', '#f7f5ee', '#2d7f9d', '#a8326f', INK];
  for (let floor = 0; floor < 3; floor++) {
    const y = GROUND + floor * 2.3;
    box(11, 0.35, 7, '#cfd4cf', 0, y, -2, island);
    if (floor < 2)
      for (const x of [-5.1, 0, 5.1]) for (const z of [-5.1, 1.1]) box(0.4, 2, 0.4, '#aab3af', x, y + 0.3, z, island);
    for (let i = 0; i < 5; i++) {
      const car = groupAt(island, -4 + i * 2, y + 0.35, 0.1);
      box(1.25, 0.5, 2.3, paints[(floor * 5 + i * 2) % 6], 0, 0.15, 0, car);
      box(1.05, 0.42, 1.2, CAR_GLASS, 0, 0.65, -0.1, car);
      car.visible = random() > 0.35;
      cars.push(car);
    }
  }
  // "P" tabelası
  box(2.4, 2.4, 0.3, '#2460a8', 7.3, GROUND + 2.6, 2.5, island);
  box(0.25, 2.7, 0.25, '#6d7a78', 7.3, GROUND, 2.5, island);
  box(0.35, 1.7, 0.1, '#ffffff', 6.85, GROUND + 2.95, 2.7, island);
  box(1, 0.35, 0.1, '#ffffff', 7.3, GROUND + 4.3, 2.7, island);
  box(1, 0.35, 0.1, '#ffffff', 7.3, GROUND + 3.55, 2.7, island);
  box(0.35, 1, 0.1, '#ffffff', 7.7, GROUND + 3.6, 2.7, island);

  let next = 0;
  return {
    update(_dt, time) {
      if (time < next) return;
      next = time + 1.3;
      const car = cars[Math.floor(Math.random() * cars.length)];
      car.visible = !car.visible;
    },
  };
};

/** İstanbul Ulaşım Asistanı: kule ve çevresinde dönen kırmızı tramvay */
const tower: Model = ({ kit: { box, cylinder, gable, mesh }, island, calm }) => {
  cylinder(2.3, 2.6, 8, 12, '#d9c7a3', 0, GROUND, -1.5, island);
  cylinder(2.7, 2.5, 0.5, 12, '#c2ad85', 0, GROUND + 8, -1.5, island);
  cylinder(2.05, 2.05, 1.7, 12, '#e6d7b8', 0, GROUND + 8.5, -1.5, island);
  cylinder(0, 2.75, 3.6, 12, '#4a6f7c', 0, GROUND + 10.2, -1.5, island);
  cylinder(0.05, 0.05, 1.2, 4, '#f2b632', 0, GROUND + 13.7, -1.5, island);
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    box(0.5, 0.9, 0.5, INK, Math.sin(angle) * 1.95, GROUND + 8.9, -1.5 + Math.cos(angle) * 1.95, island);
  }
  const houses: [number, number, number, string][] = [
    [-4.7, -0.6, 2.2, '#e9b7a0'], [4.7, -0.8, 2.7, '#f3ead6'], [-2.2, 3.6, 1.9, '#a9c4c9'], [1.5, 3.9, 2.3, '#efd08a'],
  ];
  for (const [x, z, height, color] of houses) {
    box(2, height, 1.9, color, x, GROUND, z, island);
    gable(2.3, 2.2, 0.9, '#c4573a', x, GROUND + height, z, island);
    box(0.5, 0.9, 0.1, WINDOW, x, GROUND, z + 0.96, island);
  }

  const railRadius = 7.6;
  const rail = new THREE.TorusGeometry(railRadius, 0.12, 4, 48).rotateX(Math.PI / 2);
  mesh(rail, '#5d6664', 0, GROUND + 0.08, -0.8, island).castShadow = false;

  const tram = groupAt(island, 0, 0, 0);
  box(1.5, 0.35, 3.6, INK, 0, 0.15, 0, tram);
  box(1.5, 1, 3.6, '#c0322b', 0, 0.5, 0, tram);
  box(1.4, 0.75, 3.4, '#f6ecd2', 0, 1.5, 0, tram);
  box(1.6, 0.2, 3.8, '#c0322b', 0, 2.25, 0, tram);
  for (const z of [-1.1, 0, 1.1]) box(1.46, 0.5, 0.7, WINDOW, 0, 1.6, z, tram);
  return {
    update(_dt, time) {
      const angle = calm ? 0.6 : time * 0.32;
      tram.position.set(Math.sin(angle) * railRadius, GROUND, -0.8 + Math.cos(angle) * railRadius);
      tram.rotation.y = angle + Math.PI / 2;
    },
  };
};

/** AllGaming: dev atari makinesi */
const arcade: Model = ({ kit: { box, cylinder, ball }, island, calm }) => {
  const cabinet = groupAt(island, 0, GROUND, -1.5);
  box(6, 2.8, 5, '#a8326f', 0, 0, 0, cabinet);
  box(6, 0.5, 2.4, '#f2b632', 0, 2.8, 1.6, cabinet).rotation.x = 0.22;
  box(6, 6.4, 2.4, '#a8326f', 0, 2.8, -1.3, cabinet);
  box(5, 3.4, 0.2, '#0e2a30', 0, 4, 0, cabinet);
  box(6.3, 1.3, 3.2, '#f2b632', 0, 9, -1, cabinet);
  cylinder(0.13, 0.13, 1, 6, INK, -1.6, 3.3, 1.7, cabinet);
  ball(0.42, 1, '#c0322b', -1.6, 4.4, 1.7, cabinet);
  ['#2d7f9d', '#f7f5ee', '#c0322b'].forEach((color, i) =>
    cylinder(0.32, 0.32, 0.25, 10, color, 0.5 + i * 0.9, 3.25, 1.7, cabinet));
  const pixels = Array.from({ length: 8 }, (_, i) =>
    box(0.42, 0.42, 0.1, SCREEN_PIXEL, -1.9 + i * 0.54, 4.4, 0.12, cabinet));
  return {
    update(_dt, time) {
      const beat = calm ? 0 : time * 2;
      pixels.forEach((pixel, i) => {
        pixel.position.y = 4.6 + Math.round((Math.sin(beat + i * 0.8) + 1) * 2.5) * 0.42;
      });
    },
  };
};

/** LLM Chatbot: telefon kulübesi ve konuşma balonları */
const phoneBox: Model = ({ kit: { box, cylinder, ball }, island, calm }) => {
  box(3.4, 0.4, 3.4, '#8b1f1a', 0, GROUND, -1, island);
  box(3, 6, 3, '#c0322b', 0, GROUND + 0.4, -1, island);
  box(3.4, 0.5, 3.4, '#a32822', 0, GROUND + 6.4, -1, island);
  cylinder(0.9, 1.9, 0.7, 4, '#c0322b', 0, GROUND + 6.9, -1, island).rotation.y = Math.PI / 4;
  for (let y = 0; y < 4; y++)
    for (let x = 0; x < 2; x++) {
      box(1, 0.95, 0.1, PALE_GLASS, -0.6 + x * 1.2, GROUND + 1.1 + y * 1.2, 0.5, island);
      box(0.1, 0.95, 1, PALE_GLASS, 1.5, GROUND + 1.1 + y * 1.2, -1.6 + x * 1.2, island);
    }

  function bubble(x: number, y: number, z: number, width: number, color: string, dots: number) {
    const group = groupAt(island, x, y, z);
    box(width, 1.6, 0.5, color, 0, 0, 0, group);
    cylinder(0, 0.45, 0.8, 4, color, -width / 4, -0.7, 0, group).rotation.x = Math.PI;
    for (let i = 0; i < dots; i++) ball(0.2, 1, INK, (i - (dots - 1) / 2) * 0.7, 0.8, 0.3, group);
    return group;
  }
  const question = bubble(-3.6, GROUND + 5.2, 0, 3.2, PAPER, 3);
  const answer = bubble(3.9, GROUND + 7, 0, 2.6, '#f2b632', 2);
  if (calm) return;
  return {
    update(_dt, time) {
      question.position.y = GROUND + 5.2 + Math.sin(time * 1.4) * 0.25;
      answer.position.y = GROUND + 7 + Math.sin(time * 1.4 + 2) * 0.25;
    },
  };
};

/** Kişisel site: dev dizüstü bilgisayar */
const laptop: Model = ({ kit: { box }, island }) => {
  const base = groupAt(island, 0, GROUND, -1);
  box(7.4, 0.5, 4.6, '#c9d2d6', 0, 0, 1.2, base);
  box(6.4, 0.08, 2.2, '#3b4f5c', 0, 0.5, 0.6, base);
  box(2, 0.08, 1.1, '#aab6bc', 0, 0.5, 2.5, base);
  const screen = groupAt(base, 0, 0.4, -1.1);
  screen.rotation.x = -0.2;
  box(7.4, 5, 0.35, '#c9d2d6', 0, 0, 0, screen);
  box(6.8, 4.3, 0.1, PAPER, 0, 0.35, 0.2, screen);
  box(6.8, 0.6, 0.1, '#2d7f9d', 0, 4.05, 0.24, screen);
  box(3, 1.2, 0.1, '#a8326f', -1.6, 2.5, 0.26, screen);
  ['#f2b632', '#c4573a', '#58b8ab'].forEach((color, i) => box(1.8, 1.3, 0.1, color, -2.2 + i * 2.2, 0.7, 0.26, screen));
  box(2.4, 0.25, 0.1, INK, 1.9, 3.2, 0.26, screen);
  box(1.8, 0.25, 0.1, '#9aa9ab', 1.6, 2.7, 0.26, screen);
};

/** FaceVision: vapuru izleyen dev kamera */
const camera: Model = ({ kit: { box, cylinder, mesh }, island, place, ferry }) => {
  for (const angle of [0, 2.1, 4.2]) {
    const leg = cylinder(0.16, 0.2, 5.4, 6, '#5b4636', Math.sin(angle) * 1.3, GROUND - 0.1, -1 + Math.cos(angle) * 1.3, island);
    leg.rotation.set(-Math.cos(angle) * 0.26, 0, Math.sin(angle) * 0.26);
  }
  const head = groupAt(island, 0, GROUND + 5.2, -1);
  box(4.4, 3, 2.4, '#2d7f9d', 0, 0, 0, head);
  box(1.8, 0.7, 1.6, INK, 0, 3, 0, head);
  box(0.5, 0.4, 0.1, '#c0322b', 1.6, 2.3, 1.25, head);
  const lens = (radius: number, length: number, color: string, x: number, z: number) =>
    mesh(new THREE.CylinderGeometry(radius, radius, length, 16).rotateX(Math.PI / 2), color, x, 1.45, z, head);
  lens(1.25, 1.2, '#aab3af', 0, 1.7);
  lens(1, 0.2, WINDOW, 0, 2.36);
  lens(0.45, 0.1, '#f3f8f3', -0.35, 2.48);
  return {
    update() {
      head.rotation.y = Math.atan2(ferry.x - place.x, ferry.z - place.z + 1);
    },
  };
};

/** Nesne Tanıma: sırayla değişen nesneyi çerçeveleyen kutu */
const objectFrame: Model = ({ kit: { box, cylinder, ball, mesh }, island, calm }) => {
  cylinder(2, 2.3, 1.2, 8, '#d9d3c2', 0, GROUND, -1, island);
  const frame = groupAt(island, 0, GROUND + 3.9, -1);
  const [apple, cup, pyramid] = [0, 1, 2].map(() => groupAt(frame, 0, 0, 0));
  ball(1.5, 1, '#c0322b', 0, 0, 0, apple);
  cylinder(0.09, 0.09, 0.9, 5, '#6b4a3a', 0, 1.3, 0, apple);
  box(0.9, 0.12, 0.45, '#2f6650', 0.5, 1.75, 0, apple);
  cylinder(1.15, 0.9, 2, 12, PAPER, 0, -1.1, 0, cup);
  mesh(new THREE.TorusGeometry(0.62, 0.17, 6, 12), PAPER, 1.25, 0, 0, cup);
  cylinder(1, 1, 0.1, 12, '#6b4a3a', 0, 0.86, 0, cup);
  mesh(new THREE.ConeGeometry(1.5, 2.6, 4), '#f2b632', 0, 0, 0, pyramid);
  const reach = 2.3;
  for (const x of [-1, 1])
    for (const y of [-1, 1]) {
      box(1.1, 0.24, 0.24, PAPER, x * (reach - 0.55), y * reach - 0.1, 1.6, frame);
      box(0.24, 1.1, 0.24, PAPER, x * reach, y * (reach - 0.55) - 0.55, 1.6, frame);
    }
  const objects = [apple, cup, pyramid];
  return {
    update(_dt, time) {
      const shown = Math.floor(time / 3.5) % objects.length;
      objects.forEach((object, i) => {
        object.visible = i === shown;
        object.rotation.y = calm ? 0.4 : time * 0.9;
      });
    },
  };
};

/** Soket Sohbeti: iki direk arasında gidip gelen mesajlar */
const masts: Model = ({ kit: { box, cylinder, gable }, island, calm }) => {
  for (const x of [-4, 4]) {
    cylinder(0.14, 0.5, 7.5, 4, '#c0322b', x, GROUND, -1, island);
    box(1.6, 0.16, 0.16, PAPER, x, GROUND + 6.6, -1, island);
    box(2, 1.4, 1.8, '#f3ead6', x, GROUND, 1.2, island);
    gable(2.3, 2.1, 0.8, '#4a6f7c', x, GROUND + 1.4, 1.2, island);
    box(0.5, 0.9, 0.1, WINDOW, x, GROUND, 2.15, island);
  }
  box(8, 0.07, 0.07, INK, 0, GROUND + 6.7, -1, island);
  const messages = ['#f2b632', '#58b8ab', PAPER].map((color) => box(1, 0.7, 0.3, color, 0, GROUND + 6.1, -1, island));
  return {
    update(_dt, time) {
      messages.forEach((message, i) => {
        message.position.x = Math.sin((calm ? 1 : time * 0.8) + i * 2.1) * 3.4;
      });
    },
  };
};

/** Virüs Simülasyonu: kalkan ve önünde dönen virüs */
const shield: Model = ({ kit: { box, ball, mesh }, island, calm }) => {
  const virus = groupAt(island, -1.9, GROUND + 3.4, -0.6);
  ball(1.35, 1, '#7a9f35', 0, 0, 0, virus);
  const corners = new THREE.IcosahedronGeometry(1, 0).getAttribute('position');
  const placed = new Set<string>();
  for (let i = 0; i < corners.count; i++) {
    const direction = new THREE.Vector3().fromBufferAttribute(corners, i);
    const key = direction.toArray().map((n) => n.toFixed(2)).join();
    if (placed.has(key)) continue; // yüzler köşeleri paylaşır
    placed.add(key);
    const at = direction.clone().multiplyScalar(1.65);
    mesh(new THREE.ConeGeometry(0.24, 0.9, 5), '#5c7d22', at.x, at.y, at.z, virus)
      .quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  }

  const outline = new THREE.Shape();
  outline.moveTo(0, -2.6);
  outline.quadraticCurveTo(2.1, -1.2, 2, 1.5);
  outline.lineTo(0, 2.2);
  outline.lineTo(-2, 1.5);
  outline.quadraticCurveTo(-2.1, -1.2, 0, -2.6);
  const plate = mesh(new THREE.ExtrudeGeometry(outline, { depth: 0.5, bevelEnabled: false }), '#2d7f9d', 2.3, GROUND + 2.6, -1, island);
  plate.rotation.y = -0.25;
  box(0.4, 1.1, 0.2, PAPER, -0.45, -0.75, 0.55, plate).rotation.z = 0.75;
  box(0.4, 2.1, 0.2, PAPER, 0.4, -0.75, 0.55, plate).rotation.z = -0.6;
  if (calm) return;
  return {
    update(_dt, time) {
      virus.rotation.set(time * 0.4, time * 0.7, 0);
      virus.position.y = GROUND + 3.4 + Math.sin(time * 1.6) * 0.3;
    },
  };
};

/** Çoklu Dil Çeviri: yön tabelaları ve küre */
const signpost: Model = ({ kit: { box, cylinder, ball }, island, calm }) => {
  cylinder(0.16, 0.2, 7.4, 6, '#5b4636', 1.9, GROUND, -0.8, island);
  const signs: [string, number][] = [
    ['#c0322b', 0.3], ['#2d7f9d', -0.35], ['#f2b632', 0.2], ['#2f6650', -0.2], ['#a8326f', 0.4], [PAPER, -0.3],
  ];
  signs.forEach(([color, turn], i) => {
    box(3, 0.72, 0.18, color, 1.9 + (i % 2 ? -0.7 : 0.7), GROUND + 6.4 - i * 0.95, -0.8, island).rotation.y = turn;
  });
  cylinder(0.9, 1.2, 0.7, 8, '#d9d3c2', -2.7, GROUND, -0.4, island);
  const globe = groupAt(island, -2.7, GROUND + 2.5, -0.4);
  globe.rotation.z = 0.35;
  ball(1.7, 2, '#58b8ab', 0, 0, 0, globe);
  for (const [x, y, z, radius] of [[1, 0.6, 0.9, 0.75], [-1, 0.3, 1, 0.7], [-0.3, -1, -1, 0.8], [0.7, 0.7, -1.1, 0.7], [-1.3, -0.4, -0.6, 0.55]])
    ball(radius, 1, '#86a852', x, y, z, globe);
  if (calm) return;
  return {
    update(_dt, time) {
      globe.rotation.y = time * 0.5;
    },
  };
};

/** İletişim: deniz feneri */
const lighthouse: Model = ({ kit, island, calm }) => {
  const { box, cylinder, gable, mesh } = kit;
  for (let i = 0; i < 5; i++)
    cylinder(1.75 - i * 0.17, 1.92 - i * 0.17, 1.7, 12, i % 2 ? '#c0322b' : PAPER, 0, GROUND + i * 1.7, -1, island);
  cylinder(1.6, 1.4, 0.35, 12, INK, 0, GROUND + 8.5, -1, island);
  mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.4, 10), PAPER, 0, GROUND + 9.55, -1, island)
    .material = new THREE.MeshBasicMaterial({ color: '#ffe08a' });
  cylinder(0, 1.35, 1.2, 12, '#c0322b', 0, GROUND + 10.3, -1, island);
  box(3, 1.8, 2.4, '#f3ead6', -3.4, GROUND, 0.4, island);
  gable(3.4, 2.8, 1.1, '#c4573a', -3.4, GROUND + 1.8, 0.4, island);

  const cone = new THREE.ConeGeometry(2.4, 17, 16, 1, true).translate(0, -8.5, 0).rotateX(-Math.PI / 2);
  const beam = new THREE.Mesh(cone, kit.beam);
  beam.position.set(0, GROUND + 9.5, -1);
  island.add(beam);
  return {
    update(_dt, time) {
      beam.rotation.y = calm ? 0.8 : time * 0.6;
    },
  };
};

export const models: Record<ModelName, Model> = {
  bank, carPark, tower, arcade, phoneBox, laptop, camera, objectFrame, masts, shield, signpost, lighthouse,
};
