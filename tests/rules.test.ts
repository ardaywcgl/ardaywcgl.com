import { describe, expect, test } from 'vitest';
import { createQualityMeter, gameKey, loadSeen, placeFromHash, saveSeen, type Mode } from '@/lib/world/rules';

const key = { code: '', ctrlKey: false, metaKey: false, altKey: false, onControl: false };
const game: { mode: Mode; listOpen: boolean } = { mode: 'game', listOpen: false };

describe('tuşlar', () => {
  test('oyunda yön, simit, düdük ve kapatma', () => {
    const codes = ['ArrowUp', 'KeyW', 'ArrowDown', 'KeyS', 'ArrowLeft', 'KeyA', 'ArrowRight', 'KeyD', 'Space', 'KeyH', 'Escape'];
    expect(codes.map((code) => gameKey({ ...key, code }, game))).toEqual([
      'up', 'up', 'down', 'down', 'left', 'left', 'right', 'right', 'simit', 'horn', 'close',
    ]);
    expect(gameKey({ ...key, code: 'KeyQ' }, game)).toBeNull();
  });

  test('Hakkımda ve liste açıkken sayfa kendi tuşlarını kullanır', () => {
    expect(gameKey({ ...key, code: 'ArrowUp' }, { mode: 'about', listOpen: false })).toBeNull();
    expect(gameKey({ ...key, code: 'ArrowUp' }, { mode: 'game', listOpen: true })).toBeNull();
  });

  test('tarayıcı kısayolları ve düğmedeki boşluk oyuna gitmez', () => {
    expect(gameKey({ ...key, code: 'KeyD', ctrlKey: true }, game)).toBeNull();
    expect(gameKey({ ...key, code: 'Space', onControl: true }, game)).toBeNull();
  });
});

test('adresteki ada', () => {
  expect(placeFromHash('#budget-tracker')).toBe('budget-tracker');
  for (const hash of ['', '#', '#yanlis', '#%']) expect(placeFromHash(hash)).toBeNull();
});

describe('gezilenler', () => {
  const storageWith = (value: string | null) => ({ getItem: () => value, setItem: () => {} }) as unknown as Storage;
  const throwingStorage = {
    getItem: () => { throw new Error('kapalı'); },
    setItem: () => { throw new Error('kapalı'); },
  } as unknown as Storage;

  test('kayıt yoksa, kapalıysa ya da bozuksa oyun çalışır', () => {
    expect(loadSeen(null).size).toBe(0);
    expect(loadSeen(throwingStorage).size).toBe(0);
    expect(loadSeen(storageWith(null)).size).toBe(0);
    expect(loadSeen(storageWith('budget-tracker,yanlis'))).toEqual(new Set(['budget-tracker']));
    expect(() => saveSeen(throwingStorage, new Set(['x']))).not.toThrow();
    expect(() => saveSeen(null, new Set(['x']))).not.toThrow();
  });

  test('kaydedilen geri okunur', () => {
    let saved: string | null = null;
    const storage = { getItem: () => saved, setItem: (_: string, v: string) => { saved = v; } } as unknown as Storage;
    saveSeen(storage, new Set(['allgaming', 'contact']));
    expect(loadSeen(storage)).toEqual(new Set(['allgaming', 'contact']));
  });
});

describe('kalite', () => {
  const feed = (meter: ReturnType<typeof createQualityMeter>, frameMs: number) =>
    Array.from({ length: 60 }, () => meter.add(frameMs)).filter(Boolean);

  test('yavaş cihazda iki basamak düşer', () => {
    const meter = createQualityMeter();
    expect(feed(meter, 30)).toEqual([{ pixelRatio: 1.25, shadows: true }]);
    expect(feed(meter, 30)).toEqual([{ pixelRatio: 1, shadows: false }]);
    expect(feed(meter, 30)).toEqual([]);
  });

  test('hızlı cihaz ve arka plandaki sekme düşürmez', () => {
    expect(feed(createQualityMeter(), 16)).toEqual([]);
    expect(feed(createQualityMeter(), 1000)).toEqual([]);
  });
});
