import * as THREE from 'three';

/** Her karede çalışan sahne parçası */
export interface Part {
  update(dt: number, time: number): void;
}

/** Akşam olunca içeriden aydınlanan yüzeyler */
export const WINDOW = '#29505a';
export const PALE_GLASS = '#cfe9ea';
export const CAR_GLASS = '#dfeeee';
export const SCREEN_PIXEL = '#7fe0c3';

export const INK = '#12343b';
export const PAPER = '#fbfaf5';

/** Bütün modellerin kullandığı malzemeler ve basit şekiller. Her sahne kendi takımını kurar. */
export function createKit() {
  const materials = new Map<string, THREE.MeshLambertMaterial>();
  let seed = 7;

  function material(color: string) {
    let found = materials.get(color);
    if (!found) {
      found = new THREE.MeshLambertMaterial({ color, flatShading: true });
      materials.set(color, found);
    }
    return found;
  }

  function mesh(geometry: THREE.BufferGeometry, color: string, x: number, y: number, z: number, parent: THREE.Object3D) {
    const made = new THREE.Mesh<THREE.BufferGeometry, THREE.Material>(geometry, material(color));
    made.position.set(x, y, z);
    made.castShadow = made.receiveShadow = true;
    parent.add(made);
    return made;
  }

  /** Tabanı y yüksekliğinde duran kutu */
  function box(w: number, h: number, d: number, color: string, x: number, y: number, z: number, parent: THREE.Object3D) {
    return mesh(new THREE.BoxGeometry(w, h, d), color, x, y + h / 2, z, parent);
  }

  /** Tabanı y yüksekliğinde duran silindir ya da koni */
  function cylinder(
    top: number, bottom: number, h: number, sides: number, color: string,
    x: number, y: number, z: number, parent: THREE.Object3D,
  ) {
    return mesh(new THREE.CylinderGeometry(top, bottom, h, sides), color, x, y + h / 2, z, parent);
  }

  function ball(radius: number, detail: number, color: string, x: number, y: number, z: number, parent: THREE.Object3D) {
    return mesh(new THREE.IcosahedronGeometry(radius, detail), color, x, y, z, parent);
  }

  /** Beşik çatı */
  function gable(w: number, d: number, h: number, color: string, x: number, y: number, z: number, parent: THREE.Object3D) {
    const outline = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
    const geometry = new THREE.ExtrudeGeometry(outline, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
    return mesh(geometry, color, x, y, z, parent);
  }

  /** Her ziyarette aynı sırayı veren rastgele sayı; adalar hep aynı görünür. */
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }

  return {
    material, mesh, box, cylinder, ball, gable, random,
    lamp: new THREE.MeshBasicMaterial({ color: '#fffdf2' }),
    glow: new THREE.SpriteMaterial({
      map: glowTexture(), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending,
    }),
    beam: new THREE.MeshBasicMaterial({
      color: '#fff3c4', transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false,
    }),
  };
}

export type Kit = ReturnType<typeof createKit>;

function glowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const context = canvas.getContext('2d')!;
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255,214,130,1)');
  gradient.addColorStop(0.3, 'rgba(255,190,90,.45)');
  gradient.addColorStop(1, 'rgba(255,170,70,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}
