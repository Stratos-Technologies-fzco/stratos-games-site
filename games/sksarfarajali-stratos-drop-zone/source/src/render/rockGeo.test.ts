import { describe, expect, it } from 'vitest';
import { ROCK_SIZE, ROCK_VARIANTS, rockGeometry, type RockKind } from './rockGeo';

describe('natural rocks', () => {
  const kinds = Object.keys(ROCK_SIZE) as RockKind[];
  it('keep the size of the models they replace, so cover is unchanged', () => {
    for (const k of kinds) for (let v = 0; v < ROCK_VARIANTS[k]; v++) {
      const b = rockGeometry(k, v, false).boundingBox!, [w, h, d] = ROCK_SIZE[k];
      expect(b.max.x - b.min.x).toBeCloseTo(w, 3); expect(b.max.z - b.min.z).toBeCloseTo(d, 3); expect(b.max.y).toBeCloseTo(h, 3); expect(b.min.y).toBeLessThan(0);
    }
  });
  it('have a much cheaper version for far away, with finite data', () => {
    for (const k of kinds) {
      const full = rockGeometry(k, 0, false), light = rockGeometry(k, 0, true), n = full.getAttribute('position').count / 3;
      expect(n).toBeLessThanOrEqual(1300); expect(light.getAttribute('position').count / 3).toBeLessThan(n * 0.4);
      for (const name of ['position', 'normal', 'uv', 'color']) expect((full.getAttribute(name).array as Float32Array).every(Number.isFinite)).toBe(true);
    }
  });
});
