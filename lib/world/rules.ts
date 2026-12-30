import { CONTACT_ID, findPlace } from './places';

export type Mode = 'about' | 'game';
export type GameKey = 'up' | 'down' | 'left' | 'right' | 'simit' | 'horn';

const KEYS: Record<string, GameKey> = {
  ArrowUp: 'up', KeyW: 'up',
  ArrowDown: 'down', KeyS: 'down',
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
  Space: 'simit', KeyH: 'horn',
};

interface KeyPress {
  code: string;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
  /** Odak bir düğme ya da bağlantıda mı? */
  onControl: boolean;
  /** Odak proje kartının ya da İskeleler menüsünün içinde mi? */
  inPanel: boolean;
}

/** Tuş oyuna aitse anlamını, sayfaya aitse null döner. */
export function gameKey(press: KeyPress, state: { mode: Mode; listOpen: boolean }): GameKey | null {
  if (state.mode === 'about' || state.listOpen) return null;
  if (press.ctrlKey || press.metaKey || press.altKey) return null;
  if (press.code === 'Space' && press.onControl) return null;
  if (press.onControl && press.inPanel && press.code.startsWith('Arrow')) return null; // kart ve menü kaysın
  return KEYS[press.code] ?? null;
}

export type Layer = 'menu' | 'list' | 'card';

/** Esc'nin kapatacağı en üstteki katman */
export function layerToClose(open: { menuOpen: boolean; listOpen: boolean; cardOpen: boolean }): Layer | null {
  if (open.menuOpen) return 'menu';
  if (open.listOpen) return 'list';
  return open.cardOpen ? 'card' : null;
}

/** "#budget-tracker" → "budget-tracker"; böyle bir ada yoksa null */
export function placeFromHash(hash: string): string | null {
  return findPlace(hash.slice(1))?.id ?? null;
}

/** Liste kendiliğinden açılınca gösterilecek yazının id'si: okunan ya da adreste istenen proje */
export function listTarget(docked: string | null, hash: string): string | null {
  const id = docked ?? placeFromHash(hash);
  return id && id !== CONTACT_ID ? `proje-${id}` : null;
}

const SEEN_KEY = 'vapur-gezilen';

/** Tarayıcı kaydı kapalı olabilir; o zaman gezilenler yalnızca bu ziyaret boyunca tutulur. */
export function loadSeen(storage: Storage | null): Set<string> {
  try {
    const saved = storage?.getItem(SEEN_KEY) ?? '';
    return new Set(saved.split(',').filter(findPlace));
  } catch {
    return new Set();
  }
}

export function saveSeen(storage: Storage | null, seen: Set<string>): void {
  try {
    storage?.setItem(SEEN_KEY, Array.from(seen).join());
  } catch {
    // Kaydedilemedi; oyun kayıtsız sürer.
  }
}

export type Quality = { pixelRatio: number; shadows: boolean };

const LOWER_QUALITIES: Quality[] = [
  { pixelRatio: 1.25, shadows: true },
  { pixelRatio: 1, shadows: false },
];
const SAMPLE_SIZE = 60;
const SLOW_FRAME_MS = 24;
const PAUSED_FRAME_MS = 250; // bundan uzun kare, arka plandaki sekme demektir

/** Kare sürelerini izler; cihaz zorlanıyorsa geçilecek kaliteyi döner. */
export function createQualityMeter() {
  let level = 0;
  let total = 0;
  let count = 0;

  return {
    add(frameMs: number): Quality | null {
      if (frameMs > PAUSED_FRAME_MS || level === LOWER_QUALITIES.length) return null;
      total += frameMs;
      count++;
      if (count < SAMPLE_SIZE) return null;
      const slow = total / count > SLOW_FRAME_MS;
      total = count = 0;
      return slow ? LOWER_QUALITIES[level++] : null;
    },
  };
}
