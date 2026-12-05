// A survivor as a skinned, rigged humanoid (Quaternius base body, repainted into our colour atlas) driven by CharacterAnimator.
// It offers the same methods the game already calls on the old procedural Character, so the game code barely changes.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import atlas from '../../shared/atlas_layout.json';
import weaponSockets from '../../shared/weapon_sockets.json';
import { CharacterAnimator, defaultInput, type AnimInput, type Ground, type Hold, type Sockets } from '../anim/CharacterAnimator';
import { ClipBank, loadRawClips } from '../anim/clips';
import { Rig } from '../anim/rig';
import { wrap } from '../anim/facing';
import { settings } from '../input';
import { cloneModel } from './assets';
import { SURVIVORS, type AnimState, type Avatar, type Survivor } from './character';

interface WeaponEntry { hold: Hold; socket_grip: number[]; socket_left_hand: number[] | null; muzzle: number[] | null; recoil: number }
const WEAPONS = weaponSockets as unknown as Record<string, WeaponEntry>;
const loader = new GLTFLoader();
const bodyCache = new Map<string, Promise<THREE.Group>>();
const loadBody = (body: 'male' | 'female') => { let p = bodyCache.get(body); if (!p) { p = loader.loadAsync(`models/Characters/humanoid_${body}.glb`).then((g) => g.scene); bodyCache.set(body, p); } return p; };
let bankPromise: Promise<ClipBank> | null = null; let bankRig: Rig | null = null;
function getBank(rig: Rig): Promise<ClipBank> { return bankPromise ??= loadRawClips().then((raw) => { bankRig = rig; return new ClipBank(rig, raw); }); }
const atlasTex = new Map<number, Promise<THREE.Texture>>();
/** The colour atlas, with knee pads and sleeve cuffs darkened so the knees and elbows read from a distance. */
function atlasTexture(size: number): Promise<THREE.Texture> {
  let t = atlasTex.get(size); if (t) return t;
  t = new THREE.ImageLoader().loadAsync(`models/Characters/atlas_${size}.png`).then((img) => {
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(img, 0, 0); const cell = img.width / atlas.grid, col = (n: string) => atlas.regions.indexOf(n);
    for (const row of atlas.rows) for (const [to, from, shade] of [['knee', 'trousers', 0.5], ['cuff', 'sleeve', 0.55]] as const) { const d = x.getImageData(Math.floor((col(from) + 0.5) * cell), Math.floor((row.row + 0.5) * cell), 1, 1).data; x.fillStyle = `rgb(${d[0] * shade},${d[1] * shade},${d[2] * shade})`; x.fillRect(col(to) * cell, row.row * cell, cell, cell); }
    const tex = new THREE.CanvasTexture(c); tex.flipY = false; tex.colorSpace = THREE.SRGBColorSpace; tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false; return tex;
  });
  atlasTex.set(size, t); return t;
}
/** Gives the backpack its own bone under the upper spine, so it can bounce a moment behind the body. */
function addPackBone(meshes: THREE.SkinnedMesh[]): THREE.Bone | null {
  const skel = meshes[0].skeleton, at = skel.bones.findIndex((b) => b.name === 'spine_03'); if (at < 0) return null;
  const pack = new THREE.Bone(); pack.name = 'pack'; skel.bones[at].add(pack); const index = skel.bones.length, regions = ['pack', 'roll'].map((n) => atlas.regions.indexOf(n));
  const next = new THREE.Skeleton([...skel.bones, pack], [...skel.boneInverses, skel.boneInverses[at].clone()]);
  for (const m of meshes) {
    const g = m.geometry; if (!g.userData.pack) { g.userData.pack = true; const uv = g.getAttribute('uv'), si = g.getAttribute('skinIndex'), sw = g.getAttribute('skinWeight'); for (let i = 0; i < uv.count; i++) if (regions.includes(Math.floor(uv.getX(i) * atlas.grid))) { si.setXYZW(i, index, 0, 0, 0); sw.setXYZW(i, 1, 0, 0, 0); } si.needsUpdate = sw.needsUpdate = true; }
    m.bind(next, m.bindMatrix);
  }
  return pack;
}
const atlasSize = () => (settings.quality === 'low' || (settings.quality === 'auto' && matchMedia('(pointer: coarse)').matches) ? 512 : 1024);

/** Parachute: a striped dome tilted slightly back, with 12 lines from its rim to the two shoulders. The group's origin is the shoulders, so it opens by growing out of the character. */
function buildCanopy(color: string): THREE.Group {
  const g = new THREE.Group(); const R = 2.4, H = 1.0, N = 12;
  const dome = new THREE.SphereGeometry(R, N, 7, 0, Math.PI * 2, 0, Math.PI * 0.5).scale(1, H / R, 1).toNonIndexed(); const pos = dome.getAttribute('position'); const col = new Float32Array(pos.count * 3); const a = new THREE.Color(color), b = new THREE.Color(0xf4f1ff);
  for (let t = 0; t < pos.count; t += 3) { const cx = (pos.getX(t) + pos.getX(t + 1) + pos.getX(t + 2)) / 3, cz = (pos.getZ(t) + pos.getZ(t + 1) + pos.getZ(t + 2)) / 3; const panel = Math.floor(((Math.atan2(cz, cx) + Math.PI) / (Math.PI * 2)) * N); const c = panel % 2 ? a : b; for (let k = 0; k < 3; k++) col.set([c.r, c.g, c.b], (t + k) * 3); }
  dome.setAttribute('color', new THREE.BufferAttribute(col, 3)); dome.computeVertexNormals();
  const canopy = new THREE.Mesh(dome, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, flatShading: true })); canopy.position.set(0, 3.1, -0.35); canopy.rotation.x = -0.18; g.add(canopy);
  const pts: THREE.Vector3[] = []; for (let i = 0; i < N; i++) { const ang = (i / N) * Math.PI * 2, rim = new THREE.Vector3(Math.cos(ang) * R * 0.97, 3.1 + 0.02, -0.35 + Math.sin(ang) * R * 0.97); pts.push(rim, new THREE.Vector3(Math.cos(ang) > 0 ? 0.2 : -0.2, 0.05, 0)); }
  const lines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x3a3347 })); lines.frustumCulled = false; g.add(lines); g.visible = false; return g;
}

export class Humanoid implements Avatar {
  /** Set by the game: height of the ground (terrain or a floor) at a world position, for foot placement. */
  static ground: Ground | null = null;
  /** Height of the survivor being animated right now: the ground query looks for floors up to a knee above it, so stairs count and roofs overhead do not. */
  static refY = 0;
  root = new THREE.Group(); body = new THREE.Group(); weapon: THREE.Object3D | null = null; weaponName = ''; ready = false; height = 1.84;
  animator: CharacterAnimator | null = null; wing: THREE.Object3D | null = null; headCam = new THREE.Vector3(); lod = 0;
  private pack: THREE.Bone | null = null; private spine = -1; private packY = 0; private packV = 0; private packSet = false; private stepSeen = 0; private tq = new THREE.Quaternion();
  private bones: THREE.Bone[] = []; private pelvisBone!: THREE.Bone; private meshes: THREE.SkinnedMesh[] = []; private mat!: THREE.MeshLambertMaterial;
  private handSock!: THREE.Object3D; private hold: Hold = 'none'; private recoil = 0; private muzzleLocal: THREE.Vector3 | null = null;
  private inp: AnimInput = defaultInput(); private acc = 0; private tDead = 0; private wantWing = false; private wingK = 0; private flashT = 0; private isFar = false; private distance = 0;
  static blobMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });
  private blob: THREE.Mesh;
  constructor(public model: Survivor) {
    this.root.add(this.body); this.blob = new THREE.Mesh(new THREE.CircleGeometry(0.55, 16).rotateX(-Math.PI / 2), Humanoid.blobMat); this.blob.position.y = 0.05; this.blob.renderOrder = 1; this.root.add(this.blob);
  }

  async load() {
    const row = atlas.rows.find((r) => r.id === this.model) ?? atlas.rows[0]; const src = await loadBody(row.body as 'male' | 'female'); const scene = cloneSkinned(src) as THREE.Group; this.body.add(scene);
    scene.traverse((o) => { const m = o as THREE.SkinnedMesh; if (m.isSkinnedMesh) { this.meshes[Number(m.name.slice(-1))] = m; m.frustumCulled = false; m.castShadow = false; } });
    const skel = this.meshes[0].skeleton; this.bones = skel.bones; this.pelvisBone = this.bones.find((b) => b.name === 'pelvis')!;
    // proportions: a slightly longer neck and a larger head
    const head = this.bones.find((b) => b.name === 'Head'); if (head) { head.position.multiplyScalar(1.3); head.scale.setScalar(1.13); }
    const atlasMap = await atlasTexture(atlasSize());
    this.pack = addPackBone(this.meshes.filter(Boolean));
    const tex = atlasMap.clone(); tex.offset.set(0, row.row / atlas.grid); tex.needsUpdate = true; this.mat = new THREE.MeshLambertMaterial({ map: tex });
    for (const m of this.meshes) m.material = this.mat;
    const rig = new Rig(this.bones); const bank = await getBank(rig); if (bankRig && bankRig.names.join() !== rig.names.join()) throw new Error('humanoid: male and female skeletons differ');
    const sock = (n: string) => scene.getObjectByName(n)!; this.handSock = sock('hand_r_weapon'); const hl = sock('hand_l_ik'), hc = sock('head_cam');
    const sockets: Sockets = { handR: { p: this.handSock.position.clone(), q: this.handSock.quaternion.clone() }, handL: { p: hl.position.clone(), q: hl.quaternion.clone() }, headCam: { p: hc.position.clone() } };
    this.spine = rig.i('spine_03'); this.animator = new CharacterAnimator(rig, bank, sockets); this.animator.ground = Humanoid.ground; this.setLod(0); this.ready = true;
  }

  async setWeapon(name: string | null) {
    if (name === this.weaponName) return; this.weaponName = name ?? '';
    if (this.weapon) { this.weapon.parent?.remove(this.weapon); this.weapon = null; }
    const e = name ? WEAPONS[name] : undefined; this.hold = e?.hold ?? 'none'; this.recoil = e?.recoil ?? 0; this.muzzleLocal = e?.muzzle ? new THREE.Vector3(...(e.muzzle as [number, number, number])) : null;
    if (this.animator) this.animator.weapon = e ? { grip: new THREE.Vector3(...(e.socket_grip as [number, number, number])), left: e.socket_left_hand ? new THREE.Vector3(...(e.socket_left_hand as [number, number, number])) : null } : null;
    if (!name || !this.ready) return; const w = await cloneModel(name); if (this.weaponName !== name) return;
    w.position.set(-e!.socket_grip[0], -e!.socket_grip[1], -e!.socket_grip[2]); this.handSock.add(w); this.weapon = w;
  }
  async setWing(on: boolean) {
    this.wantWing = on; if (on && !this.wing) { const w = buildCanopy(SURVIVORS.find((s) => s.id === this.model)?.color ?? '#FFB020'); w.position.set(0, 1.45, -0.05); w.scale.setScalar(0.01); this.root.add(w); this.wing = w; }
    if (this.wing && on) this.wing.visible = true;
  }
  setLod(l: number) { this.lod = l; this.meshes.forEach((m, i) => { if (m) m.visible = i === l; }); if (this.animator) this.animator.lod = l; }
  setFar(on: boolean) { this.isFar = on; }
  /** The footfall that happened since the last call, if any. */
  takeStep(): { x: number; z: number; speed: number } | null { const s = this.animator?.step; if (!s || s.seq === this.stepSeen) return null; this.stepSeen = s.seq; return s; }
  /** The pack follows the upper back on a soft spring, so it settles just after each step, landing or stop. */
  private bouncePack(dt: number) {
    if (!this.pack || !this.animator) return; const w = this.animator.rig.wq, y = this.root.position.y + this.animator.rig.wp[this.spine * 3 + 1];
    if (!this.packSet || Math.abs(y - this.packY) > 0.6) { this.packSet = true; this.packY = y; this.packV = 0; }
    for (let left = Math.min(dt, 0.1); left > 0; left -= 1 / 120) { const h = Math.min(left, 1 / 120); this.packV += ((y - this.packY) * 260 - this.packV * 14) * h; this.packY += this.packV * h; }
    const off = Math.max(-0.06, Math.min(0.06, this.packY - y)); const i = this.spine * 4; this.tq.set(w[i], w[i + 1], w[i + 2], w[i + 3]).invert(); this.pack.position.set(0, off, 0).applyQuaternion(this.tq); this.pack.rotation.x = off * 1.6;
  }
  /** Distance to the camera (m) picks the animation and mesh level: 0-25 full, 25-60 no foot IK and 30 fps, 60-150 base + aim only at 10 fps. Phones and Low quality use half these distances to stay inside the animation time budget. */
  setDistance(d: number) { this.distance = d; const k = settings.quality === 'low' || (settings.quality === 'auto' && matchMedia('(pointer: coarse)').matches) ? 0.5 : 1; const l = d <= 25 * k ? 0 : d <= 60 * k ? 1 : 2; if (l !== this.lod && this.ready) this.setLod(l); }
  flash(t: number) { this.flashT = t; if (this.mat) this.mat.emissive.setHex(0xff6a6a); }
  resetDeath() { this.tDead = 0; this.root.scale.setScalar(1); this.root.visible = true; this.animator?.reset(); }
  /** World position of the weapon's muzzle (for flashes and tracers), or null. */
  muzzleWorld(out: THREE.Vector3): boolean { if (!this.animator || !this.muzzleLocal) return false; this.animator.muzzleRoot.copy(this.muzzleLocal); this.animator.weaponPoint(this.animator.muzzleRoot); this.root.updateMatrixWorld(); out.copy(this.animator.muzzleRoot); this.root.localToWorld(out); return true; }

  update(dt: number, s: AnimState, far?: boolean) {
    if (!this.ready || !this.animator) return; void far;
    if (this.flashT > 0) { this.flashT -= dt; if (this.flashT <= 0) this.mat.emissive.setHex(0); }
    if (s.dead) this.tDead += dt; else this.tDead = 0;
    const period = this.lod === 0 ? 0 : this.lod === 1 ? 1 / 30 : 1 / 10; this.acc += dt; if (this.acc < period) return; dt = this.acc; this.acc = 0;
    const i = this.inp; i.dt = dt; i.aimYaw = s.yaw; i.aimPitch = s.pitch; i.vx = s.vx; i.vz = s.vz; i.onGround = s.onGround; i.vy = s.vy; i.crouch = s.crouch; i.slide = s.slide; i.sprint = s.sprint; i.aiming = s.aiming; i.firing = s.firing; i.kick = s.kick;
    i.armed = s.armed || s.melee; i.hold = s.melee ? 'melee' : s.armed ? (this.hold === 'none' ? 'rifle' : this.hold) : 'none'; i.recoilDeg = this.recoil; i.reload = s.reload; i.reloadP = s.reloadP; i.heal = s.heal; i.throwT = s.throwT; i.swap = s.swap;
    i.hit = s.hit; i.hitDir = wrap(s.hitFrom - this.animator.facing.bodyYaw); i.dead = s.dead; i.mode = s.mode; i.emote = s.emote; i.fallLanded = s.fallLanded;
    const p = this.root.position; Humanoid.refY = p.y; this.animator.update(i, p.x, p.y, p.z);
    const q = this.animator.lq, bones = this.bones; for (let b = 1; b < bones.length; b++) bones[b].quaternion.set(q[b * 4], q[b * 4 + 1], q[b * 4 + 2], q[b * 4 + 3]);
    this.pelvisBone.position.set(this.animator.hip[0], this.animator.hip[1], this.animator.hip[2]); this.bouncePack(dt);
    this.root.rotation.y = this.animator.facing.bodyYaw; this.headCam.copy(this.animator.headCamRoot);
    // wing: opens over 0.7 s with a small overshoot, folds in 0.25 s
    if (this.wing) { this.wingK = this.wantWing ? Math.min(1, this.wingK + dt / 0.7) : Math.max(0, this.wingK - dt / 0.25); const k = this.wingK - 1; const e = this.wantWing ? 1 + 2.70158 * k * k * k + 1.70158 * k * k : this.wingK; this.wing.scale.setScalar(Math.max(0.01, e)); this.wing.visible = this.wingK > 0.01; }
    if (s.dead) { const f = Math.min(1, Math.max(0, (this.tDead - 1.5) / 0.4)); this.root.scale.setScalar(1 - f * 0.9); this.root.visible = f < 1; }
  }
}
