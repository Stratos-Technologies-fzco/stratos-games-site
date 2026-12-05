// Draws every tree, bush and rock on the island: instanced per 80 m area, with leaf, bark, frond and stone textures painted at start-up (no downloads).
import * as THREE from 'three';
import type { Placement } from '../core/world';
import { plantGeometry, VARIANTS, type PlantKind } from './treeGeo';
import { ROCK_VARIANTS, rockGeometry, type RockKind } from './rockGeo';
import { windUniforms } from './wind';

export const isPlant = (model: string): model is PlantKind => model in VARIANTS;
export const isRock = (model: string): model is RockKind => model in ROCK_VARIANTS;
/** Models that are drawn here instead of being loaded from files. */
export const isNatural = (model: string) => isPlant(model) || isRock(model);

/** Grain, speckles and fine cracks that tile in both directions; the rock's own colours come from its vertices. */
function stonePaint(): THREE.Texture {
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d')!; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  x.fillStyle = '#d6d3cd'; x.fillRect(0, 0, n, n);
  const wrap = (draw: (ox: number, oy: number) => void) => { for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) draw(ox, oy); };
  for (let i = 0; i < 70; i++) { const px = r() * n, py = r() * n, rad = 8 + r() * 30, v = r() < 0.5 ? '70,62,54' : '255,252,244'; wrap((ox, oy) => { const g = x.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, rad); g.addColorStop(0, `rgba(${v},.32)`); g.addColorStop(1, `rgba(${v},0)`); x.fillStyle = g; x.fillRect(px + ox - rad, py + oy - rad, rad * 2, rad * 2); }); }
  for (let i = 0; i < 2600; i++) { x.fillStyle = r() < 0.55 ? `rgba(55,48,42,${0.2 + r() * 0.5})` : `rgba(255,255,250,${0.2 + r() * 0.5})`; x.fillRect(r() * n, r() * n, 1 + r() * 2, 1 + r() * 2); }
  for (let i = 0; i < 16; i++) { const pts = [[r() * n, r() * n]]; for (let k = 0; k < 6; k++) { const [a, b] = pts[k]; pts.push([a + (r() - 0.35) * 22, b + (r() - 0.5) * 18]); } x.strokeStyle = 'rgba(48,40,34,.55)'; x.lineWidth = 0.8 + r(); wrap((ox, oy) => { x.beginPath(); pts.forEach(([a, b], k) => (k ? x.lineTo(a + ox, b + oy) : x.moveTo(a + ox, b + oy))); x.stroke(); }); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}

function paint(): THREE.Texture {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d')!; let s = 99; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const leaf = (px: number, py: number, len: number, wid: number, a: number, h: number, sat: number, l: number) => {
    x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = `hsl(${h} ${sat}% ${l}%)`; x.beginPath(); x.moveTo(-len / 2, 0); x.quadraticCurveTo(0, -wid, len / 2, 0); x.quadraticCurveTo(0, wid, -len / 2, 0); x.fill();
    x.strokeStyle = `hsl(${h} ${sat}% ${l + 14}%)`; x.lineWidth = 1.4; x.beginPath(); x.moveTo(-len / 2, 0); x.lineTo(len * 0.42, 0); x.stroke(); x.restore();
  };
  // leaf cluster: twigs and many small leaves inside a ragged circle (left half)
  x.strokeStyle = '#5a4630'; x.lineWidth = 4; for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; x.beginPath(); x.moveTo(256, 256); x.quadraticCurveTo(256 + Math.cos(a + 0.4) * 90, 256 + Math.sin(a + 0.4) * 90, 256 + Math.cos(a) * 190, 256 + Math.sin(a) * 190); x.stroke(); }
  for (let i = 0; i < 300; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 218; leaf(256 + Math.cos(a) * d, 256 + Math.sin(a) * d, 50 + r() * 26, 17 + r() * 9, a + (r() - 0.5) * 1.8, 88 + r() * 32, 44 + r() * 20, 24 + (i / 300) * 22 + r() * 8); }
  // bark: vertical furrows and a few knots (third quarter)
  x.fillStyle = '#6e5038'; x.fillRect(512, 0, 256, 512);
  for (let i = 0; i < 520; i++) { const px = 512 + r() * 250, py = r() * 512; x.fillStyle = r() < 0.5 ? `rgba(38,24,14,${0.25 + r() * 0.45})` : `rgba(178,148,112,${0.15 + r() * 0.35})`; x.fillRect(px, py, 2 + r() * 5, 18 + r() * 60); }
  for (let py = 0; py < 512; py += 46) { x.fillStyle = 'rgba(40,26,16,.35)'; x.fillRect(512, py + r() * 8, 256, 4); }
  // palm frond: a midrib with long thin leaflets, tip at the top of the image (last quarter)
  const mid = 896; for (let i = 0; i < 40; i++) { const k = i / 40, py = 505 - k * 480, span = 124 * (0.4 + Math.sin(Math.PI * Math.min(0.96, k * 0.85 + 0.08)) * 0.6); for (const sd of [-1, 1]) { const a = Math.atan2(-34, sd * span); leaf(mid + sd * span * 0.48, py - 17, Math.hypot(span, 34) + 6, 9 + r() * 3, a, 82 + r() * 26, 48 + r() * 18, 28 + r() * 16); } }
  x.strokeStyle = '#8a8a3a'; x.lineWidth = 8; x.beginPath(); x.moveTo(mid, 512); x.lineTo(mid, 16); x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function material(): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ map: paint(), vertexColors: true, alphaTest: 0.42, side: THREE.DoubleSide });
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = windUniforms.uTime; shader.uniforms.uWind = windUniforms.uWind;
    shader.vertexShader = 'attribute float sway; uniform float uTime; uniform float uWind;\n' + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec2 at = instanceMatrix[3].xz;
      #else
        vec2 at = vec2(0.0);
      #endif
      float ph = uTime * 1.7 + at.x * 0.09 + at.y * 0.07;
      float gust = 0.65 + 0.35 * sin(uTime * 0.35 + at.x * 0.02 + at.y * 0.015);
      float flutter = sin(uTime * 5.3 + position.x * 3.1 + position.z * 2.7) * 0.025;
      transformed.x += ((sin(ph) + 0.35 * sin(ph * 2.3 + 1.3)) * 0.16 * gust + flutter) * sway * uWind;
      transformed.z += (cos(ph * 0.9 + 0.7) * 0.11 * gust + flutter) * sway * uWind;`);
    // the crown normals are made for shading from outside: do not flip them on the back of a leaf card
    shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n#ifdef DOUBLE_SIDED\n normal *= faceDirection;\n#endif');
    // sunlight coming through the leaves keeps the shaded side from turning black
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * 0.14;');
  };
  m.customProgramCacheKey = () => 'leaf-wind';
  return m;
}

interface Area { center: THREE.Vector3; meshes: { mesh: THREE.InstancedMesh; full: THREE.BufferGeometry; light: THREE.BufferGeometry }[] }
export interface Trees { group: THREE.Group; update(cam: THREE.Vector3, far: number, low: boolean): void; setShadows(on: boolean): void }

const CHUNK = 80, NEAR = 85;

let foliage: THREE.Material;

export function buildTrees(list: Placement[]): Trees {
  const group = new THREE.Group(); group.name = 'trees'; const mat = (foliage = material()), stone = new THREE.MeshLambertMaterial({ map: stonePaint(), vertexColors: true }); const geos = new Map<string, THREE.BufferGeometry>();
  const geo = (k: PlantKind | RockKind, v: number, light: boolean) => { const key = `${k}${v}${light}`; let g = geos.get(key); if (!g) geos.set(key, g = isRock(k) ? rockGeometry(k, v, light) : plantGeometry(k, v, light)); return g; };
  const hash = (p: Placement, k: number) => (Math.abs(Math.sin(p.x * 12.9898 + p.z * 78.233) * 43758.5453) * k) % 1;
  const cells = new Map<string, Map<string, Placement[]>>();
  for (const p of list) { if (!isNatural(p.model)) continue; const c = `${Math.floor(p.x / CHUNK)},${Math.floor(p.z / CHUNK)}`, k = `${p.model}:${Math.floor(hash(p, 3) * (isRock(p.model) ? ROCK_VARIANTS[p.model] : VARIANTS[p.model as PlantKind]))}`; const m = cells.get(c) ?? cells.set(c, new Map()).get(c)!; (m.get(k) ?? m.set(k, []).get(k)!).push(p); }
  const areas: Area[] = []; const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), s = new THREE.Vector3(), at = new THREE.Vector3(), col = new THREE.Color();
  for (const [c, kinds] of cells) {
    const [cx, cz] = c.split(',').map(Number); const area: Area = { center: new THREE.Vector3((cx + 0.5) * CHUNK, 0, (cz + 0.5) * CHUNK), meshes: [] };
    for (const [key, ps] of kinds) {
      const [kind, v] = key.split(':') as [PlantKind | RockKind, string]; const rock = isRock(kind); const full = geo(kind, +v, false), light = geo(kind, +v, true); const mesh = new THREE.InstancedMesh(light, rock ? stone : mat, ps.length);
      // rocks keep their true size, because players and bullets collide with it
      ps.forEach((p, i) => { const sc = rock ? 1 : 0.88 + hash(p, 1) * 0.34; q.setFromAxisAngle(up, p.yaw); m.compose(at.set(p.x, p.y, p.z), q, s.set(sc, rock ? sc : sc * (0.92 + hash(p, 7) * 0.22), sc)); mesh.setMatrixAt(i, m); const f = 0.86 + hash(p, 13) * 0.24; mesh.setColorAt(i, col.setRGB(f * (rock ? 1 : 0.94 + hash(p, 17) * 0.14), f, f * (rock ? 0.98 : 0.94))); });
      mesh.computeBoundingSphere(); mesh.matrixAutoUpdate = false; group.add(mesh); area.meshes.push({ mesh, full, light });
    }
    areas.push(area);
  }
  return {
    group,
    update(cam, far, low) {
      for (const a of areas) { const d = Math.hypot(a.center.x - cam.x, a.center.z - cam.z), seen = d < far + 60, near = !low && d < NEAR && cam.y < 90; for (const t of a.meshes) { t.mesh.visible = seen; const g = near ? t.full : t.light; if (t.mesh.geometry !== g) t.mesh.geometry = g; } }
    },
    setShadows(on) { for (const a of areas) for (const t of a.meshes) { t.mesh.castShadow = on; t.mesh.receiveShadow = on && t.mesh.material !== foliage; } },
  };
}
