// How each gun feels. All numbers live in balance.json (weapons.<id>.feel and aim); this file only reads them.
import B from '../balance.json';

export interface Feel { flash: number; shake: number; rise: number; tracer: number; tracers: number; shell: boolean }
const NONE: Feel = { flash: 0, shake: 0.1, rise: 0.04, tracer: 0.07, tracers: 1, shell: false };
export const AIM = B.aim;
export const feelOf = (id: string): Feel => (B.weapons as unknown as Record<string, { feel?: Feel }>)[id]?.feel ?? NONE;

export interface Stance { moving: boolean; aiming: boolean; crouch: boolean; air: boolean; scoped: boolean; shots: number }
/** Cone of fire for a shot, and the gap of the crosshair: wider when moving, jumping or firing long bursts, tighter when aiming or crouching. */
export function spreadFor(base: number, s: Stance): number {
  const v = base * (s.moving ? AIM.moveSpread : 1) * (s.aiming ? AIM.aimSpread : 1) * (s.crouch ? AIM.crouchSpread : 1) * (s.air ? AIM.airSpread : 1) + Math.min(s.shots, 10) * AIM.bloom * (s.aiming ? AIM.aimSpread : 1);
  return s.scoped ? v * AIM.scopeSpread : v;
}
