import * as THREE from 'three';
import type { Place } from '../places';
import type { Point } from '../route';
import { CAR_GLASS, PALE_GLASS, SCREEN_PIXEL, WINDOW, type Kit } from './kit';
import type { Sea } from './sea';

const palette = (colors: Record<'mist' | 'deep' | 'shallow' | 'foam' | 'sun' | 'sky' | 'ground' | 'lamp', string>) =>
  Object.fromEntries(Object.entries(colors).map(([name, hex]) => [name, new THREE.Color(hex)])) as Record<keyof typeof colors, THREE.Color>;

/** Güneş, gökyüzü ve lambalar; gündüz ile akşam arasında yumuşak geçer. */
export function createDaylight(scene: THREE.Scene, kit: Kit, sea: Sea, mist: THREE.Color, places: Place[], calm: boolean) {
  const day = palette({
    mist: '#d3e5e1', deep: '#1a6a73', shallow: '#58b8ab', foam: '#f3f8f3',
    sun: '#ffe6bf', sky: '#f4fbff', ground: '#5f8b7c', lamp: '#fffdf2',
  });
  const evening = palette({
    mist: '#b0708a', deep: '#1d2f5e', shallow: '#4a6f9e', foam: '#e6cfe0',
    sun: '#ff9a5c', sky: '#a9a3e0', ground: '#33406b', lamp: '#ffdf9a',
  });
  const windowLight = new THREE.Color('#ffc05a');

  const sky = new THREE.HemisphereLight();
  const sun = new THREE.DirectionalLight();
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 1, far: 160 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.06;
  const ferryLight = new THREE.PointLight('#ffc879', 0, 26, 1.6);
  const islandLight = new THREE.PointLight('#ffc879', 0, 34, 1.4);
  scene.add(sky, sun, sun.target, ferryLight, islandLight);

  let target = 0;
  let dusk = -1; // 0 gündüz, 1 akşam; ilk karede doğrudan hedefe geçer

  function paint() {
    const blend = (color: THREE.Color, name: keyof typeof day) => color.copy(day[name]).lerp(evening[name], dusk);
    blend(mist, 'mist');
    blend(sea.colors.deep, 'deep');
    blend(sea.colors.shallow, 'shallow');
    blend(sea.colors.foam, 'foam');
    blend(sun.color, 'sun');
    blend(sky.color, 'sky');
    blend(sky.groundColor, 'ground');
    blend(kit.lamp.color, 'lamp');
    sun.intensity = 2.6 - dusk;
    sky.intensity = 1.9 - 0.75 * dusk;
    kit.glow.opacity = dusk * 0.9;
    kit.beam.opacity = 0.26 + 0.3 * dusk;
    for (const glass of [WINDOW, PALE_GLASS, CAR_GLASS]) kit.material(glass).emissive.copy(windowLight).multiplyScalar(dusk * 0.85);
    const pixel = kit.material(SCREEN_PIXEL);
    pixel.emissive.copy(pixel.color).multiplyScalar(dusk * 0.85);
  }

  return {
    setDusk(on: boolean) {
      target = on ? 1 : 0;
    },
    setShadows(on: boolean) {
      sun.castShadow = on;
    },
    update(dt: number, ferry: Point, look: THREE.Vector3) {
      if (dusk !== target) {
        const arrived = dusk < 0 || calm || Math.abs(target - dusk) < 0.004;
        dusk = arrived ? target : dusk + (target - dusk) * (1 - Math.exp(-dt * 1.8));
        paint();
      }
      sun.position.set(look.x - 32 - 12 * dusk, 52 - 22 * dusk, look.z + 22);
      sun.target.position.copy(look);

      ferryLight.intensity = dusk * 60;
      ferryLight.position.set(ferry.x, 5.5, ferry.z);
      const distance = (place: Place) => Math.hypot(place.x - ferry.x, place.z - ferry.z);
      const nearest = places.reduce((a, b) => (distance(b) < distance(a) ? b : a));
      islandLight.intensity = dusk * 75;
      islandLight.position.set(nearest.x + 3, 9, nearest.z + nearest.r * 0.75);
    },
  };
}
