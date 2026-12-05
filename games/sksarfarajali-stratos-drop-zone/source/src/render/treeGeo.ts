// Natural-looking trees, built in code: a tapered, bent trunk with limbs and a crown made of many small leaf-cluster cards, and palms with
// drooping fronds. One texture holds the leaf cluster, the bark and the frond. Each kind has a full and a light version for far away.
import * as THREE from 'three';

export type PlantKind = 'broadleaf_tree' | 'palm_tree' | 'bush';
export const VARIANTS: Record<PlantKind, number> = { broadleaf_tree: 3, palm_tree: 2, bush: 2 };
/** Texture regions as [u0, u1]. */
export const UV = { leaf: [0.004, 0.496], bark: [0.504, 0.746], frond: [0.754, 0.996] } as const;

const rng = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

class Builder {
  pos: number[] = []; nrm: number[] = []; uv: number[] = []; col: number[] = []; sway: number[] = []; idx: number[] = [];
  vert(p: THREE.Vector3, n: THREE.Vector3, u: number, v: number, c: THREE.Color, sway: number) { this.pos.push(p.x, p.y, p.z); this.nrm.push(n.x, n.y, n.z); this.uv.push(u, v); this.col.push(c.r, c.g, c.b); this.sway.push(sway); return this.pos.length / 3 - 1; }
  /** A tapered limb along a list of points, wrapped in bark. */
  limb(path: THREE.Vector3[], r0: number, r1: number, sides: number, color: THREE.Color, height: number) {
    const rows: number[][] = []; const t = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3(), p = new THREE.Vector3(); let len = 0;
    path.forEach((pt, i) => {
      t.copy(path[Math.min(path.length - 1, i + 1)]).sub(path[Math.max(0, i - 1)]).normalize(); a.set(1, 0, 0); if (Math.abs(t.x) > 0.9) a.set(0, 0, 1); a.cross(t).normalize(); b.copy(t).cross(a);
      if (i) len += pt.distanceTo(path[i - 1]); const k = i / (path.length - 1), r = r0 + (r1 - r0) * k + (i === 0 ? r0 * 0.45 : 0), row: number[] = [];
      for (let s = 0; s <= sides; s++) { const g = (s / sides) * Math.PI * 2; n.copy(a).multiplyScalar(Math.cos(g)).addScaledVector(b, Math.sin(g)); p.copy(pt).addScaledVector(n, r); row.push(this.vert(p, n, UV.bark[0] + (s / sides) * (UV.bark[1] - UV.bark[0]), (len * 0.45) % 1, color, Math.pow(Math.max(0, pt.y / height), 2))); }
      rows.push(row);
    });
    for (let i = 0; i + 1 < rows.length; i++) for (let s = 0; s < sides; s++) this.idx.push(rows[i][s], rows[i][s + 1], rows[i + 1][s], rows[i][s + 1], rows[i + 1][s + 1], rows[i + 1][s]);
  }
  /** One flat card of leaves. Its normals point away from the middle of the crown, so the whole crown shades like one soft round mass. */
  card(c: THREE.Vector3, size: number, q: THREE.Quaternion, crown: THREE.Vector3, color: THREE.Color, sway: number) {
    const ids: number[] = [], p = new THREE.Vector3(), n = new THREE.Vector3();
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.set(x * size * 0.5, y * size * 0.5, 0).applyQuaternion(q).add(c); n.copy(p).sub(crown).normalize(); n.y += 0.45; n.normalize(); ids.push(this.vert(p, n, x < 0 ? UV.leaf[0] : UV.leaf[1], y < 0 ? 0 : 1, color, sway)); }
    this.idx.push(ids[0], ids[1], ids[2], ids[0], ids[2], ids[3]);
  }
  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry(); const f = (a: number[], n: number) => new THREE.Float32BufferAttribute(a, n);
    g.setAttribute('position', f(this.pos, 3)); g.setAttribute('normal', f(this.nrm, 3)); g.setAttribute('uv', f(this.uv, 2)); g.setAttribute('color', f(this.col, 3)); g.setAttribute('sway', f(this.sway, 1)); g.setIndex(this.idx); g.computeBoundingSphere(); return g;
  }
}

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

/** A cloud of leaf cards filling an ellipsoid. */
function clump(b: Builder, r: () => number, at: THREE.Vector3, rx: number, ry: number, count: number, size: number, crown: THREE.Vector3, bottom: number, top: number, height: number) {
  const c = new THREE.Color(), e = new THREE.Euler(), q = new THREE.Quaternion();
  for (let i = 0; i < count; i++) {
    const u = r() * 2 - 1, g = r() * Math.PI * 2, s = Math.sqrt(1 - u * u), d = 0.45 + 0.55 * Math.sqrt(r());
    const p = V(at.x + Math.cos(g) * s * rx * d, at.y + u * ry * d, at.z + Math.sin(g) * s * rx * d);
    const k = Math.min(1, Math.max(0, (p.y - bottom) / (top - bottom))), l = 0.55 + k * 0.45 + (r() - 0.5) * 0.16;
    c.setRGB(l * (0.92 + r() * 0.16), l, l * (0.82 + r() * 0.14));
    q.setFromEuler(e.set((r() - 0.5) * 2.2, r() * Math.PI * 2, (r() - 0.5) * 1.4));
    b.card(p, size * (0.8 + r() * 0.45), q, crown, c, Math.pow(Math.max(0, p.y / height), 2) * (0.85 + r() * 0.3));
  }
}

function broadleaf(seed: number, light: boolean): THREE.BufferGeometry {
  const r = rng(seed), b = new Builder(), H = 6, bark = new THREE.Color(0.9, 0.82, 0.74);
  const lean = V((r() - 0.5) * 0.35, 0, (r() - 0.5) * 0.35), fork = V(lean.x, 2.35 + r() * 0.35, lean.z);
  b.limb([V(0, -0.15, 0), V(lean.x * 0.25, 0.8, lean.z * 0.25), V(lean.x * 0.7, 1.6, lean.z * 0.7), fork], 0.25, 0.17, light ? 5 : 8, bark, H);
  const crown = V(lean.x, 4.15, lean.z), tips: THREE.Vector3[] = [V(lean.x + (r() - 0.5) * 0.4, 5.05, lean.z + (r() - 0.5) * 0.4)];
  const n = 5; for (let i = 0; i < n; i++) { const g = (i / n) * Math.PI * 2 + r(), d = 1.15 + r() * 0.45; tips.push(V(lean.x + Math.cos(g) * d * 1.15, 3.45 + r() * 1.05, lean.z + Math.sin(g) * d * 0.9)); }
  tips.forEach((t) => { const mid = fork.clone().lerp(t, 0.5); mid.y += 0.22; mid.x += (r() - 0.5) * 0.25; b.limb([fork.clone().setY(fork.y - 0.15), mid, t], 0.12, 0.035, light ? 3 : 5, bark, H); });
  tips.forEach((t) => clump(b, r, t, 1.05, 0.8, light ? 7 : 20, light ? 1.45 : 0.92, crown, 2.8, 5.9, H));
  clump(b, r, crown, 1.7, 1.15, light ? 12 : 34, light ? 1.55 : 1, crown, 2.8, 5.9, H);
  return b.build();
}

function bush(seed: number, light: boolean): THREE.BufferGeometry {
  const r = rng(seed), b = new Builder(), crown = V(0, 0.35, 0);
  clump(b, r, V(0, 0.62, 0), 0.8, 0.5, light ? 10 : 24, light ? 0.95 : 0.7, crown, 0, 1.15, 5);
  for (let i = 0; i < 3; i++) { const g = (i / 3) * Math.PI * 2 + r(); clump(b, r, V(Math.cos(g) * 0.55, 0.38, Math.sin(g) * 0.4), 0.45, 0.35, light ? 3 : 9, light ? 0.8 : 0.55, crown, 0, 1.15, 5); }
  return b.build();
}

function palm(seed: number, light: boolean): THREE.BufferGeometry {
  const r = rng(seed), b = new Builder(), H = 7.4, bark = new THREE.Color(0.95, 0.8, 0.62);
  const g0 = r() * Math.PI * 2, bend = 0.55 + r() * 0.65, path: THREE.Vector3[] = []; const segs = light ? 5 : 11;
  for (let i = 0; i <= segs; i++) { const k = i / segs; path.push(V(Math.cos(g0) * bend * k * k, -0.15 + k * 6.35, Math.sin(g0) * bend * k * k)); }
  b.limb(path, 0.22, 0.13, light ? 5 : 8, bark, H);
  const head = path[segs].clone(); const fronds = light ? 8 : 13, steps = light ? 4 : 8, c = new THREE.Color();
  for (let f = 0; f < fronds; f++) {
    const g = (f / fronds) * Math.PI * 2 + r() * 0.35, up = 0.2 + (f % 3) * 0.42 + r() * 0.2, len = 3 + r() * 0.7, dir = V(Math.cos(g), 0, Math.sin(g)), side = V(-dir.z, 0, dir.x);
    const l = 0.72 + (f % 3) * 0.13 + r() * 0.08; c.setRGB(l, Math.min(1, l * 1.04), l * 0.8); const rows: number[][] = []; const p = head.clone();
    for (let i = 0; i <= steps; i++) {
      const k = i / steps, pitch = up - k * k * 2.15; if (i) p.addScaledVector(dir, Math.cos(pitch) * (len / steps)).y += Math.sin(pitch) * (len / steps);
      const w = 0.62 * (0.35 + Math.sin(Math.PI * Math.min(0.95, k * 0.85 + 0.08)) * 0.65), n = V(-dir.x * Math.sin(pitch), Math.cos(pitch), -dir.z * Math.sin(pitch)).normalize(), sw = 0.9 + k * 0.5;
      const v = (q: THREE.Vector3, u: number) => b.vert(q, n, u, k, c, sw);
      rows.push([v(p.clone().addScaledVector(side, -w).setY(p.y - w * 0.3), UV.frond[0]), v(p, (UV.frond[0] + UV.frond[1]) / 2), v(p.clone().addScaledVector(side, w).setY(p.y - w * 0.3), UV.frond[1])]);
    }
    for (let i = 0; i < steps; i++) for (let s = 0; s < 2; s++) b.idx.push(rows[i][s], rows[i][s + 1], rows[i + 1][s], rows[i][s + 1], rows[i + 1][s + 1], rows[i + 1][s]);
  }
  const nut = new THREE.Color(0.62, 0.45, 0.28); for (let i = 0; i < 4; i++) { const g = (i / 4) * Math.PI * 2, at = V(head.x + Math.cos(g) * 0.2, head.y - 0.22, head.z + Math.sin(g) * 0.2); b.limb([at.clone().setY(at.y - 0.16), at.clone().setY(at.y - 0.08), at.clone().setY(at.y + 0.1)], 0.07, 0.04, 6, nut, H); }
  return b.build();
}

export function plantGeometry(kind: PlantKind, variant: number, light: boolean): THREE.BufferGeometry {
  const seed = 1234 + variant * 977 + (kind === 'palm_tree' ? 31 : kind === 'bush' ? 67 : 0);
  return kind === 'palm_tree' ? palm(seed, light) : kind === 'bush' ? bush(seed, light) : broadleaf(seed, light);
}
