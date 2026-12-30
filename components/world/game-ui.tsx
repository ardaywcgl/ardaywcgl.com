'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/lib/navigation';
import { projects } from '@/lib/projects';
import type { World } from '@/lib/world/handle';
import { PLACES } from '@/lib/world/places';
import styles from './world.module.css';

interface Props {
  locale: 'tr' | 'en';
  world: World;
  goTo(id: string): void;
  seen: Set<string>;
  message: string;
  /** Vapurun yanaştığı ada */
  docked: string | null;
  menuOpen: boolean;
  setMenuOpen(open: boolean): void;
  dusk: boolean;
  setDusk(on: boolean): void;
  sound: boolean;
  setSound(on: boolean): void;
  openList(): void;
}

/** Oyunun üstündeki düğmeler, ada etiketleri ve mini harita */
export function GameUi(props: Props) {
  const { locale, world, goTo, seen, message, docked, menuOpen, setMenuOpen, dusk, setDusk, sound, setSound, openList } = props;
  const t = useTranslations('world');
  const otherLocale = locale === 'tr' ? 'en' : 'tr';
  const nameOf = (id: string) => projects.find((project) => project.id === id)?.shortName[locale] ?? t('contactName');

  return (
    <div data-card={docked !== null || undefined} className={styles.game}>
      <p className={styles.name} data-name aria-hidden="true">Yasir Arda<br />Ayvacıoğlu</p>

      <nav className={styles.menu}>
        <div className={styles.menuButtons}>
          <Link className={styles.button} href="/">{t('about')}</Link>
          <span className={styles.settings}>
            <button className={styles.button} aria-pressed={sound} onClick={() => setSound(!sound)}>{t(sound ? 'soundOff' : 'soundOn')}</button>
            <button className={styles.button} onClick={() => setDusk(!dusk)}>{t(dusk ? 'makeDay' : 'makeEvening')}</button>
          </span>
          <button className={styles.button} aria-expanded={menuOpen} aria-controls="iskeleler" onClick={() => setMenuOpen(!menuOpen)}>
            {t('docks')}
          </button>
        </div>
        <ul id="iskeleler" data-panel hidden={!menuOpen}>
          {PLACES.map(({ id }) => (
            <li key={id}>
              <button onClick={() => goTo(id)}>
                {nameOf(id)}
                {seen.has(id) && <span className={styles.visited}>{t('visited')}</span>}
              </button>
            </li>
          ))}
          <li className={styles.menuEnd}><button onClick={openList}>{t('viewAsList')}</button></li>
          <li>
            {/* Düz bağlantı: Next'in Link'i, dil yönlendirmesinde adresteki adayı (#) düşürüyor. */}
            <a href={`/${otherLocale}/projects${docked ? `#${docked}` : ''}`} lang={otherLocale}>{t('otherLanguage')}</a>
          </li>
        </ul>
      </nav>

      {/* Etiketler İskeleler menüsünün görsel tekrarı; klavye ve ekran okuyucu menüyü kullanır. */}
      <div aria-hidden="true">
        {PLACES.map(({ id }) => (
          <button key={id} data-label={id} className={styles.label} tabIndex={-1} onClick={() => goTo(id)}>{nameOf(id)}</button>
        ))}
        <svg className={styles.miniMap} viewBox="-100 -100 200 200">
          {PLACES.map(({ id, x, z, r }) => (
            <circle key={id} cx={x} cy={z} r={r} className={seen.has(id) ? styles.visitedIsland : undefined} onClick={() => goTo(id)} />
          ))}
          <path data-ferry d="M0,11 L7,-8 L0,-4 L-7,-8 Z" />
        </svg>
      </div>

      <div className={styles.bottom}>
        <button className={styles.button} onClick={() => world.throwSimit()}>{t('throwSimit')}</button>
        <button className={styles.button} onClick={() => world.horn()}>{t('blowHorn')}</button>
        <p role="status">{message}</p>
      </div>
    </div>
  );
}
