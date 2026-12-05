import { describe, expect, it } from 'vitest';
import B from '../balance.json';
import { feelOf, spreadFor, type Stance } from './feel';

const still: Stance = { moving: false, aiming: false, crouch: false, air: false, scoped: false, shots: 0 };
describe('weapon feel', () => {
  it('every weapon has its own feel numbers in balance.json', () => { for (const id of Object.keys(B.weapons)) expect((B.weapons as unknown as Record<string, { feel?: unknown }>)[id].feel).toBeDefined(); });
  it('the crosshair and shots widen when moving, jumping or firing long bursts', () => {
    const base = spreadFor(0.014, still); expect(spreadFor(0.014, { ...still, moving: true })).toBeGreaterThan(base); expect(spreadFor(0.014, { ...still, air: true })).toBeGreaterThan(base); expect(spreadFor(0.014, { ...still, shots: 8 })).toBeGreaterThan(base);
  });
  it('they tighten when aiming, crouching or scoped', () => {
    const base = spreadFor(0.014, still); expect(spreadFor(0.014, { ...still, aiming: true })).toBeLessThan(base); expect(spreadFor(0.014, { ...still, crouch: true })).toBeLessThan(base); expect(spreadFor(0.014, { ...still, scoped: true })).toBeLessThan(base);
  });
  it('weapon classes feel different: the sniper kicks hardest with the longest tracer, the shotgun shakes more than the pistol, the AR climbs most in a burst', () => {
    expect(feelOf('longwatch').shake).toBeGreaterThan(feelOf('scatter12').shake); expect(feelOf('scatter12').shake).toBeGreaterThan(feelOf('kestrel_p9').shake);
    expect(feelOf('longwatch').tracer).toBeGreaterThan(feelOf('monsoon_ar').tracer); expect(feelOf('monsoon_ar').rise).toBeGreaterThan(feelOf('kestrel_p9').rise); expect(feelOf('scatter12').tracers).toBeGreaterThan(1);
  });
});
