// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { createSound } from '@/lib/world/sound';

const context = { resume: vi.fn(), suspend: vi.fn(), close: vi.fn() };
const hide = (hidden: boolean) => {
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(hidden);
  document.dispatchEvent(new Event('visibilitychange'));
};
afterEach(() => vi.unstubAllGlobals());

test('sekme arka plana geçince ses durur, dönünce sürer', () => {
  // Her Web Audio düğümü kendine bağlanabilen boş bir nesnedir.
  class Node { connect = (next: unknown) => next; start() {} stop() {} frequency = param; gain = param; }
  const param = { setTargetAtTime() {}, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} };
  for (const name of ['GainNode', 'OscillatorNode', 'BiquadFilterNode', 'AudioBufferSourceNode']) vi.stubGlobal(name, Node);
  vi.stubGlobal('AudioContext', class {
    sampleRate = 10; currentTime = 0; destination = {};
    createBuffer = () => ({ getChannelData: () => [] });
    resume = context.resume; suspend = context.suspend; close = context.close;
  });

  const sound = createSound();
  hide(true);
  expect(context.suspend).not.toHaveBeenCalled(); // hiç ses açılmadı
  sound.setSea(true);
  hide(true);
  expect(context.suspend).toHaveBeenCalledOnce();
  context.resume.mockClear();
  hide(false);
  expect(context.resume).toHaveBeenCalledOnce();
  sound.dispose();
  hide(true);
  expect(context.suspend).toHaveBeenCalledOnce();
});
