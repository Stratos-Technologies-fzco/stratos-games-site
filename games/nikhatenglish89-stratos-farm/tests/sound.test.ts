import { describe, it, expect, beforeEach } from 'vitest';
import { loadPrefs, savePrefs } from '../src/game/prefs';
import { isEvening, musicFor } from '../src/game/mood';

// a tiny stand-in for the browser's storage
const store = new Map<string, string>();
(globalThis as any).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); }, removeItem: (k: string) => { store.delete(k); } };

describe('sound is on until the player chooses', () => {
  beforeEach(() => store.clear());

  it('a new player gets music and sounds on', () => {
    expect(loadPrefs()).toEqual({ music: true, sfx: true, lowFx: false });
  });

  it('a player who muted keeps it muted next time', () => {
    savePrefs({ music: false, sfx: false, lowFx: false, soundSet: true });
    expect(loadPrefs()).toMatchObject({ music: false, sfx: false });
    savePrefs({ music: true, sfx: false, lowFx: false, soundSet: true });    // music only
    expect(loadPrefs()).toMatchObject({ music: true, sfx: false });
  });

  it('an old saved "off" that the player never chose does not keep the farm silent', () => {
    store.set('sf_prefs_v1', JSON.stringify({ music: false, sfx: false, lowFx: false }));
    expect(loadPrefs()).toMatchObject({ music: true, sfx: true });
  });

  it('the effects fallback does not turn sound off or on', () => {
    store.set('sf_prefs_v1', JSON.stringify({ music: false, sfx: false, lowFx: true }));
    expect(loadPrefs()).toEqual({ music: true, sfx: true, lowFx: true });
  });

  it('survives broken storage', () => {
    store.set('sf_prefs_v1', '{not json');
    expect(loadPrefs()).toMatchObject({ music: true, sfx: true });
  });
});

describe('the music follows the mood', () => {
  it('title music on the home screen', () => { expect(musicFor('home', false, 12)).toBe('music_title'); expect(musicFor('home', true, 22)).toBe('music_title'); });
  it('the farm tune by day, the evening tune at night', () => {
    for (const h of [6, 9, 12, 17]) expect(musicFor('game', false, h), `${h}:00`).toBe('music_farm_day');
    for (const h of [18, 21, 0, 3, 5]) expect(musicFor('game', false, h), `${h}:00`).toBe('music_evening');
    expect(isEvening(17)).toBe(false); expect(isEvening(18)).toBe(true); expect(isEvening(5)).toBe(true); expect(isEvening(6)).toBe(false);
  });
  it('the market tune in the market, day or night', () => {
    expect(musicFor('game', true, 12)).toBe('music_market');
    expect(musicFor('game', true, 23)).toBe('music_market');
  });
});
