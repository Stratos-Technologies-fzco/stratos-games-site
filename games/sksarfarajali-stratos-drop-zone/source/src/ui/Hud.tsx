import { useEffect, useRef, useState } from 'preact/hooks';
import B from '../balance.json';
import type { Game } from '../game/game';
import type { Hud } from '../game/types';
import { OUTLINE, RIVER, POIS, MAP, HALF } from '../core/world';
import { input, isTouch, press, settings, touch, ui } from '../input';
import { iconFor } from '../render/icons';
import { audio } from '../audio';
import { Results } from './Results';
import { Elim } from './Elim';
import { Pic } from './art';
import { itemLabel } from '../game/loot';

const RC = B.rarity.colors;

function Icon({ name, size }: { name: string; size?: number }) {
  const [src, setSrc] = useState('');
  useEffect(() => { let on = true; if (name) iconFor(name).then((s) => on && setSrc(s)); return () => { on = false; }; }, [name]);
  return src ? <img src={src} alt="" style={size ? box({ width: size, height: size }) : undefined} /> : <div style={box({ height: 30 })} />;
}

const RARE = ['#9CA3AF', '#4EA8FF', '#A78BFA', '#FFB020'];
/** What to do first: shown for your first matches, right after landing. */
/** Numbers in these styles are pixels. */
const box = (o: Record<string, unknown>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' && k !== 'opacity' ? `${v}px` : v])) as Record<string, string>;
/** An arrow near the edge of the screen pointing at something off to one side. A positive bearing is to the left. */
function Pointer({ a, label, cls }: { a: number; label: string; cls: string }) {
  return <div class={`pointer ${cls}`} style={{ left: `calc(50% - ${(Math.sin(a) * 30).toFixed(1)}vw)`, top: `calc(49% - ${(Math.cos(a) * (Math.cos(a) > 0 ? 22 : 14)).toFixed(1)}vh)` }}><i style={{ transform: `rotate(${(-a).toFixed(2)}rad)` }}>▲</i><span>{label}</span></div>;
}
function Tutorial({ touch, fade }: { touch: boolean; fade: boolean }) {
  const rows = touch ? [['Move', 'left stick'], ['Look', 'drag the right side'], ['Shoot', 'FIRE button'], ['Loot', 'tap the prompt'], ['Sprint', 'push the stick far']] : [['Move', 'W A S D'], ['Look', 'mouse'], ['Shoot', 'left click'], ['Aim', 'right click'], ['Loot', 'F'], ['Reload / heal', 'R / H'], ['Sprint / crouch', 'Shift / C'], ['Map / backpack', 'M / Tab'], ['Pause', 'Esc'], ['This panel', '?']];
  return <div class={`tut glass${fade ? ' fade' : ''}`}><b class="t">CONTROLS</b>{rows.map(([a, b]) => <div key={a}><span>{a}</span><kbd>{b}</kbd></div>)}{!touch && <small>If the mouse does nothing, click the game once</small>}</div>;
}
function drawMap(c: HTMLCanvasElement, hud: Hud, big: boolean) {
  const ctx = c.getContext('2d')!; const S = c.width; const k = S / MAP; const tx = (x: number) => (x + HALF) * k, tz = (z: number) => (z + HALF) * k;
  ctx.clearRect(0, 0, S, S); ctx.fillStyle = '#1e7fa8'; ctx.fillRect(0, 0, S, S);
  ctx.beginPath(); OUTLINE.forEach(([x, z], i) => (i ? ctx.lineTo(tx(x), tz(z)) : ctx.moveTo(tx(x), tz(z)))); ctx.closePath(); ctx.fillStyle = '#e8c98b'; ctx.fill(); ctx.save(); ctx.clip();
  ctx.fillStyle = '#3e9b5f'; ctx.globalAlpha = 0.9; ctx.beginPath(); OUTLINE.forEach(([x, z], i) => { const cx = tx(x) * 0.92 + S * 0.04, cz = tz(z) * 0.92 + S * 0.04; i ? ctx.lineTo(cx, cz) : ctx.moveTo(cx, cz); }); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.strokeStyle = '#2c8fbb'; ctx.lineWidth = Math.max(2, 8 * k); ctx.beginPath(); RIVER.forEach(([x, z], i) => (i ? ctx.lineTo(tx(x), tz(z)) : ctx.moveTo(tx(x), tz(z)))); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = '#5b4a2a'; ctx.lineWidth = 1; ctx.beginPath(); OUTLINE.forEach(([x, z], i) => (i ? ctx.lineTo(tx(x), tz(z)) : ctx.moveTo(tx(x), tz(z)))); ctx.closePath(); ctx.stroke();
  if (big) { ctx.fillStyle = '#fff'; ctx.font = `${Math.max(Math.round(S / 46), Math.ceil((12 * S) / (c.clientWidth || S)))}px sans-serif`; /* never under 12 px on screen */ ctx.textAlign = 'center'; for (const p of POIS) { ctx.fillStyle = p.tier === 'top' ? '#FFB020' : p.tier === 'high' ? '#A78BFA' : '#fff'; ctx.fillText(p.name, tx(p.x), tz(p.z) - 4); ctx.beginPath(); ctx.arc(tx(p.x), tz(p.z), 3, 0, 7); ctx.fill(); } }
  if (hud.zone) {
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(tx(hud.zone.cx), tz(hud.zone.cz), hud.zone.r * k, 0, 7); ctx.stroke();
    ctx.setLineDash(big ? [9, 6] : [5, 4]); ctx.strokeStyle = big ? '#E2D4FF' : '#A78BFA'; ctx.lineWidth = big ? 3.5 : 2; ctx.beginPath(); ctx.arc(tx(hud.zone.nx), tz(hud.zone.nz), hud.zone.nr * k, 0, 7); if (big) { ctx.fillStyle = 'rgba(167,139,250,.18)'; ctx.fill(); } ctx.stroke(); ctx.setLineDash([]);
  }
  for (const p of POIS) { const col = p.tier === 'top' ? '#FFB020' : p.tier === 'high' ? '#A78BFA' : '#fff'; ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(tx(p.x), tz(p.z), big ? 7 : 3.5, 0, 7); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(tx(p.x), tz(p.z), big ? 2.5 : 1.4, 0, 7); ctx.fill(); } // loot places
  if (hud.lootDir) { ctx.strokeStyle = '#ffb62e'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(tx(hud.lootDir.x), tz(hud.lootDir.z), big ? 10 : 7, 0, 7); ctx.stroke(); }
  if (big && hud.zone) { ctx.font = '700 13px sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.strokeStyle = '#1b1030'; const lx = tx(hud.zone.nx), lz = tz(hud.zone.nz - hud.zone.nr) ; const ly = Math.max(14, Math.min(lz, tz(hud.zone.nz + hud.zone.nr)) - 6); ctx.strokeText('NEXT SAFE ZONE', lx, ly); ctx.fillStyle = '#d8c8ff'; ctx.fillText('NEXT SAFE ZONE', lx, ly); ctx.textAlign = 'left'; }
  for (const l of hud.loot) { ctx.fillStyle = RARE[l.r] ?? '#fff'; ctx.fillRect(tx(l.x) - 1.5, tz(l.z) - 1.5, 3, 3); } // loot on the ground near you
  ctx.fillStyle = '#FF4D5E'; for (const s of hud.shots) { ctx.globalAlpha = Math.min(1, s.t); ctx.beginPath(); ctx.arc(tx(s.x), tz(s.z), 3, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
  if (hud.marker) { ctx.fillStyle = '#4ADE80'; ctx.beginPath(); ctx.arc(tx(hud.marker.x), tz(hud.marker.z), 5, 0, 7); ctx.fill(); }
  if (hud.phase === 'flight') { ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(tx(hud.planeX - hud.planeDir[0] * 500), tz(hud.planeZ - hud.planeDir[1] * 500)); ctx.lineTo(tx(hud.planeX + hud.planeDir[0] * 500), tz(hud.planeZ + hud.planeDir[1] * 500)); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(tx(hud.planeX), tz(hud.planeZ), 5, 0, 7); ctx.fill(); }
  ctx.save(); ctx.translate(tx(hud.px), tz(hud.pz)); ctx.rotate(-hud.yaw + Math.PI); ctx.fillStyle = '#FFB020'; ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(5, 6); ctx.lineTo(0, 3); ctx.lineTo(-5, 6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
}
function MapCanvas({ hud, big, size, onClick }: { hud: Hud; big?: boolean; size: number; onClick?: (e: MouseEvent) => void }) {
  const ref = useRef<HTMLCanvasElement>(null); useEffect(() => { if (ref.current) drawMap(ref.current, hud, !!big); });
  return <canvas ref={ref} class={big ? '' : 'mini'} width={size} height={size} onClick={onClick} style={big ? undefined : { width: '100%', height: 'auto' }} />;
}
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const heading = (y: number) => { const d = ((-y * 180) / Math.PI + 180 + 360 * 10) % 360; return d; };

function Crosshair({ cls, spread }: { cls: string; spread: number }) {
  const g = 6 + spread * 600;
  if (cls === 'shotgun') return <div class="xhair"><i style={{ position: 'absolute', width: g * 2 + 16, height: g * 2 + 16, left: -(g + 8), top: -(g + 8), border: '2px solid #fff', borderRadius: '50%', background: 'none', boxShadow: '0 0 2px #000' }} /><i style={{ position: 'absolute', width: 3, height: 3, left: -1.5, top: -1.5, borderRadius: '50%' }} /></div>;
  if (cls === 'sniper' || cls === 'marksman') return <div class="xhair"><i style={{ position: 'absolute', width: 4, height: 4, left: -2, top: -2, borderRadius: '50%', background: '#ff4d5e' }} /><i style={box({ position: 'absolute', width: 1, height: 24, left: -0.5, top: -12 })} /><i style={box({ position: 'absolute', width: 24, height: 1, left: -12, top: -0.5 })} /></div>;
  if (cls === 'pistol') return <div class="xhair"><i style={{ position: 'absolute', width: 3, height: 3, left: -1.5, top: -1.5, borderRadius: '50%' }} />{[-1, 1].map((s) => <><i class="b" style={box({ left: s * (g * 0.7 + 6) - 4, width: 6 })} /><i class="a" style={box({ top: s * (g * 0.7 + 6) - 4, height: 6 })} /></>)}</div>;
  if (cls === 'melee') return <div class="xhair"><i style={{ position: 'absolute', width: 6, height: 6, left: -3, top: -3, borderRadius: '50%', opacity: 0.8 }} /></div>;
  return <div class="xhair">{[-1, 1].map((s) => <><i class="a" style={box({ top: s * g - 4 })} /><i class="b" style={box({ left: s * g - 4 })} /></>)}</div>;
}

function HoldBtn({ cls, label, down, set }: { cls: string; label: string; down: boolean; set: (v: boolean) => void }) {
  return <button class={cls + (down ? ' down on' : '')} onPointerDown={(e) => { e.preventDefault(); (e.target as HTMLElement).setPointerCapture?.(e.pointerId); set(true); }} onPointerUp={() => set(false)} onPointerCancel={() => set(false)} onContextMenu={(e) => e.preventDefault()}>{label}</button>;
}

export function Hud({ g, hud, onPause, onLobby, onAgain }: { g: Game; hud: Hud; onPause: () => void; onLobby: () => void; onAgain: () => void }) {
  const touchUI = isTouch(); const p = g.player; const [, force] = useState(0);
  const dirs = [['N', 0], ['E', 90], ['S', 180], ['W', 270]] as const; const hd = heading(hud.yaw);
  const res = hud.result;
  if (hud.phase === 'menu') return null;
  return (
    <div class="layer hud">
      {hud.scope > 0 && <div class="scope" />}
      <div class={`vig ${hud.hp < 35 || hud.dmgArc.length ? 'on' : ''}`} /><div class={`vig storm ${hud.inZoneDanger ? 'on' : ''}`} />
      {hud.phase === 'flight' && !hud.eliminated && hud.airborne ? (
        <div class="flight">
          <div class="info panel"><span>ALT {hud.alt || '—'} m</span><span>{hud.alive} aboard</span>{hud.canJump && <span class="pill">AUTO-JUMP {Math.ceil(hud.autoJumpIn)}s</span>}</div>
          {hud.landing && <div class="banner panel" style="top:58px;color:var(--amber);border-color:var(--amber);font-size:15px;white-space:nowrap;padding:6px 14px">LANDING · {hud.landing.name} · {hud.landing.dist} m · {hud.landing.secs}s</div>}
          <div class="tl" style="left:10px;top:10px;pointer-events:auto"><MapCanvas hud={hud} size={280} onClick={() => press('map')} /></div>
          {hud.canJump && <button class="jumpbtn" style="pointer-events:auto" onClick={() => { press('jump'); }}>JUMP</button>}
        </div>
      ) : (
        <>
          <div class="tl"><MapCanvas hud={hud} size={280} onClick={() => press('map')} />
            <div class="mini-sub panel"><div><span>{hud.zone ? `Phase ${hud.zone.phase}` : hud.mode === 'training' ? 'Training' : 'Landing…'}</span><b>{hud.zone ? fmt(hud.zone.timeLeft) : ''}</b></div><div><span>Zone</span><b>{hud.zoneName}</b></div></div></div>
          <div class="tc">
            {hud.zone && hud.zone.stage !== 'done' && <div class={`stormbox panel ${hud.zone.stage === 'shrink' ? 'closing' : ''}`}><small>{hud.zone.stage === 'shrink' ? 'STORM CLOSING' : 'STORM MOVES IN'}</small><b class="t">{fmt(hud.zone.timeLeft)}</b></div>}
            <div class="compass panel"><div class="mid-tick" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const d = ((a - hd + 540) % 360) - 180; const lab = dirs.find(([, v]) => v === a)?.[0] ?? String(a); return Math.abs(d) < 70 ? <span key={a} class="tick" style={{ left: `${50 + (d / 70) * 50}%` }}>{lab}</span> : null; })}</div>
          </div>
          <div class="tr">
            <div class="counters panel"><div><small>ALIVE</small><b class="t">{hud.alive}</b></div><div><small>KILLS</small><b class="t">{hud.kills}</b></div><div><small>TOKENS</small><b class="t">{hud.tokens}</b></div></div>
            {hud.feed.map((f) => <div key={f.id} class={`feed panel ${f.mine ? 'mine' : ''}`}>{f.text}</div>)}
          </div>
          {hud.lootDir && !hud.eliminated && hud.lootDir.d > 4 && <Pointer a={hud.lootDir.a} label={`Loot ${hud.lootDir.d} m`} cls="loot" />}
          {hud.threat && !hud.eliminated && !(Math.cos(hud.threat.a) > 0.8 && hud.tags.length > 0) && <Pointer a={hud.threat.a} label={`Enemy nearby ${hud.threat.d} m`} cls="threat" />}
          {hud.tags.map((e) => <div key={e.id} class="etag" style={box({ left: e.x, top: e.y })}>{e.name} · {e.d} m</div>)}
          {hud.reloading > 0 && !hud.eliminated && <div class="reloadbar"><i style={{ width: Math.round(hud.reloading * 100) + '%' }} /></div>}
          {hud.elim && <div class="banner panel" style="top:36%;color:#fff;border-color:var(--amber);font-size:20px">{hud.elim.text}</div>}
          {hud.zoneWarn && hud.zoneWarn.dist > 0 && <div class="banner panel zonewarn">OUTSIDE THE SAFE ZONE · {hud.zoneWarn.dps} HP per second · run {Math.round(hud.zoneWarn.dist)} m to the circle</div>}
          {hud.prompt && <div class="prompt panel" style={{ color: hud.prompt.color, borderColor: hud.prompt.color }} onClick={() => press('interact')}>{touchUI ? 'Tap: ' : '[F] '}{hud.prompt.text}</div>}
          {hud.chat && <div class="chat panel">{hud.chat}</div>}
          {hud.banner && <div class="banner panel">{hud.banner.text}</div>}
          {hud.hitT > 0 && <div class={`hitm ${hud.hitHead || hud.hitKill ? 'head' : ''}`} />}
          {!hud.scope && hud.hp > 0 && <Crosshair cls={hud.weaponClass} spread={hud.spread} />}
          {hud.numbers.map((n) => <div key={n.id} class={`num ${n.head ? 'head' : ''}`} style={box({ left: n.x, top: n.y })}>-{n.v}</div>)}
          <div class="arc">{hud.dmgArc.map((d) => <i style={{ transform: `rotate(${(d.a * 180) / Math.PI + 180}deg)`, opacity: Math.min(1, d.t) }} />)}</div>
          {hud.healing > 0 && !hud.eliminated && <div class="chat panel" style="bottom:210px;color:var(--green)">Healing {Math.round(hud.healing * 100)}%</div>}
          {hud.eliminated && !res && <Elim g={g} res={hud.eliminated} spec={hud.spectating} alive={hud.alive} onLobby={onLobby} onAgain={onAgain} />}
          {hud.landing && <div class="banner panel" style="top:17%;color:var(--amber);border-color:var(--amber);font-size:18px">LANDING · {hud.landing.name} · {hud.landing.dist} m · {hud.landing.secs}s</div>}
          {!hud.eliminated && (
            <div class={`vitals panel${hud.hurtT > 0 ? ' hurt' : ''}`}>
              <div class="vrow"><span>SHIELD{hud.helmet ? ` · helmet ${hud.helmet}` : ''}</span></div>
              <div class="meter sh"><i style={{ width: `${Math.min(100, (hud.vest / hud.vestMax) * 100)}%` }} /><em>{hud.vest}</em></div>
              <div class="vrow"><span>HEALTH</span></div>
              <div class={`meter hp${hud.hp < 35 ? ' low' : ''}`}><i style={{ width: `${hud.hp}%` }} /><em>{hud.hp}</em></div>
            </div>
          )}
          {!hud.eliminated && hud.weaponName && hud.weaponClass !== 'melee' && (
            <div class={`ammo panel${hud.ammoMag <= Math.ceil(hud.magSize * 0.25) ? ' low' : ''}`}><div class="wname t">{hud.weaponName}</div><b class="t">{hud.ammoMag}</b><span class="t"> / {hud.ammoReserve}</span>
              {hud.ammoMag === 0 && hud.reloading === 0 && <div class="needreload t">{hud.ammoReserve > 0 ? (touchUI ? 'RELOAD' : 'RELOAD [R]') : 'NO AMMO'}</div>}</div>
          )}
          <div class={`bc${hud.eliminated ? ' gone' : ''}`}>
            <div class="weap">
              {hud.slots.map((s, i) => <button key={i} class={`wcard panel ${s.active ? 'on' : ''} ${s.id ? '' : 'empty'}`} style={{ boxShadow: s.id ? `inset 0 -4px 0 ${RC[s.rarity]}` : undefined }} onPointerDown={() => { input.slot = i; }}><span class="k">{i + 1}</span>{s.id ? <Icon name={s.id} /> : <div style="height:38px" />}<div>{s.label}</div>{s.id && s.id !== 'tide_machete' && <div class="am">{s.mag}</div>}</button>)}
              <button class={`sbtn panel${hud.heals.bandage + hud.heals.medkit ? '' : ' empty'}`} onClick={() => press('heal')}>Heal<b>{hud.heals.bandage + hud.heals.medkit}</b></button>
              <button class={`sbtn panel${hud.heals.barriers ? '' : ' empty'}`} onClick={() => press('barrier')}>Barrier<b>{hud.heals.barriers}</b></button>
              <button class={`sbtn panel${hud.heals.frag + hud.heals.smoke ? '' : ' empty'}`} onClick={() => press('grenade')}>Grenade<b>{hud.heals.frag + hud.heals.smoke}</b></button>
            </div>
          </div>
          {touchUI && !hud.eliminated && (
            <div class="tbtns">
              <HoldBtn cls="fire" label="FIRE" down={touch.fire} set={(v) => { touch.fire = v; force((n) => n + 1); }} />
              <button class={`tb ${touch.aim ? 'on' : ''}`} style="right:132px;bottom:34px" onPointerDown={() => { touch.aim = !touch.aim; force((n) => n + 1); }}>AIM</button>
              <button class="tb" style="right:26px;bottom:138px" onPointerDown={() => press('jump')}>JUMP</button>
              <button class={`tb ${touch.crouch ? 'on' : ''}`} style="right:92px;bottom:100px" onPointerDown={() => { touch.crouch = !touch.crouch; force((n) => n + 1); }}>CROUCH</button>
              <button class="tb" style="right:150px;bottom:100px" onPointerDown={() => press('reload')}>RELOAD</button>
              <button class={`tb packbtn${hud.eliminated ? ' gone' : ''}`} style="left:58px;bottom:112px" onPointerDown={() => press('inventory')}>PACK</button>
              <button class="tb" style="right:12px;top:150px" onPointerDown={onPause}>II</button>
            </div>
          )}
        </>
      )}
      {hud.shield > 0 && <div class="shield-pill">LANDING PROTECTION · {Math.ceil(hud.shield)}s</div>}
      {hud.objective && <div class={`tip panel${hud.eliminated ? ' gone' : ''}`}>{hud.objective}</div>}
      {hud.toasts.length > 0 && <div class="toasts">{hud.toasts.map((t) => <div key={t.id} class="toast" style={{ borderColor: t.color, color: t.color }}>{t.text}</div>)}</div>}
      {hud.tutorial && <Tutorial touch={touchUI} fade={hud.tutFade} />}
      {touchUI && !hud.eliminated && <button class="tb help-btn" aria-label="Controls" onPointerDown={() => { ui.help = true; }}>?</button>}
      {hud.demo && <div class="banner panel" style="top:10px;left:auto;right:10px;transform:none;font-size:15px;max-width:300px;color:var(--text);border-color:var(--amber);text-align:left"><div class="t" style="color:var(--amber)">DEMO · step {Math.min(hud.demo.step + 1, hud.demo.total)} of {hud.demo.total}</div>{hud.demo.text}{hud.demo.step >= hud.demo.total && <div><button class="btn primary" style="margin-top:8px;font-size:16px" onClick={onLobby}>Back to lobby</button></div>}</div>}
      <button class={`tb${hud.eliminated ? ' gone' : ''}`} style="left:12px;bottom:112px;width:36px;height:36px;pointer-events:auto" aria-label="Music" onClick={() => { settings.musicOn = !settings.musicOn; audio.setMusicOn(settings.musicOn); force((n) => n + 1); }}>{settings.musicOn ? '♪' : '♪̸'}</button>
      {settings.fps && <div class="fps">{hud.fps} FPS · {hud.quality} · anim {hud.animMs} ms</div>}
      {hud.mapOpen && <div class="bigmap" onClick={() => press('map')}><div style="position:relative" onClick={(e) => e.stopPropagation()}><MapCanvas hud={hud} big size={720} onClick={(e) => { const r = (e.currentTarget as HTMLCanvasElement).getBoundingClientRect(); g.setMarker(((e.clientX - r.left) / r.width) * MAP - HALF, ((e.clientY - r.top) / r.height) * MAP - HALF); }} /><div class="note" style="text-align:center;margin-top:6px">Tap the map to place a marker</div></div><button class="btn close" onClick={(e) => { e.stopPropagation(); press('map'); }}>Close</button></div>}
      {hud.dropCard && <div class="dropcard" key={hud.dropCard.id}><Pic name={`cards/locations/${hud.dropCard.key}_640x360`} alt={hud.dropCard.name} lazy={false} /><div class="dc-l"><small>DROP MARKER</small>{hud.dropCard.name}</div></div>}
      {hud.inventoryOpen && <InventoryPanel g={g} hud={hud} />}
      {hud.kioskOpen && <KioskPanel g={g} hud={hud} />}
      {res && <Results res={res} onAgain={onAgain} onLobby={onLobby} />}
    </div>
  );
}

function InventoryPanel({ g, hud }: { g: Game; hud: Hud }) {
  const p = g.player; const [, f] = useState(0); const W = B.weapons as Record<string, { label: string; damage: number; rpm?: number; mag: number; range: number }>;
  return (
    <div class="inv panel"><div class="t" style="font-size:18px;margin-bottom:6px">Backpack {hud.stack.length}/{hud.capacity}</div>
      {[0, 1, 2].map((s) => { const w = s === 2 ? p.inv.pistol : p.inv.main[s]; return <div class="invrow" key={s}><span style={{ color: w ? RC[w.rarity] : 'var(--muted)' }}>{w ? `${W[w.id].label} · ${Math.round(W[w.id].damage * (1 + B.rarity.damageBonus[w.rarity]))} dmg · ${W[w.id].range} m` : s === 2 ? 'Pistol: empty' : `Weapon ${s + 1}: empty`}</span>{w && <button class="btn" onClick={() => { g.dropSlot(p, s); f((n) => n + 1); }}>Drop</button>}</div>; })}
      {hud.stack.map((s) => <div class="invrow" key={s.id}><span>{({ light: 'Light ammo', heavy: 'Heavy ammo', shells: 'Shells', bandage: 'Bandage', medkit: 'Med kit', armour_repair_kit: 'Repair kit', frag_grenade: 'Frag grenade', smoke_can: 'Smoke can' } as Record<string, string>)[s.id] ?? s.id} × {s.qty}</span>
        {['bandage', 'medkit', 'armour_repair_kit'].includes(s.id) && <button class="btn" onClick={() => press('heal')}>Use</button>}{s.id === 'frag_grenade' && <button class="btn" onClick={() => press('grenade')}>Throw</button>}</div>)}
      <div class="invrow"><span>Barriers × {p.inv.barriers}</span><button class="btn" onClick={() => press('barrier')}>Place</button></div>
      <div class="note">Vest Lv{p.armour.vestLv} · Helmet Lv{p.armour.helmetLv} · Pack Lv{p.inv.backpackLv}</div>
      <button class="btn" onClick={() => press('inventory')} style="margin-top:8px">Close</button></div>
  );
}
function KioskPanel({ g, hud }: { g: Game; hud: Hud }) {
  const [msg, setMsg] = useState('');
  return (
    <div class="kiosk panel" style="background:var(--panel);border:1px solid var(--line)"><div class="t" style="font-size:20px">Supply kiosk <span style="float:right;color:var(--amber)">{hud.tokens} tokens</span></div>
      {B.kiosk.items.map((it) => <div class="invrow" key={it.id}><span>{it.label}</span><button class="btn" disabled={hud.tokens < it.price} onClick={() => { const r = g.buy(it.id); setMsg(r.ok ? 'Bought!' : 'Could not buy'); }}>{it.price}</button></div>)}
      <div class="note">{msg || 'Tokens are earned in the match. They never cost real money.'}</div><button class="btn" style="margin-top:8px" onClick={() => { g.kioskOpen = false; audio.play('tap'); }}>Close</button></div>
  );
}
void itemLabel;
