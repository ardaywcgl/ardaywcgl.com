// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { ProjectList } from '@/components/world/project-list';
import { WorldShell } from '@/components/world/world-shell';
import type { WorldEvents } from '@/lib/world/create-world';
import tr from '@/messages/tr.json';

const world = {
  setMode: vi.fn(), setPaused: vi.fn(), goTo: vi.fn(), leaveCard: vi.fn(), setDusk: vi.fn(),
  setSound: vi.fn(), throwSimit: vi.fn(), horn: vi.fn(), dispose: vi.fn(),
};
let events: WorldEvents;
const createWorld = vi.fn();

// Gerçek sahne WebGL ister; burada yalnızca React'in ona ne söylediğine bakılır.
vi.mock('@/lib/world/create-world', () => ({ createWorld: (...args: unknown[]) => createWorld(...args) }));
vi.mock('@/lib/navigation', () => ({
  usePathname: () => '/projects',
  Link: ({ children, href }: { children: React.ReactNode; href: string }) => <a href={href}>{children}</a>,
}));

const escape = () => fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape', code: 'Escape' });
const button = (name: string) => screen.getByRole('button', { name });
const settle = () => act(async () => { await vi.dynamicImportSettled(); });

async function openGame({ fails = false } = {}) {
  createWorld.mockImplementation((_elements, given: WorldEvents) => {
    if (fails) throw new Error('3B yok');
    events = given;
    return world;
  });
  render(
    <NextIntlClientProvider locale="tr" messages={tr}>
      <WorldShell><ProjectList /></WorldShell>
    </NextIntlClientProvider>,
  );
  await settle();
}

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  window.history.replaceState(null, '', '/projects');
  window.matchMedia = vi.fn().mockReturnValue({ matches: false });
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(cleanup);

test('Esc önce menüyü, sonra kartı kapatır', async () => {
  await openGame();
  act(() => events.onDock('allgaming'));
  fireEvent.click(button('İskeleler'));
  escape();
  expect(button('İskeleler').getAttribute('aria-expanded')).toBe('false');
  expect(world.leaveCard).not.toHaveBeenCalled();
  escape();
  expect(world.leaveCard).toHaveBeenCalledOnce();
});

test('liste açılınca sahne durur, deniz susar ve odak dönüş düğmesine gider', async () => {
  await openGame();
  fireEvent.click(button('Ses aç'));
  expect(world.setSound).toHaveBeenLastCalledWith(true);
  fireEvent.click(button('İskeleler'));
  fireEvent.click(button('Liste olarak gör'));
  expect(world.setPaused).toHaveBeenLastCalledWith(true);
  expect(world.setSound).toHaveBeenLastCalledWith(false);
  expect(document.activeElement).toBe(button('Haritaya dön'));
});

test('3B açılamazsa liste, adresteki projeden açılır', async () => {
  window.history.replaceState(null, '', '/projects#budget-tracker');
  await openGame({ fails: true });
  expect(document.activeElement?.id).toBe('proje-budget-tracker');
  expect(screen.queryByRole('button', { name: 'Haritaya dön' })).toBeNull();
});

test('3B oyun sırasında kapanırsa okunan proje listede açılır', async () => {
  await openGame();
  act(() => events.onDock('allgaming'));
  act(() => events.onLost());
  expect(document.activeElement?.id).toBe('proje-allgaming');
});

test('sürüş ipucunun süresi deniz gelince başlar', async () => {
  vi.useFakeTimers();
  try {
    createWorld.mockReturnValue(world);
    render(
      <NextIntlClientProvider locale="tr" messages={tr}>
        <WorldShell><ProjectList /></WorldShell>
      </NextIntlClientProvider>,
    );
    act(() => { vi.advanceTimersByTime(20_000); }); // yavaş bağlantı
    await act(async () => { await vi.dynamicImportSettled(); });
    expect(screen.getByRole('status').textContent).toBe(tr.world.hintKeys);
    act(() => { vi.advanceTimersByTime(20_000); });
    expect(screen.getByRole('status').textContent).toBe('0 / 12 iskele gezildi');
  } finally {
    vi.useRealTimers();
  }
});

test('ekran okuyucu haritada başlığı ve ana bölümü bulur, ses düğmesi tek şey söyler', async () => {
  await openGame();
  expect(screen.getByRole('main')).toBeTruthy();
  expect(screen.getByRole('heading', { level: 1, name: 'Projelerim' })).toBeTruthy();
  expect(button('Ses aç').hasAttribute('aria-pressed')).toBe(false);
});

test('listeden öbür dile geçilir', async () => {
  await openGame({ fails: true });
  expect(screen.getByRole('link', { name: 'English' }).getAttribute('href')).toBe('/en/projects');
});
