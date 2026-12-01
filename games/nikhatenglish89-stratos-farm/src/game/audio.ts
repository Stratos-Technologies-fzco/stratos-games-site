import Phaser from 'phaser';
import type { Manifest } from './assets';
import { useFarm } from '../state/store';
import { Prefs, savePrefs } from './prefs';
import { musicFor } from './mood';

// Sound is on by default but stays silent until the player's first tap (browsers need one), and then fades in softly (site rule:
// soothing, never auto-loud). A clear sound button on the farm lets the player mute any time, and the choice is remembered.

const MUSIC_VOLUME = 0.28;
const FADE_IN_MS = 2500, FADE_OUT_MS = 700;

let scene: Phaser.Scene | null = null;
let loadedAll = false;
let loading = false;
let track: Phaser.Sound.BaseSound | null = null;
let trackKey = '';
let wantTrack = 'music_title';

export function initAudio(s: Phaser.Scene) {
  scene = s;
  // nothing is downloaded or played before the first tap
  const first = () => {
    window.removeEventListener('pointerdown', first, true); window.removeEventListener('keydown', first, true);
    const p = useFarm.getState().prefs;
    if (p.music || p.sfx) ensureLoaded(() => syncMusic());
  };
  window.addEventListener('pointerdown', first, true);
  window.addEventListener('keydown', first, true);
  useFarm.subscribe(() => refreshMusic());                       // the market panel opens, the player goes home...
  window.setInterval(() => refreshMusic(), 60_000);              // ...and the evening comes
}

/** Fetch the audio files once, the first time sound is wanted. */
function ensureLoaded(done: () => void) {
  if (!scene) return;
  if (loadedAll) { done(); return; }
  const m = scene.cache.json.get('manifest') as Manifest | undefined;
  if (!m || loading) return;
  loading = true;
  for (const a of [...m.audio.music, ...m.audio.sfx]) if (!scene.cache.audio.exists(a.key)) scene.load.audio(a.key, a.urls);
  scene.load.once('complete', () => { loadedAll = true; loading = false; done(); });
  scene.load.start();
}

function choose(next: Prefs, then?: () => void) {
  useFarm.getState().setPrefs(next);
  savePrefs(next);
  if (next.music || next.sfx) ensureLoaded(() => { syncMusic(); then?.(); });
  else syncMusic();
}

/** One of the sound switches (music or effects) in Settings or on the home screen. */
export function setPref(kind: keyof Prefs, on: boolean) {
  choose({ ...useFarm.getState().prefs, [kind]: on, soundSet: true }, () => { if (kind === 'sfx' && on) playSfx('ui_click'); });
}

/** The sound button on the farm: everything on, or everything off. */
export function setAllSound(on: boolean) {
  choose({ ...useFarm.getState().prefs, music: on, sfx: on, soundSet: true }, () => { if (on) playSfx('ui_click'); });
}

export function refreshMusic() {
  const st = useFarm.getState();
  setMusicTrack(musicFor(st.screen, !!st.marketTab));
}

export function setMusicTrack(key: string) { if (key === wantTrack && (track || !loadedAll)) return; wantTrack = key; syncMusic(); }

/** For tests: the tune that is playing now, or '' when silent. */
export const currentTrack = () => (track ? trackKey : '');

function syncMusic() {
  if (!scene) return;
  const on = useFarm.getState().prefs.music && loadedAll;
  if (!on) { fadeOutAndStop(track); track = null; trackKey = ''; return; }
  if (track && trackKey === wantTrack) return;
  fadeOutAndStop(track);
  track = null; trackKey = '';
  if (!scene.cache.audio.exists(wantTrack)) return;
  const t = scene.sound.add(wantTrack, { loop: true, volume: 0 });
  track = t; trackKey = wantTrack;
  t.play();
  scene.tweens.add({ targets: t, volume: MUSIC_VOLUME, duration: FADE_IN_MS, ease: 'Sine.easeInOut' });   // a soft start
}

function fadeOutAndStop(t: Phaser.Sound.BaseSound | null) {
  if (!t || !scene) return;
  const done = () => { try { t.stop(); t.destroy(); } catch { /* already gone */ } };
  scene.tweens.killTweensOf(t);
  scene.tweens.add({ targets: t, volume: 0, duration: FADE_OUT_MS, onComplete: done });
  window.setTimeout(done, FADE_OUT_MS + 400);                    // if the game loop is slow, still stop it
}

export function playSfx(key: string) {
  try {
    if (!scene || !useFarm.getState().prefs.sfx || !loadedAll || !scene.cache.audio.exists(key)) return;
    scene.sound.play(key, { volume: 0.5 });
  } catch { /* sound must never break the game */ }
}
