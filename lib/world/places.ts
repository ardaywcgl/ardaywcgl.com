/** Projelerin adaları. Metinler burada değil, lib/projects.ts içinde; ikisi `id` ile eşleşir. */

export type ModelName =
  | 'bank' | 'carPark' | 'tower' | 'arcade' | 'phoneBox' | 'laptop'
  | 'camera' | 'objectFrame' | 'masts' | 'shield' | 'signpost' | 'lighthouse';

export interface Place {
  id: string;
  x: number;
  z: number;
  /** Adanın yarıçapı */
  r: number;
  /** İsim etiketinin denizden yüksekliği */
  labelHeight: number;
  model: ModelName;
}

export type Circle = { x: number; z: number; r: number };

export const CONTACT_ID = 'contact';

export const PLACES: Place[] = [
  { id: 'budget-tracker', x: -36, z: -12, r: 10, labelHeight: 11, model: 'bank' },
  { id: 'smart-parking-ml', x: 33, z: -27, r: 11, labelHeight: 11, model: 'carPark' },
  { id: 'istanbul-transportation-assistant', x: -3, z: -45, r: 12, labelHeight: 17, model: 'tower' },
  { id: 'allgaming', x: 40, z: 14, r: 10, labelHeight: 14.5, model: 'arcade' },
  { id: 'llm-chatbot', x: -31, z: 27, r: 9, labelHeight: 11, model: 'phoneBox' },
  { id: 'ardaywcgl-com', x: 38, z: -68, r: 7, labelHeight: 10, model: 'laptop' },
  { id: 'opencv-face-recognition', x: -70, z: 8, r: 7, labelHeight: 12, model: 'camera' },
  { id: 'ml-math-image-process', x: -44, z: -52, r: 7, labelHeight: 12, model: 'objectFrame' },
  { id: 'chatbot-supported-socket', x: 44, z: 52, r: 7, labelHeight: 11, model: 'masts' },
  { id: 'virus-antivirus', x: 72, z: -8, r: 7, labelHeight: 11, model: 'shield' },
  { id: 'multiple-translate', x: -22, z: 66, r: 7, labelHeight: 11, model: 'signpost' },
  { id: CONTACT_ID, x: 9, z: 38, r: 7, labelHeight: 14.5, model: 'lighthouse' },
];

export function findPlace(id: string): Place | undefined {
  return PLACES.find((place) => place.id === id);
}

/** İskeleler dünyanın ortasına bakar. */
export function pierDirection(place: Place): { x: number; z: number } {
  const distance = Math.hypot(place.x, place.z);
  return { x: -place.x / distance, z: -place.z / distance };
}

function alongPier(place: Place, distance: number) {
  const direction = pierDirection(place);
  return { x: place.x + direction.x * (place.r + distance), z: place.z + direction.z * (place.r + distance) };
}

/** Vapurun yanaştığı nokta */
export function dockOf(place: Place): { x: number; z: number } {
  return alongPier(place, 8.6);
}

/** Vapurun giremeyeceği daireler: her ada ve iskelesi */
export function solidsOf(places: Place[]): Circle[] {
  return places.flatMap((place) => [
    { x: place.x, z: place.z, r: place.r + 1.6 },
    { ...alongPier(place, 2), r: 1.2 },
    { ...alongPier(place, 4.3), r: 1.2 },
  ]);
}
