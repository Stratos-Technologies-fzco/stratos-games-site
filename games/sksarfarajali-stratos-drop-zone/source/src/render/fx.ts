// Pooled shooting effects: muzzle flashes, tracers, ejected shells and impact particles. Everything is created once; firing only moves things around.
import * as THREE from 'three';

const TRACERS = 40, FLASHES = 14, SHELLS = 32, BITS = 160;

function starTexture(): THREE.Texture {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d')!;
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,214,110,.9)'); g.addColorStop(1, 'rgba(255,150,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  x.fillStyle = 'rgba(255,240,200,.9)'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, r = i % 2 ? 7 : 31; x.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export class Fx {
  private tracers: { line: THREE.Line; t: number; life: number }[] = [];
  private flashes: { s: THREE.Sprite; t: number }[] = [];
  private shells: { m: THREE.Mesh; t: number; vx: number; vy: number; vz: number }[] = [];
  private bits: THREE.InstancedMesh; private bit = new Float32Array(BITS * 8); // x y z vx vy vz time size
  private nT = 0; private nF = 0; private nS = 0; private nB = 0; private m = new THREE.Matrix4(); private c = new THREE.Color();

  constructor(scene: THREE.Scene) {
    for (let i = 0; i < TRACERS; i++) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3)); const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xffe9a8, transparent: true })); line.visible = false; line.frustumCulled = false; scene.add(line); this.tracers.push({ line, t: 0, life: 1 }); }
    const tex = starTexture();
    for (let i = 0; i < FLASHES; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.visible = false; scene.add(s); this.flashes.push({ s, t: 0 }); }
    const sg = new THREE.BoxGeometry(0.035, 0.035, 0.09), sm = new THREE.MeshLambertMaterial({ color: 0xd9a441 });
    for (let i = 0; i < SHELLS; i++) { const m = new THREE.Mesh(sg, sm); m.visible = false; scene.add(m); this.shells.push({ m, t: 0, vx: 0, vy: 0, vz: 0 }); }
    this.bits = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }), BITS); this.bits.frustumCulled = false; this.m.makeScale(0, 0, 0); for (let i = 0; i < BITS; i++) { this.bits.setMatrixAt(i, this.m); this.bits.setColorAt(i, this.c.set(0xffffff)); } scene.add(this.bits);
  }
  flash(p: THREE.Vector3, size: number) { if (size <= 0) return; const f = this.flashes[this.nF = (this.nF + 1) % FLASHES]; f.s.position.copy(p); f.s.scale.setScalar(size * (0.85 + Math.random() * 0.35)); f.s.material.rotation = Math.random() * 6.28; f.s.visible = true; f.t = 0.06; }
  tracer(a: THREE.Vector3, b: THREE.Vector3, life: number) { const t = this.tracers[this.nT = (this.nT + 1) % TRACERS]; const p = t.line.geometry.getAttribute('position') as THREE.BufferAttribute; p.setXYZ(0, a.x, a.y, a.z); p.setXYZ(1, b.x, b.y, b.z); p.needsUpdate = true; t.line.visible = true; t.t = t.life = life; (t.line.material as THREE.LineBasicMaterial).opacity = 1; }
  /** Ejects one casing to the shooter's right (yaw in radians). */
  shell(p: THREE.Vector3, yaw: number) { const s = this.shells[this.nS = (this.nS + 1) % SHELLS]; s.m.position.copy(p); const rx = -Math.cos(yaw), rz = Math.sin(yaw), k = 1.6 + Math.random(); s.vx = rx * k; s.vz = rz * k; s.vy = 1.8 + Math.random(); s.t = 0.8; s.m.visible = true; }
  /** A small spray of particles where something was hit, coloured by the surface. */
  burst(p: THREE.Vector3, color: number, count = 5, speed = 2.6, size = 0.09) {
    this.c.setHex(color);
    for (let k = 0; k < count; k++) { const i = this.nB = (this.nB + 1) % BITS, o = i * 8, b = this.bit; b[o] = p.x; b[o + 1] = p.y; b[o + 2] = p.z; b[o + 3] = (Math.random() - 0.5) * speed; b[o + 4] = Math.random() * speed * 0.9 + 0.4; b[o + 5] = (Math.random() - 0.5) * speed; b[o + 6] = 0.35 + Math.random() * 0.2; b[o + 7] = size * (0.6 + Math.random() * 0.8); this.bits.setColorAt(i, this.c); }
    if (this.bits.instanceColor) this.bits.instanceColor.needsUpdate = true;
  }
  update(dt: number) {
    for (const t of this.tracers) if (t.line.visible) { if ((t.t -= dt) <= 0) t.line.visible = false; else (t.line.material as THREE.LineBasicMaterial).opacity = t.t / t.life; }
    for (const f of this.flashes) if (f.s.visible && (f.t -= dt) <= 0) f.s.visible = false;
    for (const s of this.shells) if (s.m.visible) { if ((s.t -= dt) <= 0) { s.m.visible = false; continue; } s.vy -= 12 * dt; s.m.position.x += s.vx * dt; s.m.position.y += s.vy * dt; s.m.position.z += s.vz * dt; s.m.rotation.x += dt * 14; s.m.rotation.z += dt * 9; }
    let dirty = false; const b = this.bit;
    for (let i = 0; i < BITS; i++) { const o = i * 8; if (b[o + 6] <= 0) continue; dirty = true; b[o + 6] -= dt; b[o + 4] -= 9 * dt; b[o] += b[o + 3] * dt; b[o + 1] += b[o + 4] * dt; b[o + 2] += b[o + 5] * dt; const s = b[o + 6] <= 0 ? 0 : b[o + 7] * Math.min(1, b[o + 6] * 4); this.m.makeScale(s, s, s).setPosition(b[o], b[o + 1], b[o + 2]); this.bits.setMatrixAt(i, this.m); }
    if (dirty) this.bits.instanceMatrix.needsUpdate = true;
  }
}
