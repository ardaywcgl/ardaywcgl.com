import { expect, test } from 'vitest';
import { createHandle, type World } from '@/lib/world/handle';

function recorder() {
  const calls: string[] = [];
  const world = new Proxy({}, {
    get: (_, name) => (...args: unknown[]) => { calls.push([String(name), ...args].join(' ')); },
  }) as World;
  return { calls, world };
}

test('sahne gelmeden verilen son komutlar sırayla uygulanır', () => {
  const { calls, world } = recorder();
  const handle = createHandle();
  handle.setMode('about');
  handle.setMode('game');
  handle.goTo('allgaming');
  handle.throwSimit();
  handle.horn();
  handle.attach(world);
  expect(calls).toEqual(['setMode game', 'goTo allgaming']);
});

test('geri dönünce bekleyen ada unutulur', () => {
  const { calls, world } = recorder();
  const handle = createHandle();
  handle.setMode('game');
  handle.goTo('allgaming');
  handle.setMode('about');
  handle.attach(world);
  expect(calls).toEqual(['setMode about']);
});

test('akşam ve ses ayarı da saklanır, bağlandıktan sonra komutlar doğrudan gider', () => {
  const { calls, world } = recorder();
  const handle = createHandle();
  handle.setSound(true);
  handle.setDusk(true);
  handle.setPaused(true);
  handle.setMode('game');
  handle.attach(world);
  handle.horn();
  handle.leaveCard();
  expect(calls).toEqual(['setMode game', 'setDusk true', 'setSound true', 'setPaused true', 'horn', 'leaveCard']);
});

test('kapatılan sahne artık komut almaz, yenisi son durumu alır', () => {
  const first = recorder();
  const second = recorder();
  const handle = createHandle();
  handle.setMode('game');
  handle.attach(first.world);
  handle.dispose();
  handle.setDusk(true);
  handle.attach(second.world);
  expect(first.calls).toEqual(['setMode game', 'dispose']);
  expect(second.calls).toEqual(['setMode game', 'setDusk true']);
});
