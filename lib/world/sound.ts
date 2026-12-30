/** Bütün sesler tarayıcıda üretilir; ses dosyası yoktur. */
export function createSound() {
  let context: AudioContext | null = null;
  let seaVolume: GainNode | null = null;
  let seaOn = false;

  function open() {
    context ??= new AudioContext();
    void context.resume();
    return context;
  }

  function onVisibilityChange() {
    if (document.hidden) void context?.suspend();
    else void context?.resume();
  }
  document.addEventListener('visibilitychange', onVisibilityChange);

  /** Süzgeçten geçen gürültü, yavaşça açılıp kapanınca dalga gibi duyulur. */
  function startSea(audio: AudioContext) {
    const length = audio.sampleRate * 4;
    const buffer = audio.createBuffer(1, length, audio.sampleRate);
    const samples = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      samples[i] = last * 3.5 * Math.min(1, i / 4000, (length - i) / 4000);
    }
    const noise = new AudioBufferSourceNode(audio, { buffer, loop: true });
    const filter = new BiquadFilterNode(audio, { type: 'lowpass', frequency: 700 });
    const swell = new OscillatorNode(audio, { frequency: 0.14 });
    const swellDepth = new GainNode(audio, { gain: 320 });
    const volume = new GainNode(audio, { gain: 0 });
    swell.connect(swellDepth).connect(filter.frequency);
    noise.connect(filter).connect(volume).connect(audio.destination);
    noise.start();
    swell.start();
    return volume;
  }

  return {
    get isSeaOn() {
      return seaOn;
    },
    setSea(on: boolean) {
      if (on === seaOn) return;
      seaOn = on;
      const audio = open();
      seaVolume ??= startSea(audio);
      seaVolume.gain.setTargetAtTime(on ? 0.22 : 0, audio.currentTime, 0.4);
    },
    horn() {
      const audio = open();
      const now = audio.currentTime;
      const filter = new BiquadFilterNode(audio, { type: 'lowpass', frequency: 620 });
      const volume = new GainNode(audio, { gain: 0 });
      volume.gain.setValueAtTime(0, now);
      volume.gain.linearRampToValueAtTime(0.2, now + 0.12);
      volume.gain.setValueAtTime(0.2, now + 1.15);
      volume.gain.exponentialRampToValueAtTime(0.001, now + 1.9);
      filter.connect(volume).connect(audio.destination);
      for (const pitch of [98, 123.5, 147]) {
        const pipe = new OscillatorNode(audio, { type: 'sawtooth', frequency: pitch * 0.94 });
        pipe.frequency.setValueAtTime(pitch * 0.94, now);
        pipe.frequency.linearRampToValueAtTime(pitch, now + 0.18);
        pipe.connect(filter);
        pipe.start(now);
        pipe.stop(now + 2);
      }
    },
    /** Martı sesi; yalnızca deniz sesi açıkken duyulur. */
    chirp() {
      if (!seaOn || !context) return;
      for (const delay of [0, 0.16]) {
        const start = context.currentTime + delay;
        const voice = new OscillatorNode(context, { type: 'triangle' });
        const volume = new GainNode(context, { gain: 0 });
        voice.frequency.setValueAtTime(1500, start);
        voice.frequency.exponentialRampToValueAtTime(850, start + 0.14);
        volume.gain.setValueAtTime(0.05, start);
        volume.gain.exponentialRampToValueAtTime(0.001, start + 0.15);
        voice.connect(volume).connect(context.destination);
        voice.start(start);
        voice.stop(start + 0.16);
      }
    },
    dispose() {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      void context?.close();
      context = null;
    },
  };
}
