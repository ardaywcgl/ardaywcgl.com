import * as THREE from 'three';
import type { Circle } from '../places';
import { WORLD_LIMIT, type Point } from '../route';
import { INK, PAPER, WINDOW, type Kit } from './kit';

const HULL_RADIUS = 1.6;
const DOT_SPACING = 1.6;
const MAX_DOTS = 200;

export const DRIVE_SPEED = 15;
export const ROUTE_SPEED = 19;

/** İki açı arasındaki en kısa fark */
export const angleBetween = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

/** Vapur: modeli, sürüşü, rotası, köpük izi ve dumanı */
export function createFerry(scene: THREE.Scene, kit: Kit, solids: Circle[], calm: boolean) {
  const state = { x: 0, z: 6, heading: Math.PI, speed: 0 };
  let path: Point[] = [];

  const boat = new THREE.Group();
  const hull = buildHull(kit);
  boat.add(hull);
  scene.add(boat);

  const dots = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.16, 8), new THREE.MeshBasicMaterial({ color: '#fffdf2' }), MAX_DOTS,
  );
  dots.count = 0;
  dots.frustumCulled = false;
  scene.add(dots);

  const wake = createPuffs(scene, 46, () => new THREE.Mesh(
    new THREE.CircleGeometry(1, 9).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: '#f3f8f3', transparent: true, depthWrite: false }),
  ));
  const smoke = createPuffs(scene, 12, () => new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.4, 0),
    new THREE.MeshLambertMaterial({ color: '#ffffff', transparent: true, flatShading: true }),
  ));
  let sailedSinceWake = 0;
  let sinceSmoke = 0;
  let sinceDots = 0;

  function drawDots() {
    const matrix = new THREE.Matrix4();
    let count = 0;
    let from: Point = state;
    for (const to of path) {
      const length = Math.hypot(to.x - from.x, to.z - from.z);
      for (let along = DOT_SPACING; along < length && count < MAX_DOTS; along += DOT_SPACING) {
        const part = along / length;
        dots.setMatrixAt(count++, matrix.makeTranslation(from.x + (to.x - from.x) * part, 0.42, from.z + (to.z - from.z) * part));
      }
      from = to;
    }
    dots.count = count;
    dots.instanceMatrix.needsUpdate = true;
  }

  function setPath(points: Point[]) {
    path = points;
    drawDots();
  }

  function puff() {
    if (calm) return;
    const drift = () => (Math.random() - 0.5) * 0.6;
    smoke.emit(state.x - Math.sin(state.heading) * 0.7 + drift(), 4.9 + Math.random() * 0.6, state.z - Math.cos(state.heading) * 0.7 + drift());
  }

  /** Rotadaki sıradaki noktaya yönelir; varınca yavaşlar. */
  function followPath(): { x: number; z: number; speed: number } {
    const next = path[0];
    const distance = Math.hypot(next.x - state.x, next.z - state.z);
    const isLast = path.length === 1;
    if (distance < (isLast ? 1.1 : 2.6)) {
      setPath(path.slice(1));
      return { x: 0, z: 0, speed: 0 };
    }
    return {
      x: (next.x - state.x) / distance,
      z: (next.z - state.z) / distance,
      speed: isLast ? Math.min(ROUTE_SPEED, 1.8 + distance * 1.1) : ROUTE_SPEED,
    };
  }

  function stayOnWater() {
    for (const solid of solids) {
      const dx = state.x - solid.x;
      const dz = state.z - solid.z;
      const distance = Math.hypot(dx, dz);
      const closest = solid.r + HULL_RADIUS;
      if (distance === 0 || distance >= closest) continue;
      state.x = solid.x + (dx / distance) * closest;
      state.z = solid.z + (dz / distance) * closest;
      state.speed *= 0.96;
    }
    const fromCenter = Math.hypot(state.x, state.z);
    if (fromCenter > WORLD_LIMIT) {
      state.x *= WORLD_LIMIT / fromCenter;
      state.z *= WORLD_LIMIT / fromCenter;
    }
  }

  /** steer: klavyeyle istenen yön; (0,0) ise varsa rota izlenir. */
  function update(dt: number, time: number, steer: Point, speedLimit: number) {
    let goal = { ...steer, speed: DRIVE_SPEED };
    if (!steer.x && !steer.z && path.length) goal = followPath();
    if (path.length && (sinceDots += dt) > 0.12) {
      sinceDots = 0;
      drawDots();
    }

    let turn = 0;
    if (goal.x || goal.z) {
      const difference = angleBetween(Math.atan2(goal.x, goal.z), state.heading);
      turn = THREE.MathUtils.clamp(difference * 3.2, -2.3, 2.3);
      state.heading += turn * dt;
      const wanted = Math.min(goal.speed, speedLimit) * Math.max(0.12, Math.cos(difference));
      state.speed += (wanted - state.speed) * Math.min(1, dt * 1.9);
    } else {
      state.speed *= Math.exp(-dt * 2.4);
    }
    state.x += Math.sin(state.heading) * state.speed * dt;
    state.z += Math.cos(state.heading) * state.speed * dt;
    stayOnWater();

    boat.position.set(state.x, 0.25 + (calm ? 0 : Math.sin(time * 1.7) * 0.1), state.z);
    boat.rotation.y = state.heading;
    const lean = calm ? 0 : -turn * 0.045 + Math.sin(time * 1.3) * 0.018;
    hull.rotation.z += (lean - hull.rotation.z) * Math.min(1, dt * 4);
    hull.rotation.x = -state.speed * 0.0035;

    updateTrail(dt);
  }

  function updateTrail(dt: number) {
    sailedSinceWake += dt * state.speed;
    if (sailedSinceWake > 0.75) {
      sailedSinceWake = 0;
      const sin = Math.sin(state.heading);
      const cos = Math.cos(state.heading);
      for (const side of [-0.8, 0.8]) wake.emit(state.x - sin * 3.4 + cos * side, 0.34, state.z - cos * 3.4 - sin * side);
    }
    wake.update(dt * 0.62, (mesh, life) => {
      mesh.scale.setScalar(0.35 + (1 - life) * 1.15);
      mesh.material.opacity = life * 0.6;
    });

    sinceSmoke += dt;
    if (sinceSmoke > 0.42) {
      sinceSmoke = 0;
      puff();
    }
    smoke.update(dt * 0.34, (mesh, life) => {
      mesh.position.y += dt * 1.3;
      mesh.position.x += dt * 0.7;
      mesh.scale.setScalar(0.5 + (1 - life) * 1.6);
      mesh.material.opacity = life * 0.7;
    });
  }

  return {
    state: state as Readonly<typeof state>,
    get isSailing() {
      return path.length > 0;
    },
    setPath,
    showDots(visible: boolean) {
      dots.visible = visible;
    },
    puff,
    update,
  };
}

export type Ferry = ReturnType<typeof createFerry>;

/** Sırayla yeniden kullanılan, yavaşça sönen parçacıklar */
function createPuffs<M extends THREE.Material>(
  scene: THREE.Scene, count: number, make: () => THREE.Mesh<THREE.BufferGeometry, M>,
) {
  const puffs = Array.from({ length: count }, () => {
    const mesh = make();
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, life: 0 };
  });
  let next = 0;

  return {
    emit(x: number, y: number, z: number) {
      const puff = puffs[next++ % count];
      puff.life = 1;
      puff.mesh.visible = true;
      puff.mesh.position.set(x, y, z);
    },
    update(fade: number, apply: (mesh: THREE.Mesh<THREE.BufferGeometry, M>, life: number) => void) {
      for (const puff of puffs) {
        if (puff.life <= 0) continue;
        puff.life -= fade;
        puff.mesh.visible = puff.life > 0;
        if (puff.mesh.visible) apply(puff.mesh, puff.life);
      }
    },
  };
}

/** İki ucu sivri şehir hatları vapuru */
function buildHull({ box, cylinder, mesh }: Kit) {
  const hull = new THREE.Group();
  hull.scale.setScalar(1.12);

  function deck(width: number, length: number, height: number, color: string, y: number) {
    const outline = new THREE.Shape();
    outline.moveTo(0, length / 2);
    outline.quadraticCurveTo(width / 2, length * 0.32, width / 2, length * 0.12);
    outline.lineTo(width / 2, -length * 0.3);
    outline.quadraticCurveTo(width * 0.42, -length / 2, 0, -length / 2);
    outline.quadraticCurveTo(-width * 0.42, -length / 2, -width / 2, -length * 0.3);
    outline.lineTo(-width / 2, length * 0.12);
    outline.quadraticCurveTo(-width / 2, length * 0.32, 0, length / 2);
    const geometry = new THREE.ExtrudeGeometry(outline, { depth: height, bevelEnabled: false, curveSegments: 5 });
    mesh(geometry.rotateX(Math.PI / 2).translate(0, height, 0), color, 0, y, 0, hull);
  }
  deck(2.7, 7.4, 0.5, INK, -0.2);
  deck(2.75, 7.5, 0.5, PAPER, 0.3);
  deck(2.5, 6.4, 0.12, '#c99a62', 0.8);

  // Alt salon, üst salon, kaptan köşkü
  box(1.9, 0.8, 4.1, PAPER, 0, 0.9, -0.3, hull);
  box(1.94, 0.36, 3.8, WINDOW, 0, 1.15, -0.3, hull);
  box(2.2, 0.14, 4.6, PAPER, 0, 1.7, -0.3, hull);
  box(1.5, 0.7, 2.4, PAPER, 0, 1.84, -0.1, hull);
  box(1.54, 0.32, 2.2, WINDOW, 0, 2.05, -0.1, hull);
  box(1.8, 0.12, 2.8, PAPER, 0, 2.54, -0.1, hull);
  box(1.1, 0.6, 0.8, '#c99a62', 0, 2.66, 0.75, hull);
  box(1.14, 0.28, 0.6, WINDOW, 0, 2.85, 0.8, hull);
  // Baca
  cylinder(0.36, 0.42, 1.3, 12, '#f2b632', 0, 2.6, -0.6, hull);
  cylinder(0.38, 0.38, 0.28, 12, INK, 0, 3.85, -0.6, hull);
  return hull;
}
