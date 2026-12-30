'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, usePathname } from '@/lib/navigation';
import { createHandle } from '@/lib/world/handle';
import { PLACES } from '@/lib/world/places';
import { layerToClose, listTarget, loadSeen, placeFromHash, saveSeen, type Mode } from '@/lib/world/rules';
import { GameUi } from './game-ui';
import { PlaceCard } from './place-card';
import styles from './world.module.css';

type SceneStatus = 'loading' | 'ready' | 'failed' | 'lost';

const HINT_MS = 9000;
const MESSAGE_MS = 2600;

function browserStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null; // tarayıcı kaydı kapalı
  }
}

function isEvening() {
  const hour = new Date().getHours();
  return hour >= 18 || hour < 6;
}

/** Hakkımda ve oyunun ortak kabuğu. 3B sahneyi yazıdan sonra yükler ve sayfa geçişinde açık tutar. */
export function WorldShell({ children }: { children: React.ReactNode }) {
  const t = useTranslations('world');
  const locale = useLocale() as 'tr' | 'en';
  const mode: Mode = usePathname() === '/projects' ? 'game' : 'about';

  const [world] = useState(createHandle);
  const [status, setStatus] = useState<SceneStatus>('loading');
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [docked, setDocked] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [listRequested, setListRequested] = useState(false);
  const [dusk, setDusk] = useState(false);
  const [sound, setSound] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const shell = useRef<HTMLDivElement>(null);
  const sea = useRef<HTMLDivElement>(null);
  const backToMap = useRef<HTMLButtonElement>(null);
  const modeNow = useRef(mode);
  modeNow.current = mode;
  const dockedNow = useRef(docked);
  dockedNow.current = docked;
  const messageTimer = useRef<ReturnType<typeof setTimeout>>();

  const sceneWorks = status === 'loading' || status === 'ready';
  const listOpen = mode === 'game' && (listRequested || !sceneWorks);

  const say = useCallback((text: string, duration = MESSAGE_MS) => {
    clearTimeout(messageTimer.current);
    setMessage(text);
    messageTimer.current = setTimeout(() => setMessage(null), duration);
  }, []);
  useEffect(() => () => clearTimeout(messageTimer.current), []);

  /* Sahneyi bir kez yükle. */
  useEffect(() => {
    let cancelled = false;
    const storage = browserStorage();
    const visited = loadSeen(storage);
    const evening = isEvening();
    setSeen(new Set(visited));
    setDusk(evening);

    function onDock(id: string | null) {
      setDocked(id);
      // Kart Esc ile ya da uzaklaşınca kapanırsa odak görünmeyen kartta kalmasın.
      if (!id && document.activeElement?.closest(`.${styles.card}`)) sea.current?.focus({ preventScroll: true });
      if (id && !visited.has(id)) {
        visited.add(id);
        saveSeen(storage, visited);
        setSeen(new Set(visited));
      }
      // Adresteki ada, açık olan karta uyar; böylece tek bir proje paylaşılabilir.
      if (modeNow.current === 'game') {
        const { pathname, search } = window.location;
        window.history.replaceState(null, '', `${pathname}${search}${id ? `#${id}` : ''}`);
      }
    }

    import('@/lib/world/create-world')
      .then(({ createWorld }) => {
        if (cancelled) return;
        const labels = Array.from(shell.current!.querySelectorAll<HTMLElement>('[data-label]'));
        world.attach(createWorld(
          {
            container: sea.current!,
            name: shell.current!.querySelector('[data-name]'),
            labels: new Map(labels.map((label) => [label.dataset.label!, label])),
            ferryMarker: shell.current!.querySelector('[data-ferry]'),
          },
          { onDock, onGullCatch: (total) => say(t('gullCatch', { count: total })), onLost: () => setStatus('lost') },
          { calm: window.matchMedia('(prefers-reduced-motion: reduce)').matches, dusk: evening, seen: visited },
        ));
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('failed');
      });

    return () => {
      cancelled = true;
      world.dispose();
    };
  }, [world, say, t]);

  /* Arayüzdeki durum → sahne */
  useEffect(() => world.setMode(mode), [world, mode]);
  useEffect(() => world.setPaused(listOpen), [world, listOpen]);
  useEffect(() => world.setDusk(dusk), [world, dusk]);
  useEffect(() => {
    // Liste ses düğmesini örter; susturulamayan ses çalmasın.
    if (sound || status === 'ready') world.setSound(sound && !listOpen);
  }, [world, sound, status, listOpen]);

  /* İpucu, deniz göründükten sonra verilir. */
  useEffect(() => {
    if (mode === 'about' || status !== 'ready') return;
    const touch = window.matchMedia('(pointer: coarse), (max-width: 700px)').matches;
    say(t(touch ? 'hintTouch' : 'hintKeys'), HINT_MS);
  }, [mode, status, say, t]);

  /* Sayfa değişince: odak ve adresteki ada */
  const firstMode = useRef(true);
  useEffect(() => {
    setMenuOpen(false);
    setListRequested(false);
    if (mode === 'about') {
      setSound(false);
      // Sayfa değil kâğıt kaydığı için odak ilk açılışta da orada olmalı; yoksa PageDown ve oklar işlemez.
      const target = shell.current?.querySelector<HTMLElement>(firstMode.current ? 'main' : 'main h1');
      if (!firstMode.current || document.activeElement === document.body) target?.focus({ preventScroll: true });
    } else {
      sea.current?.focus({ preventScroll: true });
    }
    firstMode.current = false;
    if (mode === 'about') return;

    const visitHash = () => {
      const id = placeFromHash(window.location.hash);
      if (id) world.goTo(id);
    };
    visitHash();
    window.addEventListener('hashchange', visitHash);
    return () => window.removeEventListener('hashchange', visitHash);
  }, [mode, world]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      const layer = layerToClose({ menuOpen, listOpen: listRequested, cardOpen: docked !== null && !listOpen });
      if (layer === 'menu') {
        if (document.activeElement?.closest('#iskeleler')) {
          shell.current?.querySelector<HTMLElement>('[aria-controls="iskeleler"]')?.focus();
        }
        setMenuOpen(false);
      }
      if (layer === 'list') setListRequested(false);
      if (layer === 'card') world.leaveCard();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [world, menuOpen, listRequested, listOpen, docked]);

  /* Liste açılınca odak geri dönüş düğmesine, kapanınca haritaya gider. */
  const listWasOpen = useRef(false);
  useEffect(() => {
    if (listRequested) backToMap.current?.focus();
    else if (listWasOpen.current && modeNow.current === 'game') sea.current?.focus({ preventScroll: true });
    listWasOpen.current = listRequested;
  }, [listRequested]);

  /* 3B açılmadığı için liste kendiliğinden geldiyse odak okunan ya da istenen projeye gider. */
  const listForced = listOpen && !sceneWorks;
  useEffect(() => {
    if (!listForced) return;
    const id = listTarget(dockedNow.current, window.location.hash);
    const target = (id && document.getElementById(id)) || shell.current?.querySelector<HTMLElement>('main h1');
    target?.focus({ preventScroll: true });
    if (id) target?.scrollIntoView();
  }, [listForced]);

  function goTo(id: string) {
    setMenuOpen(false);
    sea.current?.focus({ preventScroll: true });
    world.goTo(id);
  }

  function closeCard() {
    world.leaveCard();
    sea.current?.focus({ preventScroll: true });
  }

  const otherLocale = locale === 'tr' ? 'en' : 'tr';
  const counter = seen.size === PLACES.length ? t('allVisited') : t('visitedCount', { count: seen.size, total: PLACES.length });

  return (
    <div ref={shell} className={styles.world} data-mode={mode}>
      <div
        ref={sea}
        className={styles.sea}
        tabIndex={-1}
        role="img"
        aria-label={t('mapLabel')}
        onPointerDown={() => setMenuOpen(false)}
        onWheel={(event) => {
          if (mode === 'about') shell.current?.querySelector('main')?.scrollBy({ top: event.deltaY });
        }}
      />

      <div role="main" hidden={mode === 'about' || listOpen}>
        {mode === 'game' && <h1 className="sr-only">{t('projects')}</h1>}
        <GameUi
          locale={locale}
          world={world}
          goTo={goTo}
          seen={seen}
          message={status === 'loading' ? t('loading') : message ?? counter}
          docked={docked}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          dusk={dusk}
          setDusk={setDusk}
          sound={sound}
          setSound={setSound}
          openList={() => {
            setMenuOpen(false);
            setListRequested(true);
          }}
        />
        <PlaceCard id={docked} locale={locale} onClose={closeCard} />
      </div>

      <div className={mode === 'game' ? styles.listPage : undefined} hidden={mode === 'game' && !listOpen}>
        {mode === 'game' && (
          <div className={styles.listBar}>
            <Link className={styles.button} href="/">{t('about')}</Link>
            {sceneWorks && <button className={styles.button} ref={backToMap} data-needs-js onClick={() => setListRequested(false)}>{t('backToMap')}</button>}
            <a className={styles.barLink} href={`/${otherLocale}/projects`} lang={otherLocale}>{t('otherLanguage')}</a>
            {!sceneWorks && <p role="status">{t(status === 'lost' ? 'sceneLost' : 'sceneFailed')}</p>}
          </div>
        )}
        {children}
      </div>
      <noscript>
        <style>{`.${styles.listPage}[hidden]{display:block!important}[data-needs-js]{display:none!important}`}</style>
      </noscript>
    </div>
  );
}
