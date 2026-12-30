import * as THREE from 'three';
import type { Place } from '../places';
import type { Point } from '../route';
import type { Mode } from '../rules';

const ZOOM = { about: 0.62, sailing: 1, docked: 1.18 };
const WIDE_SCREEN = 700;

interface View {
  mode: Mode;
  docked: Place | null;
  ferry: Point;
}

/** Vapuru izleyen kamera. Hakkımda açıkken kâğıdın kapatmadığı alanı ortalar. */
export function createCameraRig(calm: boolean) {
  const camera = new THREE.PerspectiveCamera(36, 1, 1, 400);
  const look = new THREE.Vector3(0, 0, 6);
  const goal = new THREE.Vector3();
  let width = 1;
  let height = 1;
  let zoom = 0;
  let besideCard = 0; // 1: proje kartına yer açılmış
  let besideSheet = 1; // 1: Hakkımda kâğıdına yer açılmış

  const approach = (from: number, to: number, rate: number, dt: number) =>
    calm || Math.abs(to - from) < 0.0005 ? to : from + (to - from) * (1 - Math.exp(-dt * rate));

  function wantedZoom({ mode, docked }: View) {
    const portrait = Math.min(1.75, Math.max(1, 1.25 / camera.aspect));
    return (mode === 'about' ? ZOOM.about : docked ? ZOOM.docked : ZOOM.sailing) * portrait;
  }

  function placeLabels(places: Place[], labels: Map<string, HTMLElement>, view: View, nameBox: DOMRect | null) {
    const wide = width > WIDE_SCREEN;
    const menuWidth = wide ? 560 : 240;
    for (const place of places) {
      const label = labels.get(place.id);
      if (!label) continue;
      goal.set(place.x, place.labelHeight, place.z).project(camera);
      const x = ((goal.x + 1) / 2) * width;
      let y = ((1 - goal.y) / 2) * height;
      if (x > width - menuWidth && y > 20 && y < 105) y = 105; // menünün altına kaydır
      const onScreen = goal.z < 1 && x > 40 && x < width - 40 && y > 20 && y < height - 20;
      const underName = nameBox !== null && y < nameBox.bottom + 34 && x < nameBox.right + 70;
      const visible = view.mode === 'game' && onScreen && !underName && view.docked !== place;
      label.style.visibility = visible ? 'visible' : 'hidden';
      if (visible) label.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
    }
  }

  return {
    camera,
    look,
    placeLabels,
    resize(newWidth: number, newHeight: number) {
      width = Math.max(1, newWidth);
      height = Math.max(1, newHeight);
      camera.aspect = width / height;
    },
    update(dt: number, view: View) {
      const wide = width > WIDE_SCREEN;
      zoom = zoom === 0 ? wantedZoom(view) : approach(zoom, wantedZoom(view), 1.6, dt);
      besideCard = approach(besideCard, view.docked ? 1 : 0, 2.5, dt);
      besideSheet = approach(besideSheet, view.mode === 'about' ? 1 : 0, 3, dt);

      goal.set(view.ferry.x, 0, view.ferry.z);
      if (view.docked) goal.lerp(new THREE.Vector3(view.docked.x, 2, view.docked.z), 0.45 * besideCard);
      if (wide) goal.x += 7 * besideCard;
      else goal.z += 9 * besideCard;
      if (calm) look.copy(goal);
      else look.lerp(goal, 1 - Math.exp(-dt * 3.2));

      camera.position.set(0, 31, 37).multiplyScalar(zoom).add(look);
      camera.lookAt(look);
      const sheetWidth = Math.min(width * 0.56, 780);
      const offsetX = wide ? (-besideSheet * sheetWidth) / 2 : 0;
      const offsetY = wide ? 0 : besideSheet * height * 0.35;
      camera.setViewOffset(width, height, offsetX, offsetY, width, height);
      camera.updateMatrixWorld();
    },
  };
}
