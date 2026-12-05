// Natural-looking boulders, built in code: a finely divided ball pushed in and out by layered noise, with flat broken faces, rock strata,
// weathered colour and moss on the tops. Sizes match the old models, so cover and bullet blocking stay as they were.
import * as THREE from 'three';

export type RockKind = 'rock_small' | 'rock_medium' | 'rock_large';
export const ROCK_SIZE: Record<RockKind, [number, number, number]> = { rock_small: [1.14, 0.73, 1.04], rock_medium: [2.64, 1.72, 2.39], rock_large: [6.12, 4.18, 5.82] };
export const ROCK_VARIANTS: Record<RockKind, number> = { rock_small: 3, rock_medium: 3, rock_large: 3 };

const lattice = (x: number, y: number, z: number, s: number) => { const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + s * 19.19) * 43758.5453; return n - Math.floor(n); };
/** Smooth value noise in -1..1. */
function noise(x: number, y: number, z: number, s: number): number {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), f = (t: number) => t * t * (3 - 2 * t), fx = f(x - ix), fy = f(y - iy), fz = f(z - iz), l = (a: number, b: number, t: number) => a + (b - a) * t;
  const at = (dx: number, dy: number, dz: number) => lattice(ix + dx, iy + dy, iz + dz, s);
  return l(l(l(at(0, 0, 0), at(1, 0, 0), fx), l(at(0, 1, 0), at(1, 1, 0), fx), fy), l(l(at(0, 0, 1), at(1, 0, 1), fx), l(at(0, 1, 1), at(1, 1, 1), fx), fy), fz) * 2 - 1;
}

export function rockGeometry(kind: RockKind, variant: number, light: boolean): THREE.BufferGeometry {
  const [w, h, d] = ROCK_SIZE[kind], seed = variant * 7 + (kind === 'rock_small' ? 1 : kind === 'rock_medium' ? 2 : 3);
  const base = new THREE.IcosahedronGeometry(1, light ? 2 : kind === 'rock_small' ? 4 : 7), src = base.getAttribute('position');
  // share corners between triangles, so the surface can be shaded smoothly
  const ids = new Map<string, number>(), pts: THREE.Vector3[] = [], tri: number[] = [];
  for (let i = 0; i < src.count; i++) { const k = `${src.getX(i).toFixed(4)},${src.getY(i).toFixed(4)},${src.getZ(i).toFixed(4)}`; let id = ids.get(k); if (id === undefined) { id = pts.length; ids.set(k, id); pts.push(new THREE.Vector3().fromBufferAttribute(src, i)); } tri.push(id); }
  base.dispose();
  // a few random planes shear off the ball, giving the broad broken faces real boulders have
  const cuts = Array.from({ length: 7 }, (_, i) => ({ n: new THREE.Vector3(lattice(i, 1, 0, seed) - 0.5, lattice(i, 2, 0, seed) * 0.9 - 0.3, lattice(i, 3, 0, seed) - 0.5).normalize(), at: 0.7 + lattice(i, 4, 0, seed) * 0.22 }));
  for (const p of pts) {
    const { x, y, z } = p;
    let r = 1 + noise(x * 1.3, y * 1.3, z * 1.3, seed) * 0.28 + noise(x * 2.9, y * 2.9, z * 2.9, seed + 1) * 0.13 + noise(x * 6.5, y * 6.5, z * 6.5, seed + 2) * 0.05;
    r += (1 - Math.abs(noise(x * 2.2, y * 4.5, z * 2.2, seed + 3))) ** 3 * 0.06 - 0.03; // ledges
    p.multiplyScalar(r);
    for (const c of cuts) { const over = p.dot(c.n) - c.at; if (over > 0) p.addScaledVector(c.n, -over * 0.88); }
    if (p.y < -0.22) p.y = -0.22 + (p.y + 0.22) * 0.12; // cut near the widest part, so it sits heavily on the ground
  }
  // fit the old model's size, with the base just under the ground
  const box = new THREE.Box3().setFromPoints(pts), size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3()), sink = h * 0.1;
  for (const p of pts) p.set(((p.x - mid.x) / size.x) * w, ((p.y - box.min.y) / size.y) * (h + sink) - sink, ((p.z - mid.z) / size.z) * d);
  const smooth = pts.map(() => new THREE.Vector3()), face: THREE.Vector3[] = [], a = new THREE.Vector3(), b = new THREE.Vector3();
  for (let i = 0; i < tri.length; i += 3) { const p0 = pts[tri[i]], n = a.copy(pts[tri[i + 1]]).sub(p0).cross(b.copy(pts[tri[i + 2]]).sub(p0)).clone(); for (let j = 0; j < 3; j++) smooth[tri[i + j]].add(n); face.push(n.normalize()); }
  for (const n of smooth) n.normalize();
  const pos: number[] = [], nrm: number[] = [], uv: number[] = [], col: number[] = [];
  const stone = new THREE.Color().setHSL(0.075 + (variant % 3) * 0.018, 0.1, 0.55), dark = new THREE.Color().setHSL(0.07, 0.16, 0.2), pale = new THREE.Color().setHSL(0.1, 0.12, 0.72), moss = new THREE.Color().setHSL(0.23, 0.42, 0.27), c = new THREE.Color();
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  for (let i = 0; i < tri.length; i += 3) {
    const f = face[i / 3], ax = Math.abs(f.x), ay = Math.abs(f.y), az = Math.abs(f.z);
    for (let j = 0; j < 3; j++) {
      const id = tri[i + j], p = pts[id], n = a.copy(smooth[id]).lerp(f, 0.3).normalize();
      pos.push(p.x, p.y, p.z); nrm.push(n.x, n.y, n.z);
      // stone texture laid on from the side each triangle faces
      if (ay >= ax && ay >= az) uv.push(p.x / 2.2, p.z / 2.2); else if (ax >= az) uv.push(p.z / 2.2, p.y / 2.2); else uv.push(p.x / 2.2, p.y / 2.2);
      const k = p.y / h, patch = noise((p.x / w) * 5, (p.y / h) * 5, (p.z / d) * 5, seed + 4), band = noise(0.3, (p.y / h) * 9 + patch, 0.7, seed + 5);
      c.copy(stone).lerp(pale, clamp(patch * 0.9 + band * 0.5)).lerp(dark, clamp(-band * 0.8 - patch * 0.2));
      c.lerp(dark, clamp((0.22 - k) * 2)); // damp and dirty near the ground
      c.lerp(moss, clamp((smooth[id].y - 0.62) * 3) * clamp(noise((p.x / w) * 3.5, 0.5, (p.z / d) * 3.5, seed + 6) * 2.4 + 0.35));
      col.push(c.r, c.g, c.b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeBoundingBox(); g.computeBoundingSphere(); return g;
}
