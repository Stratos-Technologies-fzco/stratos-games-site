import { describe, expect, it } from 'vitest';
import { plantGeometry, VARIANTS, type PlantKind } from './treeGeo';

const size = (k: PlantKind, v: number, light: boolean) => { const g = plantGeometry(k, v, light); g.computeBoundingBox(); const b = g.boundingBox!; return { w: Math.max(b.max.x - b.min.x, b.max.z - b.min.z), h: b.max.y, tris: g.index!.count / 3, g }; };
describe('natural trees', () => {
  it('keep roughly the size of the models they replace, so hiding and bullet blocking still match', () => {
    for (let v = 0; v < VARIANTS.broadleaf_tree; v++) { const s = size('broadleaf_tree', v, false); expect(s.h).toBeGreaterThan(5); expect(s.h).toBeLessThan(7.2); expect(s.w).toBeGreaterThan(3.6); expect(s.w).toBeLessThan(7); }
    for (let v = 0; v < VARIANTS.palm_tree; v++) { const s = size('palm_tree', v, false); expect(s.h).toBeGreaterThan(6); expect(s.h).toBeLessThan(8.8); expect(s.w).toBeLessThan(8); }
    expect(size('bush', 0, false).h).toBeLessThan(1.6);
  });
  it('have a much lighter version for far away', () => {
    for (const k of Object.keys(VARIANTS) as PlantKind[]) { const full = size(k, 0, false).tris, light = size(k, 0, true).tris; expect(light).toBeLessThan(full * 0.6); expect(full).toBeLessThan(1600); }
  });
  it('sway at the top and not at the foot of the trunk, with valid numbers everywhere', () => {
    const g = size('broadleaf_tree', 1, false).g, p = g.getAttribute('position'), s = g.getAttribute('sway');
    for (let i = 0; i < p.count; i++) { expect(Number.isFinite(p.getX(i) + p.getY(i) + p.getZ(i) + s.getX(i))).toBe(true); if (p.getY(i) < 0.1) expect(s.getX(i)).toBeLessThan(0.01); }
  });
});
