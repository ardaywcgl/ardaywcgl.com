import * as THREE from 'three';
import { angleBetween, type Ferry } from './ferry';
import type { Kit } from './kit';

const GRAVITY = 11;
const MAX_SIMITS = 6;

interface Simit {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
}

/** Vapuru izleyen martılar ve onlara atılan simitler */
export function createGulls(scene: THREE.Scene, kit: Kit, ferry: Ferry, onCatch: () => void) {
  const gulls = Array.from({ length: 7 }, (_, i) => {
    const { body, leftWing, rightWing } = buildGull(kit);
    body.position.set(i * 2 - 6, 6, 6);
    scene.add(body);
    return {
      body, leftWing, rightWing,
      phase: i * 0.9, radius: 3.4 + i * 0.65, height: 5.4 + (i % 3) * 0.8,
      fright: 0, target: null as Simit | null,
    };
  });
  let simits: Simit[] = [];
  const goal = new THREE.Vector3();

  function remove(simit: Simit) {
    scene.remove(simit.mesh);
    simit.mesh.geometry.dispose();
    simits = simits.filter((other) => other !== simit);
    for (const gull of gulls) if (gull.target === simit) gull.target = null;
  }

  function throwSimit() {
    if (simits.length >= MAX_SIMITS) return;
    const { x, z, heading, speed } = ferry.state;
    const side = heading + (Math.random() < 0.5 ? -1 : 1) * (Math.PI / 2);
    const simit = {
      mesh: kit.mesh(new THREE.TorusGeometry(0.32, 0.13, 6, 12), '#b8692c', x, 3.4, z, scene),
      velocity: new THREE.Vector3(Math.sin(side) * 4 + Math.sin(heading) * speed, 9.5, Math.cos(side) * 4 + Math.cos(heading) * speed),
    };
    simits.push(simit);
    const distance = (gull: (typeof gulls)[number]) => gull.body.position.distanceTo(simit.mesh.position);
    const [nearest] = gulls.filter((gull) => !gull.target).sort((a, b) => distance(a) - distance(b));
    if (nearest) nearest.target = simit;
  }

  function update(dt: number, time: number) {
    for (const simit of simits) {
      simit.velocity.y -= GRAVITY * dt;
      simit.mesh.position.addScaledVector(simit.velocity, dt);
      simit.mesh.rotation.x += dt * 6;
      simit.mesh.rotation.y += dt * 4;
      if (simit.mesh.position.y < 0) remove(simit);
    }

    const { x, z, heading } = ferry.state;
    for (const gull of gulls) {
      const { position, rotation } = gull.body;
      let chase = 1.7;
      if (gull.target) {
        chase = 11;
        goal.copy(gull.target.mesh.position);
        if (position.distanceTo(goal) < 1.7) {
          remove(gull.target);
          onCatch();
        }
      } else {
        gull.fright = Math.max(0, gull.fright - dt * 0.45);
        const angle = time * 0.55 + gull.phase;
        const radius = gull.radius * (1 + gull.fright * 2.2);
        goal.set(
          x - Math.sin(heading) * 2 + Math.sin(angle) * radius,
          gull.height + gull.fright * 3 + Math.sin(time * 1.1 + gull.phase) * 0.5,
          z - Math.cos(heading) * 2 + Math.cos(angle) * radius,
        );
      }
      const before = { x: position.x, z: position.z };
      position.lerp(goal, 1 - Math.exp(-chase * dt));
      const moved = { x: position.x - before.x, z: position.z - before.z };
      if (moved.x ** 2 + moved.z ** 2 > 1e-6)
        rotation.y += angleBetween(Math.atan2(moved.x, moved.z), rotation.y) * Math.min(1, dt * 6);
      const flap = Math.sin(time * (gull.target ? 15 : 6) + gull.phase * 3) * 0.5;
      gull.leftWing.rotation.z = -flap;
      gull.rightWing.rotation.z = flap;
    }
  }

  return {
    throwSimit,
    scare() {
      for (const gull of gulls) gull.fright = 1;
    },
    update,
  };
}

function buildGull({ box }: Kit) {
  const body = new THREE.Group();
  box(0.26, 0.24, 0.95, '#ffffff', 0, 0, 0, body);
  box(0.12, 0.1, 0.24, '#f2b632', 0, 0.06, 0.55, body);
  const wing = (side: number) => {
    const group = new THREE.Group();
    group.position.set(side * 0.1, 0.16, 0);
    body.add(group);
    box(1, 0.06, 0.42, '#ffffff', side * 0.5, 0, 0, group);
    box(0.36, 0.065, 0.36, '#7e8f92', side * 1.05, 0, -0.03, group);
    return group;
  };
  return { body, leftWing: wing(-1), rightWing: wing(1) };
}
