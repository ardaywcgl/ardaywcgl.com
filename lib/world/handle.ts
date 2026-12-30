import type { Mode } from './rules';

export interface World {
  setMode(mode: Mode): void;
  /** Liste açıkken sahne durur ve tuşları dinlemez. */
  setPaused(on: boolean): void;
  goTo(id: string): void;
  /** Açık proje kartını kapatır; vapur yerinde kalır. */
  leaveCard(): void;
  setDusk(on: boolean): void;
  setSound(on: boolean): void;
  throwSimit(): void;
  horn(): void;
  dispose(): void;
}

/**
 * Arayüzün sahneyle konuştuğu aracı. 3B sahne sonradan yüklendiği için, o gelene kadar
 * istenen son durumu saklar ve sahne bağlanınca uygular.
 */
export function createHandle(): World & { attach(world: World): void } {
  let world: World | null = null;
  let mode: Mode | null = null;
  let dusk: boolean | null = null;
  let sound: boolean | null = null;
  let paused: boolean | null = null;
  let destination: string | null = null;

  return {
    attach(newWorld) {
      world = newWorld;
      if (mode !== null) world.setMode(mode);
      if (dusk !== null) world.setDusk(dusk);
      if (sound !== null) world.setSound(sound);
      if (paused !== null) world.setPaused(paused);
      if (destination !== null) world.goTo(destination);
      destination = null;
    },
    setMode(newMode) {
      mode = newMode;
      if (mode === 'about') destination = null;
      world?.setMode(mode);
    },
    setPaused(on) {
      paused = on;
      world?.setPaused(on);
    },
    goTo(id) {
      if (world) world.goTo(id);
      else destination = id;
    },
    setDusk(on) {
      dusk = on;
      world?.setDusk(on);
    },
    setSound(on) {
      sound = on;
      world?.setSound(on);
    },
    leaveCard: () => world?.leaveCard(),
    throwSimit: () => world?.throwSimit(),
    horn: () => world?.horn(),
    dispose() {
      world?.dispose();
      world = null;
    },
  };
}
