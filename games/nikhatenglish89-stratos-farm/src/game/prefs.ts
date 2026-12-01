// Player preferences kept on this device. Sound is ON by default (music starts softly after the first tap) until the player chooses otherwise.
const KEY = 'sf_prefs_v1';
export interface Prefs {
  music: boolean; sfx: boolean; lowFx: boolean;
  /** true once the player has chosen sound on or off themselves: only then is the saved choice kept; before that, sound is on */
  soundSet?: boolean;
}

export function loadPrefs(): Prefs {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (p && typeof p.music === 'boolean' && typeof p.sfx === 'boolean' && p.soundSet === true) return { music: p.music, sfx: p.sfx, lowFx: p.lowFx === true, soundSet: true };
    if (p && p.lowFx === true) return { music: true, sfx: true, lowFx: true };   // saved by the effects fallback, not a sound choice
  } catch { /* ignore */ }
  return { music: true, sfx: true, lowFx: false };
}

export function savePrefs(p: Prefs) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* ignore */ } }
