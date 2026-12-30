import * as THREE from 'three';
import type { World } from './handle';
import { PLACES, dockOf, findPlace, solidsOf, type Place } from './places';
import { createNavigator, type Point } from './route';
import { createQualityMeter, gameKey, type GameKey, type Mode } from './rules';
import { createCameraRig } from './scene/camera';
import { createDaylight } from './scene/daylight';
import { ROUTE_SPEED, createFerry } from './scene/ferry';
import { createGulls } from './scene/gulls';
import { createIslands } from './scene/islands';
import { createKit } from './scene/kit';
import { createSea } from './scene/sea';
import { createSound } from './sound';

export interface WorldEvents {
  /** Vapur bir iskeleye yanaştı (id) ya da ayrıldı (null). */
  onDock(id: string | null): void;
  onGullCatch(total: number): void;
  /** Tarayıcı 3B bağlamını kapattı; sahne artık çizilemez. */
  onLost(): void;
}

export interface WorldElements {
  container: HTMLElement;
  name: HTMLElement | null;
  labels: Map<string, HTMLElement>;
  ferryMarker: SVGElement | null;
}

interface Options {
  calm: boolean;
  dusk: boolean;
  seen: Set<string>;
}

const DOCK_REACH = 5.2;
const DOCK_SPEED = 7;
const CRUISE_SPEED = 5;
/** Hakkımda açıkken vapurun kendi kendine attığı tur */
const CRUISE: Point[] = [{ x: 15, z: 2 }, { x: 2, z: -20 }, { x: -15, z: -2 }, { x: 0, z: 17 }];

/** Sahneyi kurar ve döngüyü başlatır. Tarayıcı 3B açamıyorsa hata fırlatır. */
export function createWorld(elements: WorldElements, events: WorldEvents, { calm, dusk, seen }: Options): World {
  const { container, labels, ferryMarker } = elements;
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const canvas = renderer.domElement;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  let maxPixelRatio = 2;
  container.append(canvas);

  const mist = new THREE.Color();
  const scene = new THREE.Scene();
  scene.background = mist;
  scene.fog = new THREE.Fog(mist, 120, 250);
  scene.fog.color = mist; // deniz, sis ve gökyüzü aynı rengi paylaşır

  const visited = new Set(seen);
  const solids = solidsOf(PLACES);
  const { route } = createNavigator(solids);
  const kit = createKit();
  const sea = createSea(scene, PLACES, mist, calm);
  const ferry = createFerry(scene, kit, solids, calm);
  const islands = createIslands(scene, kit, { places: PLACES, ferry: ferry.state, calm, seen: visited });
  const daylight = createDaylight(scene, kit, sea, mist, PLACES, calm);
  const rig = createCameraRig(calm);
  const sound = createSound();
  const quality = createQualityMeter();
  let caught = 0;
  const gulls = createGulls(scene, kit, ferry, () => {
    sound.chirp();
    events.onGullCatch(++caught);
  });
  daylight.setDusk(dusk);
  ferry.showDots(false);

  let mode: Mode = 'about';
  let paused = false;
  let docked: Place | null = null;
  let dismissed: Place | null = null; // kartı kapatılan ada; uzaklaşana kadar yeniden açılmaz
  let destination: Place | null = null;
  let cruiseStop = 0;
  const pressed = new Set<GameKey>();
  const timers = new Set<ReturnType<typeof setTimeout>>();

  /* ---- yanaşma */

  function setDocked(place: Place | null) {
    if (docked === place) return;
    docked = place;
    if (place && !visited.has(place.id)) {
      visited.add(place.id);
      islands.raiseFlag(place.id);
      if (visited.size === PLACES.length) celebrate();
    }
    events.onDock(place?.id ?? null);
  }

  function checkDock() {
    const { x, z, speed } = ferry.state;
    const near = PLACES.find((place) => Math.hypot(x - dockOf(place).x, z - dockOf(place).z) < DOCK_REACH) ?? null;
    if (!near) dismissed = null;
    const arrived = !ferry.isSailing || (destination === near && speed < DOCK_SPEED);
    if (near && near !== dismissed && arrived) setDocked(near);
    else if (!near || (ferry.isSailing && destination !== near)) setDocked(null);
  }

  function sailTo(point: Point, place: Place | null = null) {
    destination = place;
    dismissed = null;
    ferry.setPath(route(ferry.state, point));
  }

  function goTo(place: Place) {
    const dock = dockOf(place);
    if (Math.hypot(ferry.state.x - dock.x, ferry.state.z - dock.z) < 3) {
      dismissed = null;
      setDocked(place);
    } else {
      setDocked(null);
      sailTo(dock, place);
    }
  }

  function leaveCard() {
    if (!docked) return;
    dismissed = docked;
    setDocked(null);
  }

  function horn({ silent = false } = {}) {
    if (!silent) sound.horn();
    gulls.scare();
    for (let i = 0; i < 5; i++) ferry.puff();
  }

  /** Son iskeleye de uğranınca: düdük (ses açıksa) ve simit yağmuru */
  function celebrate() {
    horn({ silent: !sound.isSeaOn });
    for (let i = 0; i < 14; i++) {
      const timer = setTimeout(() => {
        timers.delete(timer);
        gulls.throwSimit();
      }, 300 + i * 260);
      timers.add(timer);
    }
  }

  /* ---- girdi */

  function onKeyDown(event: KeyboardEvent) {
    const isInside = (selector: string) => event.target instanceof Element && event.target.closest(selector) !== null;
    const key = gameKey({
      code: event.code, ctrlKey: event.ctrlKey, metaKey: event.metaKey, altKey: event.altKey,
      onControl: isInside('button, a, summary'), inPanel: isInside('[data-panel]'),
    }, { mode, listOpen: paused });
    if (!key) return;
    if (key === 'horn') return event.repeat ? undefined : horn();
    event.preventDefault(); // oklar ve boşluk sayfayı kaydırmasın
    if (key === 'simit') return event.repeat ? undefined : gulls.throwSimit();
    pressed.add(key);
    destination = null;
    if (ferry.isSailing) ferry.setPath([]);
  }

  function onKeyUp(event: KeyboardEvent) {
    const key = gameKey({ code: event.code, ctrlKey: false, metaKey: false, altKey: false, onControl: false, inPanel: false }, { mode, listOpen: paused });
    if (key) pressed.delete(key);
  }

  const releaseKeys = () => pressed.clear();

  const raycaster = new THREE.Raycaster();
  const seaLevel = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  function onPointerDown(event: PointerEvent) {
    if (mode === 'about' || event.button !== 0) return;
    const box = canvas.getBoundingClientRect();
    const pointer = new THREE.Vector2(
      ((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2,
    );
    raycaster.setFromCamera(pointer, rig.camera);
    const hit = raycaster.ray.intersectPlane(seaLevel, new THREE.Vector3());
    if (!hit) return;
    const place = PLACES.find((p) => Math.hypot(hit.x - p.x, hit.z - p.z) < p.r + 2);
    if (place) goTo(place);
    else sailTo(hit);
  }

  function onContextLost(event: Event) {
    event.preventDefault();
    renderer.setAnimationLoop(null);
    events.onLost();
  }

  /* ---- döngü */

  function steering(): Point {
    const axis = (minus: GameKey, plus: GameKey) => Number(pressed.has(plus)) - Number(pressed.has(minus));
    return { x: axis('left', 'right'), z: axis('up', 'down') };
  }

  function advance(dt: number) {
    time += dt;
    if (mode === 'about' && !calm && !ferry.isSailing) ferry.setPath(route(ferry.state, CRUISE[cruiseStop++ % CRUISE.length]));
    ferry.update(dt, time, steering(), mode === 'about' ? CRUISE_SPEED : ROUTE_SPEED);
    if (mode === 'game') checkDock();
    sea.update(dt, time);
    islands.update(dt, time);
    gulls.update(dt, time);
    rig.update(dt, { mode, docked, ferry: ferry.state });
    daylight.update(dt, ferry.state, rig.look);
  }

  function updateOverlay() {
    rig.placeLabels(PLACES, labels, { mode, docked, ferry: ferry.state }, elements.name?.getBoundingClientRect() ?? null);
    const { x, z, heading } = ferry.state;
    const degrees = (-heading * 180) / Math.PI;
    ferryMarker?.setAttribute('transform', `translate(${x.toFixed(1)},${z.toFixed(1)}) rotate(${degrees.toFixed(0)})`);
  }

  function resize() {
    const { clientWidth, clientHeight } = container;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxPixelRatio));
    renderer.setSize(clientWidth, clientHeight);
    rig.resize(clientWidth, clientHeight);
  }

  let time = 0;
  let last = performance.now();
  function frame(now: number) {
    const elapsed = now - last;
    last = now;
    if (paused) return;
    const lower = quality.add(elapsed);
    if (lower) {
      maxPixelRatio = lower.pixelRatio;
      daylight.setShadows(lower.shadows);
      resize();
    }
    advance(Math.min(elapsed / 1000, 0.05));
    updateOverlay();
    renderer.render(scene, rig.camera);
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', releaseKeys);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('webglcontextlost', onContextLost);
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();
  renderer.setAnimationLoop(frame);

  if (process.env.NODE_ENV === 'development') {
    // Tarayıcı denetimleri için: zamanı beklemeden ilerletir.
    Object.assign(window, {
      __vapur: {
        ferry: ferry.state,
        renderer,
        run(seconds: number) {
          for (let i = 0; i < seconds * 60; i++) advance(1 / 60);
          updateOverlay();
        },
      },
    });
  }

  return {
    setMode(newMode) {
      if (newMode === mode) return;
      mode = newMode;
      releaseKeys();
      setDocked(null);
      dismissed = null;
      destination = null;
      ferry.setPath([]);
      ferry.showDots(mode === 'game');
    },
    setPaused(on) {
      paused = on;
      releaseKeys();
    },
    goTo(id) {
      const place = findPlace(id);
      if (place && mode === 'game') goTo(place);
    },
    leaveCard,
    setDusk: daylight.setDusk,
    setSound: sound.setSea,
    throwSimit: gulls.throwSimit,
    horn: () => horn(),
    dispose() {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', releaseKeys);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      sound.dispose();
      disposeScene(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}

function disposeScene(scene: THREE.Scene) {
  scene.traverse((object) => {
    if (object instanceof THREE.Light) object.dispose();
    if (!(object instanceof THREE.Mesh || object instanceof THREE.Sprite)) return;
    object.geometry.dispose();
    for (const material of [object.material].flat()) {
      if ('map' in material) material.map?.dispose();
      material.dispose();
    }
  });
}
