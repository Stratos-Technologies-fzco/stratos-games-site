(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={height:3.9,back:6.2,lookHeight:1.1,lookAhead:7,followX:.7,followRate:12,fovSlow:62,fovFast:72,minHorizontalFov:44},t={perfect:{windowSec:.2,bonus:50,resetSec:5},streak:{coins:20,showerSec:3},ring:{beforeExitM:4,levels:[{coins:20,score:100},{coins:30,score:200},{letter:1},{crateChance:.35},null]},doubleCoinsInLevel:5,snake:{chance:.15,perCrate:5},boost:{sec:2,speed:1.25,score:2,chancePerRow:.07}},n={swipeMinPx:24,doubleTapMs:300,doubleTapPx:60},r={lanesX:[-2.2,0,2.2],laneChangeSec:.15,jumpApexM:1.8,jumpRiseSec:.3,jumpAirtimeSec:.7,fastDropMps:20,slideSec:.6,standingHeightM:1.7,slidingHeightM:.8,inputBufferSec:.12,coyoteSec:.08},i={widthM:2,hitInsetSideM:.1,hitInsetVerticalM:.05,runnerHalfWidthM:.25,runnerHalfDepthM:.2,stepUpM:.45,movingFactor:.5,movingWindowM:60,types:{O1:{bottomM:0,topM:1,depthM:.4},O2:{bottomM:1.1,topM:3.5,depthM:.4},O3:{bottomM:.9,topM:1.2,depthM:.3},O4:{bottomM:0,topM:3.5,depthM:1.2},O5:{bottomM:0,topM:2.8,depthM:12},O6:{bottomM:0,topM:2.8,depthM:12},O7:{bottomM:0,topM:2.8,depthM:6}}},a={reactionSec:.45,stumbleWindowSec:5,bannerSec:2.5},o={items:{headStart:120,booster:80,sneakers:90,crate:600},upgradeSteps:[200,400,700,1e3,1600,2400],runners:{meera:0,kabir:1500,anaya:4e3,gopal:8e3,zoya:15e3},boards:[{id:`mango`,name:`Mango Glide`,price:0,body:`#ffc83d`,stripe:`#ee5a36`,perk:`none`},{id:`peacock`,name:`Peacock`,price:1e3,body:`#0f8a6b`,stripe:`#2cf2e0`,perk:`doubleHop`},{id:`marigold`,name:`Marigold`,price:3e3,body:`#ff9a1f`,stripe:`#fff4d6`,perk:`superHop`},{id:`midnight`,name:`Midnight Rail`,price:7e3,body:`#2a1457`,stripe:`#9b7bff`,perk:`tailwind`}],crate:{odds:{chillar:60,headStart:18,booster:12,token:8,board:2},chillar:[200,300,500,800],allBoardsChillar:3e3},revive:{startTokens:3,firstCost:1,countdownSec:5,safeSec:2,minDistanceM:100},hunt:{words:[`STRATOS`,`CHAI`,`GULLY`,`MONSOON`,`SAMOSA`,`EXPRESS`,`BAZAAR`,`RAILWAY`,`CRICKET`,`MUMBAI`,`FESTIVAL`,`LASSI`,`TRAMWAY`,`JALEBI`,`CHENNAI`,`DIWALI`,`KOLKATA`,`PAKORA`,`STATION`,`DELHI`,`HOLI`,`MARIGOLD`,`PLATFORM`,`CHARMINAR`,`KULFI`],everyM:300},streak:{cycle:7,crateDay:5,chillarPerDay:100,forgivenDays:1},rivals:[[`Rocket Ravi`,98200],[`Dash Dina`,48600],[`Swift Sam`,24800],[`Jumpy Jai`,12500],[`Neon Nia`,6200],[`Glide Gita`,2500],[`Quick Qasim`,1200],[`Steady Sana`,600],[`Tiny Tara`,250]]},s={baseMultiplier:1,crashDelaySec:.9,shakeSec:.35,shakeM:.12},c={startMps:12,maxMps:30,rampSec:180,debugStepsMps:[0,12,20,30]},l={default:`candy-circuit`,styles:[{id:`candy-circuit`,name:`Candy Circuit`,preview:`option-A-candy-circuit.html`,palette:{Brand:`#6B3FD4`,Deep:`#3B1C8C`,Mango:`#FFC83D`,Coral:`#FF6B4A`,Teal:`#5AD1C0`,Sky:`#2FB8E6`},sky:[`#2FB8E6`,`#CFF4FF`],fog:`#CFF4FF`,deck:`#EDE7FF`,laneRail:`#B9A6F2`,edgeRail:`#6B3FD4`,obstacleO1:`#FFC83D`,hud:{panel:`#3B1C8C`,button:`#6B3FD4`,text:`#FFFFFF`,accent:`#FFC83D`,textOnAccent:`#2A1457`,cornerRadius:24},fonts:[`Baloo 2`,`Nunito`]},{id:`neon-monsoon`,name:`Neon Monsoon`,preview:`option-B-neon-monsoon.html`,palette:{Brand:`#9B4DFF`,Night:`#0B0A2A`,Cyan:`#2CF2E0`,Magenta:`#FF4FD8`,Amber:`#FFB020`,Dusk:`#5B2A7A`},sky:[`#0B0A2A`,`#5B2A7A`],fog:`#5B2A7A`,deck:`#1B1A3D`,laneRail:`#2CF2E0`,edgeRail:`#FF4FD8`,obstacleO1:`#FFB020`,hud:{panel:`#17102E`,button:`#9B4DFF`,text:`#FFFFFF`,accent:`#2CF2E0`,textOnAccent:`#0B0A2A`,cornerRadius:4},fonts:[`Chakra Petch`,`Inter`]},{id:`sunrise-jaali`,name:`Sunrise Jaali`,preview:`option-C-sunrise-jaali.html`,palette:{Brand:`#6B3FD4`,Aubergine:`#4A2358`,Marigold:`#F2B233`,Terracotta:`#C4573F`,Peacock:`#0F7C86`,Cream:`#FFE3B0`},sky:[`#F2845C`,`#FFE3B0`],fog:`#FFE3B0`,deck:`#FBEBD2`,laneRail:`#D9A066`,edgeRail:`#0F7C86`,obstacleO1:`#6B3FD4`,hud:{panel:`#4A2358`,button:`#6B3FD4`,text:`#FFF6E8`,accent:`#F2B233`,textOnAccent:`#33163F`,cornerRadius:14},fonts:[`Teko`,`Mukta`]}]},u=`run-over-sting`,d=2e4,f={cutoff:1200,level:.7};function p(e,t){switch(e){case`running`:case`tutorial`:return{track:t,level:1,cutoff:d};case`paused`:return{track:t,level:.35,cutoff:900};case`revive`:return{track:t,level:.35,cutoff:d};case`results`:return{track:t,level:.4,cutoff:d};default:return{track:`home`,level:1,cutoff:d}}}var m=e=>({track:e.track,level:e.level*f.level,cutoff:Math.min(e.cutoff,f.cutoff)});function h(e,t,n,r){return e.track===t.track?.3:r===`results`?.6:n===`running`&&r===`running`?2:.8}function g(e){"@babel/helpers - typeof";return g=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},g(e)}function _(e,t){if(g(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(g(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function v(e){var t=_(e,`string`);return g(t)==`symbol`?t:t+``}function y(e,t,n){return(t=v(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var b=.708,x=.25,S=()=>document.createElement(`audio`).canPlayType(`audio/ogg; codecs=vorbis`)?`ogg`:`mp3`,C=class{constructor(e,t){y(this,`ctx`,void 0),y(this,`out`,void 0),y(this,`buffers`,new Map),y(this,`pending`,new Map),y(this,`failed`,new Set),y(this,`scene`,void 0),y(this,`filter`,void 0),y(this,`duck`,void 0),y(this,`ext`,S()),y(this,`current`,null),y(this,`wanted`,null),y(this,`stingSource`,null),y(this,`token`,0),this.ctx=e,this.out=t,this.scene=e.createGain(),this.filter=e.createBiquadFilter(),this.filter.type=`lowpass`,this.filter.frequency.value=d,this.duck=e.createGain(),this.scene.connect(this.filter).connect(this.duck).connect(t)}get track(){return this.current?.id??null}set(e,t){let n=this.ctx.currentTime;if(this.scene.gain.cancelScheduledValues(n),this.scene.gain.setValueAtTime(this.scene.gain.value,n),this.scene.gain.linearRampToValueAtTime(e.level,n+Math.max(t,.01)),this.filter.frequency.cancelScheduledValues(n),this.filter.frequency.setValueAtTime(this.filter.frequency.value,n),this.filter.frequency.exponentialRampToValueAtTime(e.cutoff,n+Math.max(t,.01)),this.current?.id===e.track){this.wanted=e.track;return}this.wanted=e.track;let r=++this.token;this.load(e.track).then(n=>{n&&r===this.token&&this.start(e.track,n,t)})}preload(e){this.load(e)}silence(e=.3){this.token++,this.wanted=null,this.fadeOut(e),this.buffers.clear(),this.pending.clear()}duckForEffect(){if(!this.current)return;let e=this.ctx.currentTime;this.duck.gain.cancelScheduledValues(e),this.duck.gain.setTargetAtTime(b,e,.01),this.duck.gain.setTargetAtTime(1,e+x,.08)}async sting(){let e=this.token,t=await this.load(u);if(!t||e!==this.token)return 0;this.stopSting();let n=this.ctx.createBufferSource();n.buffer=t;let r=this.ctx.createGain();return n.connect(r).connect(this.out),n.start(),n.onended=()=>{r.disconnect(),this.stingSource===n&&(this.stingSource=null)},this.stingSource=n,t.duration}stopSting(){try{this.stingSource?.stop()}catch{}this.stingSource=null}start(e,t,n){let r=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=t,i.loop=!0;let a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(1,r+Math.max(n,.05)),i.connect(a).connect(this.scene),i.start(r),this.fadeOut(n),this.current={id:e,source:i,gain:a};for(let t of[...this.buffers.keys()])t!==e&&t!==this.wanted&&this.buffers.delete(t)}fadeOut(e){let t=this.current;if(this.current=null,!t)return;let n=this.ctx.currentTime;t.gain.gain.cancelScheduledValues(n),t.gain.gain.setValueAtTime(t.gain.gain.value,n),t.gain.gain.linearRampToValueAtTime(0,n+Math.max(e,.02)),t.source.stop(n+Math.max(e,.02)+.05),t.source.onended=()=>t.gain.disconnect()}load(e){let t=this.buffers.get(e);if(t)return Promise.resolve(t);if(this.failed.has(e))return Promise.resolve(null);let n=this.pending.get(e);return n||(n=fetch(`./music/${e}.${this.ext}`).then(e=>{if(!e.ok)throw Error(`${e.status}`);return e.arrayBuffer()}).then(e=>this.ctx.decodeAudioData(e)).then(t=>(this.buffers.set(e,t),t)).catch(t=>(this.failed.add(e),console.warn(`Music file ${e} did not load:`,t),null)).finally(()=>this.pending.delete(e)),this.pending.set(e,n)),n}};function w(e){let t=e.createBuffer(1,e.sampleRate,e.sampleRate),n=t.getChannelData(0),r=22222;for(let e=0;e<n.length;e++)r=r*16807%0x7fffffff,n[e]=r/0x7fffffff*2-1;return t}function T(e,t,n,r,i){let a=e.ctx.createGain();return a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(n,t+r),a.gain.exponentialRampToValueAtTime(1e-4,t+Math.max(i,r+.01)),a.connect(e.out),a}function E(e,t,n){let r=e.ctx.createOscillator();r.type=n.type??`sine`,r.frequency.setValueAtTime(n.from,t),n.to&&r.frequency.exponentialRampToValueAtTime(n.to,t+(n.glide??n.length));let i=T(e,t,n.level,n.attack??.005,n.length);if(n.soft){let t=e.ctx.createBiquadFilter();t.type=`lowpass`,t.frequency.value=n.soft,r.connect(t).connect(i)}else r.connect(i);if(n.vibrato){let i=e.ctx.createOscillator(),a=e.ctx.createGain();i.frequency.value=n.vibrato,a.gain.value=n.from*.012,i.connect(a).connect(r.frequency),i.start(t),i.stop(t+n.length+.02)}r.start(t),r.stop(t+n.length+.02)}function D(e,t,n){let r=e.ctx.createBufferSource();r.buffer=e.noise,r.loop=!0;let i=e.ctx.createBiquadFilter();i.type=n.kind??`bandpass`,i.frequency.setValueAtTime(n.from,t),n.to&&i.frequency.exponentialRampToValueAtTime(n.to,t+n.length),i.Q.value=n.q??1,r.connect(i).connect(T(e,t,n.level,n.attack??.005,n.length)),r.start(t,t*7.31%.9),r.stop(t+n.length+.02)}var O=e=>440*2**((e-69)/12),k=(e,t,n,r,i,a)=>n.forEach((n,o)=>{E(e,t+o*r,{from:O(n),length:i,level:a}),E(e,t+o*r,{from:O(n)*2.76,length:i*.35,level:a*.2})}),A={jump:(e,t)=>{D(e,t,{from:500,to:2600,q:1.2,length:.25,level:.6,attack:.04}),E(e,t,{from:260,to:520,length:.18,level:.07})},land:(e,t)=>{E(e,t,{from:150,to:60,length:.15,level:.3}),D(e,t,{kind:`lowpass`,from:500,length:.1,level:.12})},slide:(e,t)=>D(e,t,{from:1800,to:700,q:1.2,length:.4,level:.5,attack:.05}),lane:(e,t)=>D(e,t,{from:900,to:2200,q:1.2,length:.15,level:.55,attack:.04}),coin:(e,t,n)=>{let r=84+Math.min(n,12);for(let[n,i]of[[0,0],[.03,7],[.055,12]])E(e,t+n,{type:`triangle`,from:O(r+i),length:.09,level:.09}),D(e,t+n,{kind:`highpass`,from:6e3,length:.03,level:.05})},token:(e,t)=>{k(e,t,[72,76,79],.07,.5,.12),E(e,t,{from:O(60),length:.6,level:.1}),E(e,t,{from:O(60)*2.4,length:.4,level:.04})},nice:(e,t)=>k(e,t,[88,93],.09,.4,.07),stationBell:(e,t)=>{for(let n of[0,.22])E(e,t+n,{from:880,length:.25,level:.12}),E(e,t+n,{from:880*2.76,length:.1,level:.04})},letter:(e,t)=>k(e,t,[79,86],.12,.35,.14),powerup:(e,t)=>{[64,68,71,76,80,83].forEach((n,r)=>E(e,t+r*.07,{type:`triangle`,from:O(n),length:.28,level:.09})),D(e,t,{kind:`highpass`,from:3e3,to:8e3,length:.7,level:.05,attack:.3})},powerupEnd:(e,t)=>{E(e,t,{type:`triangle`,from:O(76),length:.14,level:.1}),E(e,t+.13,{type:`triangle`,from:O(69),length:.17,level:.1})},boardOn:(e,t)=>{E(e,t,{type:`sawtooth`,from:70,to:190,length:.5,level:.14,attack:.15,soft:600}),D(e,t,{from:300,to:1400,q:4,length:.5,level:.08,attack:.2})},boardBreak:(e,t)=>{D(e,t,{from:1400,q:1.5,length:.12,level:.3}),E(e,t,{type:`square`,from:220,to:80,length:.14,level:.1,soft:900}),k(e,t+.12,[81,88],.08,.35,.09)},stumble:(e,t)=>{E(e,t,{from:420,to:130,length:.22,level:.3}),E(e,t+.12,{type:`triangle`,from:160,to:300,length:.18,level:.14})},crash:(e,t)=>{E(e,t,{from:130,to:45,length:.45,level:.4}),D(e,t,{kind:`lowpass`,from:900,to:200,length:.35,level:.18}),E(e,t+.3,{type:`triangle`,from:520,to:180,length:.5,level:.1,vibrato:14})},whistle:(e,t)=>{for(let[n,r]of[[0,.18],[.24,.36]])E(e,t+n,{from:2200,to:2350,glide:.06,length:r,level:.11,attack:.02,vibrato:28})},trainHorn:(e,t)=>{for(let[n,r,i]of[[0,58,.35],[.4,54,.5]])for(let a of[0,4])E(e,t+n,{type:`sawtooth`,from:O(r+a),length:i,level:.07,attack:.04,soft:1100})},autoHorn:(e,t)=>{for(let n of[0,.13])E(e,t+n,{type:`square`,from:620,length:.1,level:.025,soft:1500})},button:(e,t)=>E(e,t,{type:`triangle`,from:700,to:500,length:.08,level:.12}),crateOpen:(e,t)=>{for(let n=0;n<16;n++)D(e,t+n*.05,{from:220,q:1.2,length:.06,level:.07+n*.008});k(e,t+.85,[76,79,83,88],.06,.35,.1)},highScore:(e,t)=>{for(let[n,r,i]of[[0,72,.18],[.2,76,.18],[.4,79,.18],[.6,84,.6],[1.25,79,.18],[1.45,84,.55]])E(e,t+n,{type:`triangle`,from:O(r),length:i,level:.13}),E(e,t+n,{type:`sawtooth`,from:O(r-12),length:i,level:.04,soft:1400})},revive:(e,t)=>{E(e,t,{type:`sawtooth`,from:130,to:520,length:1,level:.1,attack:.6,soft:1600}),E(e,t,{from:260,to:1040,length:1,level:.1,attack:.6}),k(e,t+.75,[84],0,.25,.1)},sneakerSpring:(e,t)=>{E(e,t,{type:`triangle`,from:220,to:880,length:.22,level:.16,vibrato:10}),D(e,t,{kind:`highpass`,from:3e3,to:6e3,length:.18,level:.1,attack:.02})},lassiSip:(e,t)=>{E(e,t,{type:`sine`,from:500,to:260,length:.12,level:.12}),E(e,t+.14,{type:`sine`,from:560,to:300,length:.12,level:.1}),D(e,t,{kind:`bandpass`,from:1800,to:900,q:2,length:.26,level:.06,attack:.02})},diyaShield:(e,t)=>{k(e,t,[72,79,84],.09,.6,.1),D(e,t,{kind:`highpass`,from:2500,to:5e3,length:.35,level:.06,attack:.04})},badgePickup:(e,t)=>{k(e,t,[84,91,96],.07,.35,.12)},giftOpen:(e,t)=>{k(e,t,[79,84,88,91,96],.06,.45,.1),D(e,t,{kind:`highpass`,from:5e3,length:.3,level:.08,attack:.02})},wheels:(e,t)=>{D(e,t,{from:320,to:460,q:3,length:.4,level:.16,attack:.1}),E(e,t,{type:`triangle`,from:95,to:110,length:.4,level:.05,attack:.1})},clatter:(e,t)=>{for(let n of[0,.05,.11,.2])E(e,t+n,{type:`square`,from:1100-n*2e3,to:300,length:.05,level:.1,soft:2200}),D(e,t+n,{kind:`highpass`,from:4e3,length:.04,level:.1})}},j={master:.8,sfx:.8},ee=class{constructor(){y(this,`ctx`,null),y(this,`effects`,null),y(this,`bus`,null),y(this,`player`,null),y(this,`scene`,{track:`home`,level:1,cutoff:d}),y(this,`tunnel`,!1),y(this,`musicOn`,!0),y(this,`sfxOn`,!0),y(this,`musicVolume`,.7),y(this,`hidden`,!1),y(this,`ending`,0),y(this,`played`,[])}unlock(){if(this.ctx)!this.hidden&&this.ctx.state===`suspended`&&this.ctx.resume();else try{let e=new AudioContext,t=e.createGain();t.gain.value=j.master;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,t.connect(n).connect(e.destination);let r=e.createGain();r.gain.value=j.sfx,r.connect(t),this.bus=e.createGain(),this.bus.gain.value=this.musicVolume,this.bus.connect(t),this.effects={ctx:e,out:r,noise:w(e)},this.player=new C(e,this.bus),this.ctx=e,e.resume(),this.apply(.8)}catch{this.ctx=null}}setOptions(e,t,n=this.musicVolume){let r=this.musicOn;this.musicOn=e,this.sfxOn=t,this.musicVolume=n,this.bus&&this.ctx&&this.bus.gain.setTargetAtTime(n,this.ctx.currentTime,.05),e!==r&&this.apply(.3)}play(e,t=0){this.ctx&&this.sfxOn&&!this.hidden&&this.ctx.state===`running`&&(this.played.push(e),this.played.length>60&&this.played.shift(),A[e](this.effects,this.ctx.currentTime+.01,t),this.musicOn&&this.player?.duckForEffect())}setScene(e,t){this.ending++,this.player?.stopSting(),this.scene=e,this.apply(t)}preload(e){this.musicOn&&this.player?.preload(e)}runOver(e){let t=++this.ending;this.scene=e,this.player&&this.musicOn&&(this.player.set({track:this.player.track??e.track,level:0,cutoff:d},.4),this.player.sting().then(e=>{window.setTimeout(()=>{t===this.ending&&this.apply(1)},Math.max(e-.4,0)*1e3)}))}setTunnel(e){e!==this.tunnel&&(this.tunnel=e,this.apply(.5))}setHidden(e){this.hidden=e,this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}get state(){let e=this.target();return{unlocked:this.ctx!==null,running:this.ctx?.state===`running`,track:this.player?.track??null,tunnel:this.tunnel,level:e.level,cutoff:e.cutoff}}target(){return this.tunnel?m(this.scene):this.scene}apply(e){this.player&&(this.musicOn?this.player.set(this.target(),e):this.player.silence(.3))}},M={_note:`Automatic quality drop. Frames are timed while running; if a stretch is slow the game lowers quality one step, for this visit only.`,warmupSec:3,windowSec:2,slowFrameMs:28,slowShare:.4,windowsInRow:2},N={magnetSec:10,jetpackSec:8,sneakersSec:10,doubleSec:10,upgradeMax:6,upgradeSec:1,boardSec:30,boardsPerRun:3,safeAfterBreakSec:1,clearAheadSec:1.2,sneakersApexM:4.5,sneakersGiftHeightM:1.1,sneakersMaxHangExtraSec:.6,sneakersFadeSec:2,rollerSec:12,rollerLaneChangeSec:.12,rollerRollSec:1.4,rollerFadeSec:2,flightHeightM:5,flightRiseSec:.35,headStartToM:200,headStartMps:60,scoreBoosterTo:5,startChoiceSec:4,pickupEveryM:[250,420],perks:{none:{name:`No perk`,text:`Absorbs one crash`},doubleHop:{name:`Double Hop`,text:`One extra jump in the air`},superHop:{name:`Super Hop`,text:`Jump 1.5 times higher`,jumpMult:1.5},tailwind:{name:`Tailwind`,text:`+10% speed, for more distance`,speedMult:1.1}}},te=o.boards.map(e=>e.id),ne=e=>o.boards[te.indexOf(e)],re=e=>e<N.upgradeMax?o.upgradeSteps[e]??null:null,ie=class{constructor(e,t){y(this,`save`,void 0),y(this,`economy`,void 0),this.save=e,this.economy=t}balance(){return this.economy.balance()}buyItem(e){return this.economy.spend(o.items[e],e)?(this.save.update(t=>void(e===`headStart`?t.headStarts++:e===`booster`?t.boosters++:t.sneakers++)),!0):!1}buyUpgrade(e){let t=re(this.save.data.upgrades[e]);return t===null||!this.economy.spend(t,`upgrade:${e}`)?!1:(this.save.update(t=>void t.upgrades[e]++),!0)}useRunner(e){if(!this.save.data.runners.includes(e)){if(!this.economy.spend(o.runners[e],`runner:${e}`))return!1;this.save.update(t=>void t.runners.push(e))}return this.save.update(t=>void(t.runner=e)),!0}useBoard(e){if(!this.save.data.boards.includes(e)){if(!this.economy.spend(ne(e).price,`board:${e}`))return!1;this.save.update(t=>void t.boards.push(e))}return this.save.update(t=>void(t.board=e)),!0}openDailyGift(e=Math.random){return this.save.data.giftWaiting?(this.save.update(e=>void(e.giftWaiting=!1)),this.give(this.draw(e),`daily-gift`)):null}openCrate(e=Math.random){if(this.save.data.crates>0)this.save.update(e=>void e.crates--);else if(!this.economy.spend(o.items.crate,`crate`))return null;return this.give(this.draw(e),`crate`)}give(e,t){return e.kind===`chillar`?this.economy.earn(e.amount,t):this.save.update(t=>{e.kind===`headStart`?t.headStarts++:e.kind===`booster`?t.boosters++:e.kind===`token`?t.tokens++:t.boards.push(e.board)}),e}draw(e){let t=e()*100,n=Object.entries(o.crate.odds).find(([,e])=>(t-=e)<0)?.[0]??`chillar`,r=o.crate.chillar;if(n===`chillar`)return{kind:n,amount:r[Math.floor(e()*r.length)]};if(n!==`board`)return{kind:n};let i=te.filter(e=>!this.save.data.boards.includes(e));return i.length===0?{kind:`chillar`,amount:o.crate.allBoardsChillar}:{kind:n,board:i[Math.floor(e()*i.length)]}}},ae=1/60,oe=.25,P=e=>Math.round(e*60),se=class{constructor(){y(this,`acc`,0)}advance(e,t){for(this.acc+=Math.min(Math.max(e,0),oe);this.acc>=.016666665666666667;)t(),this.acc-=ae;return Math.max(0,this.acc/ae)}reset(){this.acc=0}},ce=()=>({magnet:0,jetpack:0,sneakers:0,roller:0,double:0});function le(e,t){let n=Math.min(Math.max(Math.floor(t[e]),0),N.upgradeMax);return{magnet:N.magnetSec,jetpack:N.jetpackSec,sneakers:N.sneakersSec,roller:N.rollerSec,double:N.doubleSec}[e]+n*N.upgradeSec}var ue=()=>({magnet:0,sneakers:0,roller:0,double:0,board:0,boost:0,shower:0,safe:0,slow:0}),de=class{constructor(){y(this,`left`,ue()),y(this,`total`,ue()),y(this,`boosterPlus`,0)}reset(){this.left=ue(),this.total=ue(),this.boosterPlus=0}start(e,t){this.left[e]=this.total[e]=P(t)}stop(e){this.left[e]=0}step(){for(let e in this.left)this.left[e]>0&&this.left[e]--}on(e){return this.left[e]>0}secondsLeft(e){return this.left[e]/P(1)}fraction(e){return this.total[e]===0?0:this.left[e]/this.total[e]}multiplier(e){return(e+this.boosterPlus)*(this.on(`double`)?2:1)*(this.on(`boost`)?t.boost.score:1)}},fe={heightM:1.7,hitboxes:{standingHeightM:1.7,slidingHeightM:.8},abilities:`identical for all runners`,rig:[{part:`Head`,primitive:`smooth mesh with face`,sizeM:`0.23 x 0.29 x 0.24`,position:`y 1.55`},{part:`Neck`,primitive:`tapered tube`,sizeM:`0.12 dia x 0.08`,position:`y 1.34`},{part:`Torso`,primitive:`smooth skinned mesh`,sizeM:`shoulders 0.50 men / 0.39 women, waist 0.30 x 0.55 x 0.22`,position:`y 1.04`},{part:`Upper arm (2)`,primitive:`tapered tube`,sizeM:`0.14 to 0.11 dia x 0.25`,position:`shoulders x ±0.19, y 1.22`},{part:`Forearm and hand (2)`,primitive:`tapered tube with hand`,sizeM:`0.11 to 0.08 dia x 0.30`,position:`elbows`},{part:`Thigh (2)`,primitive:`tapered tube`,sizeM:`0.18 to 0.13 dia x 0.38`,position:`hips x ±0.10, y 0.78`},{part:`Shin (2)`,primitive:`tapered tube`,sizeM:`0.13 to 0.09 dia x 0.36`,position:`knees, y 0.42`},{part:`Shoe (2)`,primitive:`rounded sneaker mesh`,sizeM:`0.20 x 0.12 x 0.28`,position:`feet, y 0.06`},{part:`Pack`,primitive:`rounded mesh`,sizeM:`0.32 x 0.42 x 0.18`,position:`upper back`}],runners:[{id:`meera`,name:`Meera`,role:`Sky courier, the starting hero`,silhouetteCue:`Peaked cap and square parcel pack`,priceCoins:0,sheet:`character-meera.html`,colors:{jacket:`#6D3FD9`,jacket2:`#FF6B4A`,pants:`#242A52`,skin:`#C68A63`,hair:`#2A1712`,cap:`#FFC83D`,pack:`#FF6B4A`,pack2:`#BF5142`,shoe:`#FFFFFF`,accent:`#FF6B4A`}},{id:`kabir`,name:`Kabir`,role:`Night-shift rider`,silhouetteCue:`Headphones round the neck and tall swept hair`,priceCoins:5e3,sheet:`character-kabir.html`,colors:{jacket:`#E9E7F2`,jacket2:`#8B46E8`,pants:`#2A2E4E`,skin:`#BB7D55`,hair:`#17111A`,cap:`#23C9BC`,pack:`#6C2FC4`,pack2:`#55269A`,shoe:`#F4F4FA`,accent:`#23C9BC`}},{id:`anaya`,name:`Anaya`,role:`Old-city messenger`,silhouetteCue:`Long braid and flying scarf`,priceCoins:12e3,sheet:`character-anaya.html`,colors:{jacket:`#0E7C86`,jacket2:`#F2B233`,pants:`#4E2060`,skin:`#B5754F`,hair:`#1F100C`,cap:`#F29A2E`,pack:`#6B3FD4`,pack2:`#5532A6`,shoe:`#E9C27A`,accent:`#C4573F`}},{id:`gopal`,name:`Gopal`,role:`Veteran tiffin carrier`,silhouetteCue:`White cap, silver beard and tiffin stack`,priceCoins:2e4,sheet:`character-gopal.html`,colors:{jacket:`#F4EEDF`,jacket2:`#A8462F`,pants:`#33405E`,skin:`#A86C47`,hair:`#C9C5C0`,cap:`#FBFAF5`,pack:`#BCC7D8`,pack2:`#8F93A8`,shoe:`#6E3620`,accent:`#E7B85A`}},{id:`zoya`,name:`Zoya`,role:`Rooftop flower runner`,silhouetteCue:`Short bob, headband and flower pack`,priceCoins:35e3,sheet:`character-zoya.html`,colors:{jacket:`#EE4D77`,jacket2:`#FFE0E8`,pants:`#17555D`,skin:`#D79B73`,hair:`#4C1B2C`,cap:`#2FC9A0`,pack:`#2FA06F`,pack2:`#29775D`,shoe:`#FFE16B`,accent:`#FFFFFF`}}],chaser:{id:`veer`,name:`Marshal Veer`,type:`human on hoverboard`,riderHeightM:1.75,boardM:[.9,.4],hoverM:.3,sheet:`character-chaser-marshal.html`,colors:{uniform:`#25406E`,vest:`#FF8A2A`,stripes:`#FFE16B`,cap:`#1A2B4E`,skin:`#B47650`,hair:`#21140F`,board:`#6B3FD4`,glow:`#2CF2E0`}},animations:[{name:`Idle`,note:`1.6 s loop`},{name:`Run 1 contact`,note:`run cycle`},{name:`Run 2 down`,note:`0.5 s loop`},{name:`Run 3 pass`,note:`at start speed`},{name:`Run 4 flight`,note:`faster later`},{name:`Jump`,note:`apex 1.8 m`},{name:`Fall`,note:`until landing`},{name:`Slide`,note:`0.6 s, under 0.8 m`},{name:`Lane lean left`,note:`0.15 s`},{name:`Lane lean right`,note:`0.15 s`},{name:`Stumble`,note:`0.4 s`},{name:`Crash`,note:`comic sit, stars`},{name:`Board ride`,note:`30 s`},{name:`Celebrate`,note:`1.2 s loop`}]},pe,me,he,ge,_e,ve,ye,be,xe,Se=`attached`,Ce=1e3,F=1001,we=1002,Te=1003,Ee=1004,I=1005,De=1006,L=1007,Oe=1008,ke=1009,R=1010,Ae=1011,je=1012,Me=1013,Ne=1014,Pe=1015,Fe=1016,Ie=1017,Le=1018,Re=1020,ze=35902,Be=35899,Ve=1021,He=1022,Ue=1023,We=1026,Ge=1027,Ke=1028,qe=1029,Je=1030,Ye=1031,Xe=1033,Ze=33776,Qe=33777,$e=33778,et=33779,tt=35840,nt=35841,rt=35842,it=35843,at=36196,ot=37492,st=37496,ct=37488,lt=37489,ut=37490,dt=37491,ft=37808,pt=37809,mt=37810,ht=37811,gt=37812,_t=37813,vt=37814,yt=37815,bt=37816,xt=37817,St=37818,Ct=37819,wt=37820,Tt=37821,Et=36492,Dt=36494,Ot=36495,kt=36283,At=36284,jt=36285,Mt=36286,Nt=2300,Pt=2301,Ft=2302,It=2303,Lt=2400,Rt=2401,zt=2402,Bt=3200,Vt=`srgb`,Ht=`srgb-linear`,Ut=`linear`,Wt=`srgb`,Gt=7680,Kt=35044,qt=2e3;function Jt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Yt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Zt(){let e=Xt(`canvas`);return e.style.display=`block`,e}var Qt={};function $t(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function en(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tn(...e){let t=e.join(` `);t in Qt||(Qt[t]=!0,z(...e))}function nn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var rn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=1234567,cn=Math.PI/180,ln=180/Math.PI;function un(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function dn(e,t,n){return Math.max(t,Math.min(n,e))}function fn(e,t){return(e%t+t)%t}function pn(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function mn(e,t,n){return e===t?0:(n-e)/(t-e)}function hn(e,t,n){return(1-n)*e+n*t}function gn(e,t,n,r){return hn(e,t,1-Math.exp(-n*r))}function _n(e,t=1){return t-Math.abs(fn(e,t*2)-t)}function vn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function yn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function bn(e,t){return e+Math.floor(Math.random()*(t-e+1))}function xn(e,t){return e+Math.random()*(t-e)}function Sn(e){return e*(.5-Math.random())}function Cn(e){e!==void 0&&(sn=e);let t=sn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wn(e){return e*cn}function Tn(e){return e*ln}function En(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Dn(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function On(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function kn(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function An(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jn(e,t){if(t.constructor===Float32Array)return e;let n=An(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Mn(e,t){if(t.constructor===Float32Array)return e;let n=An(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Nn={DEG2RAD:cn,RAD2DEG:ln,generateUUID:un,clamp:dn,euclideanModulo:fn,mapLinear:pn,inverseLerp:mn,lerp:hn,damp:gn,pingpong:_n,smoothstep:vn,smootherstep:yn,randInt:bn,randFloat:xn,randFloatSpread:Sn,seededRandom:Cn,degToRad:wn,radToDeg:Tn,isPowerOfTwo:En,ceilPowerOfTwo:Dn,floorPowerOfTwo:On,setQuaternionFromProperEuler:kn,normalize:Mn,denormalize:jn};ye=Symbol.iterator;var V=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[ye](){yield this.x,yield this.y}};pe=V,pe.prototype.isVector2=!0;var Pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};be=Symbol.iterator;var H=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(In.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(In.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this.z=dn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this.z=dn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fn.copy(this).projectOnVector(e),this.sub(Fn)}reflect(e){return this.sub(Fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[be](){yield this.x,yield this.y,yield this.z}};me=H,me.prototype.isVector3=!0;var Fn=new H,In=new Pn,U=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ln.makeScale(e,t)),this}rotate(e){return tn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ln.makeRotation(-e)),this}translate(e,t){return tn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ln.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};he=U,he.prototype.isMatrix3=!0;var Ln=new U,Rn=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zn=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bn(){let e={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Hn(e.r),e.g=Hn(e.g),e.b=Hn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Un(e.r),e.g=Un(e.g),e.b=Un(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ut:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ht]:{primaries:t,whitePoint:r,transfer:Ut,toXYZ:Rn,fromXYZ:zn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:t,whitePoint:r,transfer:Wt,toXYZ:Rn,fromXYZ:zn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),e}var Vn=Bn();function Hn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Un(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Wn,Gn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wn===void 0&&(Wn=Xt(`canvas`)),Wn.width=e.width,Wn.height=e.height;let t=Wn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Hn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Hn(t[e]/255)*255):t[e]=Hn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Kn=0,qn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kn++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Jn(r[t].image)):e.push(Jn(r[t]))}else e=Jn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Jn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Gn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Yn=0,Xn=new H,Zn=class e extends an{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=F,i=F,a=De,o=Oe,s=Ue,c=ke,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yn++}),this.uuid=un(),this.name=``,this.source=new qn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xn).x}get height(){return this.source.getSize(Xn).y}get depth(){return this.source.getSize(Xn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ce:e.x-=Math.floor(e.x);break;case F:e.x=e.x<0?0:1;break;case we:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ce:e.y-=Math.floor(e.y);break;case F:e.y=e.y<0?0:1;break;case we:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null,Zn.DEFAULT_MAPPING=300,Zn.DEFAULT_ANISOTROPY=1,xe=Symbol.iterator;var Qn=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dn(this.x,e.x,t.x),this.y=dn(this.y,e.y,t.y),this.z=dn(this.z,e.z,t.z),this.w=dn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dn(this.x,e,t),this.y=dn(this.y,e,t),this.z=dn(this.z,e,t),this.w=dn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[xe](){yield this.x,yield this.y,yield this.z,yield this.w}};ge=Qn,ge.prototype.isVector4=!0;var $n=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qn(0,0,e,t),this.scissorTest=!1,this.viewport=new Qn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Zn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new qn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},er=class extends $n{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends Zn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Te,this.minFilter=Te,this.wrapR=F,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nr=class extends Zn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Te,this.minFilter=Te,this.wrapR=F,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rr.setFromMatrixColumn(e,0).length(),i=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ar,e,or)}lookAt(e,t,n){let r=this.elements;return lr.subVectors(e,t),lr.lengthSq()===0&&(lr.z=1),lr.normalize(),sr.crossVectors(n,lr),sr.lengthSq()===0&&(Math.abs(n.z)===1?lr.x+=1e-4:lr.z+=1e-4,lr.normalize(),sr.crossVectors(n,lr)),sr.normalize(),cr.crossVectors(lr,sr),r[0]=sr.x,r[4]=cr.x,r[8]=lr.x,r[1]=sr.y,r[5]=cr.y,r[9]=lr.y,r[2]=sr.z,r[6]=cr.z,r[10]=lr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=rr.set(r[0],r[1],r[2]).length(),o=rr.set(r[4],r[5],r[6]).length(),s=rr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ir.copy(this);let c=1/a,l=1/o,u=1/s;return ir.elements[0]*=c,ir.elements[1]*=c,ir.elements[2]*=c,ir.elements[4]*=l,ir.elements[5]*=l,ir.elements[6]*=l,ir.elements[8]*=u,ir.elements[9]*=u,ir.elements[10]*=u,t.setFromRotationMatrix(ir),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=qt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=qt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};_e=W,_e.prototype.isMatrix4=!0;var rr=new H,ir=new W,ar=new H(0,0,0),or=new H(1,1,1),sr=new H,cr=new H,lr=new H,ur=new W,dr=new Pn,fr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-dn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(dn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ur.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ur,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dr.setFromEuler(this),this.setFromQuaternion(dr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fr.DEFAULT_ORDER=`XYZ`;var pr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mr=0,hr=new H,gr=new Pn,_r=new W,vr=new H,yr=new H,br=new H,xr=new Pn,Sr=new H(1,0,0),Cr=new H(0,1,0),wr=new H(0,0,1),Tr={type:`added`},Er={type:`removed`},Dr={type:`childadded`,child:null},Or={type:`childremoved`,child:null},kr=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=un(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new fr,r=new Pn,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new U}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Sr,e)}rotateY(e){return this.rotateOnAxis(Cr,e)}rotateZ(e){return this.rotateOnAxis(wr,e)}translateOnAxis(e,t){return hr.copy(e).applyQuaternion(this.quaternion),this.position.add(hr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sr,e)}translateY(e){return this.translateOnAxis(Cr,e)}translateZ(e){return this.translateOnAxis(wr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vr.copy(e):vr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(yr,vr,this.up):_r.lookAt(vr,yr,this.up),this.quaternion.setFromRotationMatrix(_r),r&&(_r.extractRotation(r.matrixWorld),gr.setFromRotationMatrix(_r),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tr),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Er),Or.child=e,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_r.multiply(e.parent.matrixWorld)),e.applyMatrix4(_r),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tr),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,br),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,xr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};kr.DEFAULT_UP=new H(0,1,0),kr.DEFAULT_MATRIX_AUTO_UPDATE=!0,kr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ar=class extends kr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},jr={type:`move`},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ar,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ar,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ar,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ar;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Pr={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Ir(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Vn.workingColorSpace){if(e=fn(e,1),t=dn(t,0,1),n=dn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ir(i,r,e+1/3),this.g=Ir(i,r,e),this.b=Ir(i,r,e-1/3)}return Vn.colorSpaceToWorking(this,r),this}setStyle(e,t=Vt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Nr[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Vn.workingToColorSpace(Lr.copy(this),e),Math.round(dn(Lr.r*255,0,255))*65536+Math.round(dn(Lr.g*255,0,255))*256+Math.round(dn(Lr.b*255,0,255))}getHexString(e=Vt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vn.workingColorSpace){Vn.workingToColorSpace(Lr.copy(this),t);let n=Lr.r,r=Lr.g,i=Lr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Vn.workingColorSpace){return Vn.workingToColorSpace(Lr.copy(this),t),e.r=Lr.r,e.g=Lr.g,e.b=Lr.b,e}getStyle(e=Vt){Vn.workingToColorSpace(Lr.copy(this),e);let t=Lr.r,n=Lr.g,r=Lr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL(Fr);let n=hn(Pr.h,Fr.h,t),r=hn(Pr.s,Fr.s,t),i=hn(Pr.l,Fr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lr=new G;G.NAMES=Nr;var Rr=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zr=class extends kr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fr,this.environmentIntensity=1,this.environmentRotation=new fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Br=new H,Vr=new H,Hr=new H,Ur=new H,Wr=new H,Gr=new H,Kr=new H,qr=new H,Jr=new H,Yr=new H,Xr=new Qn,Zr=new Qn,Qr=new Qn,$r=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Br.subVectors(e,t),r.cross(Br);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Br.subVectors(r,t),Vr.subVectors(n,t),Hr.subVectors(e,t);let a=Br.dot(Br),o=Br.dot(Vr),s=Br.dot(Hr),c=Vr.dot(Vr),l=Vr.dot(Hr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ur)!==null&&Ur.x>=0&&Ur.y>=0&&Ur.x+Ur.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ur)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ur.x),s.addScaledVector(a,Ur.y),s.addScaledVector(o,Ur.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Xr.setScalar(0),Zr.setScalar(0),Qr.setScalar(0),Xr.fromBufferAttribute(e,t),Zr.fromBufferAttribute(e,n),Qr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Xr,i.x),a.addScaledVector(Zr,i.y),a.addScaledVector(Qr,i.z),a}static isFrontFacing(e,t,n,r){return Br.subVectors(n,t),Vr.subVectors(e,t),Br.cross(Vr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Br.subVectors(this.c,this.b),Vr.subVectors(this.a,this.b),Br.cross(Vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Wr.subVectors(r,n),Gr.subVectors(i,n),qr.subVectors(e,n);let s=Wr.dot(qr),c=Gr.dot(qr);if(s<=0&&c<=0)return t.copy(n);Jr.subVectors(e,r);let l=Wr.dot(Jr),u=Gr.dot(Jr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Wr,a);Yr.subVectors(e,i);let f=Wr.dot(Yr),p=Gr.dot(Yr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Gr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Kr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Kr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Wr,a).addScaledVector(Gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ei=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ni):ni.fromBufferAttribute(r,t),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ri.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ri.copy(e.boundingBox)),ri.applyMatrix4(e.matrixWorld),this.union(ri)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ui),di.subVectors(this.max,ui),ii.subVectors(e.a,ui),ai.subVectors(e.b,ui),oi.subVectors(e.c,ui),si.subVectors(ai,ii),ci.subVectors(oi,ai),li.subVectors(ii,oi);let t=[0,-si.z,si.y,0,-ci.z,ci.y,0,-li.z,li.y,si.z,0,-si.x,ci.z,0,-ci.x,li.z,0,-li.x,-si.y,si.x,0,-ci.y,ci.x,0,-li.y,li.x,0];return!mi(t,ii,ai,oi,di)||(t=[1,0,0,0,1,0,0,0,1],!mi(t,ii,ai,oi,di))?!1:(fi.crossVectors(si,ci),t=[fi.x,fi.y,fi.z],mi(t,ii,ai,oi,di))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new H,new H,new H,new H,new H,new H,new H,new H],ni=new H,ri=new ei,ii=new H,ai=new H,oi=new H,si=new H,ci=new H,li=new H,ui=new H,di=new H,fi=new H,pi=new H;function mi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pi.fromArray(e,a);let o=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),s=t.dot(pi),c=n.dot(pi),l=r.dot(pi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hi=new H,gi=new V,_i=0,vi=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_i++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Kt,this.updateRanges=[],this.gpuType=Pe,this.version=0,this._normalizationScale=e===void 0?void 0:An(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gi.fromBufferAttribute(this,t),gi.applyMatrix3(e),this.setXY(t,gi.x,gi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix3(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?jn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Mn(e,this.array):Math.round(e*t)}},yi=class extends vi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bi=class extends vi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends vi{constructor(e,t,n){super(new Float32Array(e),t,n)}},xi=new ei,Si=new H,Ci=new H,wi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?xi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Si.subVectors(e,this.center);let t=Si.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Si,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ci.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Si.copy(e.center).add(Ci)),this.expandByPoint(Si.copy(e.center).sub(Ci))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ti=0,Ei=new W,Di=new kr,Oi=new H,ki=new ei,Ai=new ei,ji=new H,Mi=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ti++}),this.uuid=un(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Jt(e)?bi:yi)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return Di.lookAt(e),Di.updateMatrix(),this.applyMatrix4(Di.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ki.setFromBufferAttribute(n),this.morphTargetsRelative?(ji.addVectors(this.boundingBox.min,ki.min),this.boundingBox.expandByPoint(ji),ji.addVectors(this.boundingBox.max,ki.max),this.boundingBox.expandByPoint(ji)):(this.boundingBox.expandByPoint(ki.min),this.boundingBox.expandByPoint(ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(ki.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ai.setFromBufferAttribute(n),this.morphTargetsRelative?(ji.addVectors(ki.min,Ai.min),ki.expandByPoint(ji),ji.addVectors(ki.max,Ai.max),ki.expandByPoint(ji)):(ki.expandByPoint(Ai.min),ki.expandByPoint(Ai.max))}ki.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ji.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ji));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ji.fromBufferAttribute(a,t),o&&(Oi.fromBufferAttribute(e,t),ji.add(Oi)),r=Math.max(r,n.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ji.fromBufferAttribute(e,t),ji.normalize(),e.setXYZ(t,ji.x,ji.y,ji.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vi(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ni=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Kt,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pi(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=un()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Fi=new H,Ii=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:An(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fi.fromBufferAttribute(this,t),Fi.applyMatrix4(e),this.setXYZ(t,Fi.x,Fi.y,Fi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fi.fromBufferAttribute(this,t),Fi.applyNormalMatrix(e),this.setXYZ(t,Fi.x,Fi.y,Fi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fi.fromBufferAttribute(this,t),Fi.transformDirection(e),this.setXYZ(t,Fi.x,Fi.y,Fi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){$t(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new vi(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$t(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?jn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Mn(e,this.data.array):Math.round(e*t)}},Li=new H,Ri=new H,zi=new U,Bi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Li.subVectors(n,t).cross(Ri.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Li),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zi.getNormalMatrix(e),r=this.coplanarPoint(Li).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vi=0,Hi=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vi++}),this.uuid=un(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gt,this.stencilZFail=Gt,this.stencilZPass=Gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Bi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ui=class extends Hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wi,Gi=new H,Ki=new H,qi=new H,Ji=new V,Yi=new V,Xi=new W,Zi=new H,Qi=new H,$i=new H,ea=new V,ta=new V,na=new V,ra=class extends kr{constructor(e=new Ui){if(super(),this.isSprite=!0,this.type=`Sprite`,Wi===void 0){Wi=new Mi;let e=new Ni(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute(`position`,new Ii(e,3,0,!1)),Wi.setAttribute(`uv`,new Ii(e,2,3,!1))}this.geometry=Wi,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ki.setFromMatrixScale(this.matrixWorld),Xi.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-qi.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ia(Zi.set(-.5,-.5,0),qi,a,Ki,r,i),ia(Qi.set(.5,-.5,0),qi,a,Ki,r,i),ia($i.set(.5,.5,0),qi,a,Ki,r,i),ea.set(0,0),ta.set(1,0),na.set(1,1);let o=e.ray.intersectTriangle(Zi,Qi,$i,!1,Gi);if(o===null&&(ia(Qi.set(-.5,.5,0),qi,a,Ki,r,i),ta.set(0,1),o=e.ray.intersectTriangle(Zi,$i,Qi,!1,Gi),o===null))return;let s=e.ray.origin.distanceTo(Gi);s<e.near||s>e.far||t.push({distance:s,point:Gi.clone(),uv:$r.getInterpolation(Gi,Zi,Qi,$i,ea,ta,na,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ia(e,t,n,r,i,a){Ji.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Yi.copy(Ji):(Yi.x=a*Ji.x-i*Ji.y,Yi.y=i*Ji.x+a*Ji.y),e.copy(t),e.x+=Yi.x,e.y+=Yi.y,e.applyMatrix4(Xi)}var aa=new H,oa=new H,sa=new H,ca=new H,la=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,aa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=aa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(aa.copy(this.origin).addScaledVector(this.direction,t),aa.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){oa.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),ca.copy(this.origin).sub(oa);let i=e.distanceTo(t)*.5,a=-this.direction.dot(sa),o=ca.dot(this.direction),s=-ca.dot(sa),c=ca.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oa).addScaledVector(sa,d),f}intersectSphere(e,t){if(e.radius<0)return null;aa.subVectors(e.center,this.origin);let n=aa.dot(this.direction),r=aa.dot(aa)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,aa)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,ie=E-te*D,ae=O-N*A,oe=k-te*A,P=j-N*M,se=ee-te*M,ce=P*oe-se*ae,le=re*se-ie*P,ue=ae*ie-oe*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=ne*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ua=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},da=new W,fa=new la,pa=new wi,ma=new H,ha=new H,ga=new H,_a=new H,va=new H,ya=new H,ba=new H,xa=new H,q=class extends kr{constructor(e=new Mi,t=new ua){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ya.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(va.fromBufferAttribute(s,e),a?ya.addScaledVector(va,r):ya.addScaledVector(va.sub(t),r))}t.add(ya)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(i),fa.copy(e.ray).recast(e.near),pa.containsPoint(fa.origin)===!1&&(fa.intersectSphere(pa,ma)===null||fa.origin.distanceToSquared(ma)>(e.far-e.near)**2)||(da.copy(i).invert(),fa.copy(e.ray).applyMatrix4(da),(n.boundingBox===null||fa.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,fa)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ca(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ca(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ca(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ca(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Sa(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;xa.copy(s),xa.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(xa);return l<n.near||l>n.far?null:{distance:l,point:xa.clone(),object:e}}function Ca(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ha),e.getVertexPosition(c,ga),e.getVertexPosition(l,_a);let u=Sa(e,t,n,r,ha,ga,_a,ba);if(u){let e=new H;$r.getBarycoord(ba,ha,ga,_a,e),i&&(u.uv=$r.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=$r.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=$r.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};$r.getNormal(ha,ga,_a,t.normal),u.face=t,u.barycoord=e}return u}var wa=new Qn,Ta=new Qn,Ea=new Qn,Da=new Qn,Oa=new W,ka=new H,Aa=new wi,ja=new W,Ma=new la,Na=class extends q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=Se,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ka),this.boundingBox.expandByPoint(ka)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wi),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ka),this.boundingSphere.expandByPoint(ka)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(r),e.ray.intersectsSphere(Aa)!==!1&&(ja.copy(r).invert(),Ma.copy(e.ray).applyMatrix4(ja),(this.boundingBox===null||Ma.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ma)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ta.fromBufferAttribute(r.attributes.skinIndex,e),Ea.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(wa.copy(t),t.set(0,0,0,0)):(wa.set(t.x,t.y,t.z,1),t.set(0,0,0)),wa.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ea.getComponent(e);if(r!==0){let i=Ta.getComponent(e);Oa.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Da.copy(wa).applyMatrix4(Oa),r)}}return t.isVector4&&(t.w=wa.w),t.applyMatrix4(this.bindMatrixInverse)}},Pa=class extends kr{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Fa=class extends Zn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Te,l=Te,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ia=new W,La=new W,Ra=class e{constructor(e=[],t=[]){this.uuid=un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:La;Ia.multiplyMatrices(i,t[r]),Ia.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fa(t,e,e,Ue,Pe);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new Pa),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},za=class extends vi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ba=new W,Va=new W,Ha=[],Ua=new ei,Wa=new W,Ga=new q,Ka=new wi,qa=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new za(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Wa)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ba),Ua.copy(e.boundingBox).applyMatrix4(Ba),this.boundingBox.union(Ua)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ba),Ka.copy(e.boundingSphere).applyMatrix4(Ba),this.boundingSphere.union(Ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(n),e.ray.intersectsSphere(Ka)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ba),Va.multiplyMatrices(n,Ba),Ga.matrixWorld=Va,Ga.raycast(e,Ha);for(let e=0,n=Ha.length;e<n;e++){let n=Ha[e];n.instanceId=i,n.object=this,t.push(n)}Ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(r*this.count),r,this.count,Ke,Pe));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ja=new wi,Ya=new V(.5,.5),Xa=new H,Za=class{constructor(e=new Bi,t=new Bi,n=new Bi,r=new Bi,i=new Bi,a=new Bi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ja.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ja.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ja)}intersectsSprite(e){return Ja.center.set(0,0,0),Ja.radius=.7071067811865476+Ya.distanceTo(e.center),Ja.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ja)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Xa.x=r.normal.x>0?e.max.x:e.min.x,Xa.y=r.normal.y>0?e.max.y:e.min.y,Xa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qa=new W,$a=class e{constructor(){this.coordinateSystem=qt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Qa.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Za),n[e].setFromProjectionMatrix(Qa,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Za),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},eo=class extends Zn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},to=class extends Zn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},no=class extends Zn{constructor(e,t,n=Ne,r,i,a,o=Te,s=Te,c,l=We,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ro=class extends no{constructor(e,t=Ne,n=301,r,i,a=Te,o=Te,s,c=We){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},io=class extends Zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ao=class e extends Mi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},oo=class e extends Mi{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},so=class e extends Mi{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},co=class e extends so{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lo=class e extends Mi{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},uo=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(dn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(dn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function fo(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var po=new H,mo=new H,ho=new fo,go=new fo,_o=new fo,vo=class extends uo{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(mo.subVectors(r[0],r[1]).add(r[0]),c=mo);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(po.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=po),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ho.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),go.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),_o.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ho.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),go.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),_o.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ho.calc(s),go.calc(s),_o.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},yo=class e extends lo{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},bo=class e extends Mi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xo=class e extends Mi{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},So=class e extends Mi{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Co=class e extends Mi{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},wo=class e extends Mi{constructor(e=1,t=.4,n=64,r=8,i=2,a=3){super(),this.type=`TorusKnotGeometry`,this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:i,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],s=[],c=[],l=[],u=new H,d=new H,f=new H,p=new H,m=new H,h=new H,g=new H;for(let o=0;o<=n;++o){let v=o/n*i*Math.PI*2;_(v,i,a,e,f),_(v+.01,i,a,e,p),h.subVectors(p,f),g.addVectors(p,f),m.crossVectors(h,g),g.crossVectors(m,h),m.normalize(),g.normalize();for(let e=0;e<=r;++e){let i=e/r*Math.PI*2,a=-t*Math.cos(i),p=t*Math.sin(i);u.x=f.x+(a*g.x+p*m.x),u.y=f.y+(a*g.y+p*m.y),u.z=f.z+(a*g.z+p*m.z),s.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(o/n),l.push(e/r)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,s=(r+1)*(e-1)+t;o.push(n,i,s),o.push(i,a,s)}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2));function _(e,t,n,r,i){let a=Math.cos(e),o=Math.sin(e),s=n/t*e,c=Math.cos(s);i.x=r*(2+c)*.5*a,i.y=r*(2+c)*o*.5,i.z=r*Math.sin(s)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};function To(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Do(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Do(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Eo(e){let t={};for(let n=0;n<e.length;n++){let r=To(e[n]);for(let e in r)t[e]=r[e]}return t}function Do(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Oo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ko(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vn.workingColorSpace}var Ao={clone:To,merge:Eo},jo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,No=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jo,this.fragmentShader=Mo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=Oo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Qn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Po=class extends No{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Fo=class extends Hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Io=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Bt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lo=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ro(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function zo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Bo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Vo=class extends Bo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lt,endingEnd:Lt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rt:i=e,o=2*t-n;break;case zt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Rt:a=e,s=2*n-t;break;case zt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ho=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Uo=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wo=class extends Bo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=qo(n,t,g,y,r);i[p]=Go(x,o,_,b,m)}return i}};function Go(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ko(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function qo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Go(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ko(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Jo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),zo(e.settings)&&(n.settings={inTangents:Ro(e.settings.inTangents,Array),outTangents:Ro(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Nt:t=this.InterpolantFactoryMethodDiscrete;break;case Pt:t=this.InterpolantFactoryMethodLinear;break;case Ft:t=this.InterpolantFactoryMethodSmooth;break;case It:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nt;case this.InterpolantFactoryMethodLinear:return Pt;case this.InterpolantFactoryMethodSmooth:return Ft;case this.InterpolantFactoryMethodBezier:return It}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;zo(this.settings)&&(Yo(this.settings.inTangents,e),Yo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;zo(this.settings)&&(Xo(this.settings.inTangents,e),Xo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Yt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,zo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Yo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Xo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Jo.prototype.ValueTypeName=``,Jo.prototype.TimeBufferType=Float32Array,Jo.prototype.ValueBufferType=Float32Array,Jo.prototype.DefaultInterpolation=Pt;var Zo=class extends Jo{constructor(e,t,n){super(e,t,n)}};Zo.prototype.ValueTypeName=`bool`,Zo.prototype.ValueBufferType=Array,Zo.prototype.DefaultInterpolation=Nt,Zo.prototype.InterpolantFactoryMethodLinear=void 0,Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}};Qo.prototype.ValueTypeName=`color`;var $o=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}};$o.prototype.ValueTypeName=`number`;var es=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ts=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new es(this.times,this.values,this.getValueSize(),e)}};ts.prototype.ValueTypeName=`quaternion`,ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Jo{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName=`string`,ns.prototype.ValueBufferType=Array,ns.prototype.DefaultInterpolation=Nt,ns.prototype.InterpolantFactoryMethodLinear=void 0,ns.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}};rs.prototype.ValueTypeName=`vector`;var is=class extends kr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},as=class extends is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(kr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},os=new W,ss=new H,cs=new H,ls=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=ke,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new Qn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ss.setFromMatrixPosition(e.matrixWorld),t.position.copy(ss),cs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){os.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(os,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(os)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},us=new H,ds=new Pn,fs=new H,ps=class extends kr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(us,ds,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(us,ds,fs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(us,ds,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(us,ds,fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new H,hs=new V,gs=new V,_s=class extends ps{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ln*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ln*2*Math.atan(Math.tan(cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,hs,gs),t.subVectors(gs,hs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vs=class extends ps{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ys=class extends ls{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(kr.DEFAULT_UP),this.updateMatrix(),this.target=new kr,this.shadow=new ys}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xs=class extends is{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Ss=-90,Cs=1,ws=class extends kr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _s(Ss,Cs,e,t);r.layers=this.layers,this.add(r);let i=new _s(Ss,Cs,e,t);i.layers=this.layers,this.add(i);let a=new _s(Ss,Cs,e,t);a.layers=this.layers,this.add(a);let o=new _s(Ss,Cs,e,t);o.layers=this.layers,this.add(o);let s=new _s(Ss,Cs,e,t);s.layers=this.layers,this.add(s);let c=new _s(Ss,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ts=class extends _s{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Es=`\\[\\]\\.:\\/`,Ds=RegExp(`[\\[\\]\\.:\\/]`,`g`),Os=`[^\\[\\]\\.:\\/]`,ks=`[^`+Es.replace(`\\.`,``)+`]`,As=`((?:WC+[\\/:])*)`.replace(`WC`,Os),js=`(WCOD+)?`.replace(`WCOD`,ks),Ms=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Os),Ns=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Os),Ps=RegExp(`^`+As+js+Ms+Ns+`$`),Fs=[`material`,`materials`,`bones`,`map`],Is=class{constructor(e,t,n){let r=n||Ls.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ls=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ds,``)}static parseTrackName(e){let t=Ps.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Fs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ls.Composite=Is,Ls.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ls.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ls.prototype.GetterByBindingType=[Ls.prototype._getValue_direct,Ls.prototype._getValue_array,Ls.prototype._getValue_arrayElement,Ls.prototype._getValue_toArray],Ls.prototype.SetterByBindingTypeAndVersioning=[[Ls.prototype._setValue_direct,Ls.prototype._setValue_direct_setNeedsUpdate,Ls.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ls.prototype._setValue_array,Ls.prototype._setValue_array_setNeedsUpdate,Ls.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ls.prototype._setValue_arrayElement,Ls.prototype._setValue_arrayElement_setNeedsUpdate,Ls.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ls.prototype._setValue_fromArray,Ls.prototype._setValue_fromArray_setNeedsUpdate,Ls.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],ve=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},ve.prototype.isMatrix2=!0;function Rs(e,t,n,r){let i=zs(r);switch(n){case Ve:return e*t;case Ke:case qe:return e*t/i.components*i.byteLength;case Je:case Ye:return e*t*2/i.components*i.byteLength;case He:return e*t*3/i.components*i.byteLength;case Ue:case Xe:return e*t*4/i.components*i.byteLength;case Ze:case Qe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case $e:case et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nt:case it:return Math.max(e,16)*Math.max(t,8)/4;case tt:case rt:return Math.max(e,8)*Math.max(t,8)/2;case at:case ot:case ct:case lt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case st:case ut:case dt:case ft:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ht:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case gt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _t:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case St:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ct:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Et:case Dt:case Ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case kt:case At:return Math.ceil(e/4)*Math.ceil(t/4)*8;case jt:case Mt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function zs(e){switch(e){case ke:case R:return{byteLength:1,components:1};case je:case Ae:case Fe:return{byteLength:2,components:1};case Ie:case Le:return{byteLength:2,components:4};case Ne:case Me:case Pe:return{byteLength:4,components:1};case ze:case Be:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Bs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Vs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Y={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Hs={basic:{uniforms:Eo([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:Eo([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:Eo([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:Eo([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:Eo([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new G(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:Eo([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:Eo([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:Eo([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:Eo([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:Eo([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:Eo([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:Eo([Y.common,Y.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:Eo([Y.lights,Y.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};Hs.physical={uniforms:Eo([Hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var Us={r:0,b:0,g:0},Ws=new W,Gs=new U;Gs.set(-1,0,0,0,1,0,0,0,1);function Ks(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new ao(1,1,1),new No({name:`BackgroundCubeMaterial`,uniforms:To(Hs.backgroundCube.uniforms),vertexShader:Hs.backgroundCube.vertexShader,fragmentShader:Hs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ws.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gs),l.material.toneMapped=Vn.getTransfer(i.colorSpace)!==Wt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new bo(2,2),new No({name:`BackgroundMaterial`,uniforms:To(Hs.background.uniforms),vertexShader:Hs.background.vertexShader,fragmentShader:Hs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Vn.getTransfer(i.colorSpace)!==Wt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Us,ko(e)),n.buffers.color.setClear(Us.r,Us.g,Us.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function qs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Js(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ys(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Xs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Bi,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Zs=class extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new eo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ao(5,5,5),i=new No({name:`CubemapFromEquirect`,uniforms:To(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=De),new ws(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Qs=256,$s=3,ec=20,tc=256,nc=16,rc=3,ic=new H,ac=new G,oc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ws(1,10,null),this._boxMesh=new q(new ao(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ic}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ac));let h=new ws(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qs,On(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Qs:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sc(e,!1,!1),n=Math.log2(e)-$s;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lc(),this._integrationMaterial=uc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/nc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-rc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(tc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function sc(e,t,n){return new Zs(e,{minFilter:Oe,generateMipmaps:t,type:Fe,colorSpace:Ht,depthBuffer:n})}function cc(e,t,n){return new No({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function lc(){return cc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uc(){return cc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dc(){return cc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ec}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function fc(){return cc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pc(){return cc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Zs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new oc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new oc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function hc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?bi:yi)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function _c(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function yc(e,t,n){let r=new WeakMap,i=new Qn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new tr(h,p,m,u);g.type=Pe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function bc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var xc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sc(e,t,n,r,i,a){let o=new er(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Mi;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new vs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new er(t,n,{type:Fe,depthBuffer:!1,stencilBuffer:!1}),c=new er(t,n,{type:Fe,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new no(t,n),a===!0&&(l.format=Ge,l.type=Re)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Vn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Cc=new Zn,wc=new no(1,1),Tc=new ro(1),Ec=new tr,Dc=new nr,Oc=new eo,kc=[],Ac=[],jc=new Float32Array(16),Mc=new Float32Array(9),Nc=new Float32Array(4);function Pc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=kc[i];if(a===void 0&&(a=new Float32Array(i),kc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Fc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ic(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Lc(e,t){let n=Ac[t];n===void 0&&(n=new Int32Array(t),Ac[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Rc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fc(n,t))return;e.uniform2fv(this.addr,t),Ic(n,t)}}function Bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Fc(n,t))return;e.uniform3fv(this.addr,t),Ic(n,t)}}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fc(n,t))return;e.uniform4fv(this.addr,t),Ic(n,t)}}function Hc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ic(n,t)}else{if(Fc(n,r))return;Nc.set(r),e.uniformMatrix2fv(this.addr,!1,Nc),Ic(n,r)}}function Uc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ic(n,t)}else{if(Fc(n,r))return;Mc.set(r),e.uniformMatrix3fv(this.addr,!1,Mc),Ic(n,r)}}function Wc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ic(n,t)}else{if(Fc(n,r))return;jc.set(r),e.uniformMatrix4fv(this.addr,!1,jc),Ic(n,r)}}function Gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fc(n,t))return;e.uniform2iv(this.addr,t),Ic(n,t)}}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fc(n,t))return;e.uniform3iv(this.addr,t),Ic(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fc(n,t))return;e.uniform4iv(this.addr,t),Ic(n,t)}}function Yc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fc(n,t))return;e.uniform2uiv(this.addr,t),Ic(n,t)}}function Zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fc(n,t))return;e.uniform3uiv(this.addr,t),Ic(n,t)}}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fc(n,t))return;e.uniform4uiv(this.addr,t),Ic(n,t)}}function $c(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function el(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?$c(wc):Cc,n.setTexture2D(t||a,i)}function tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Dc,i)}function nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?$c(Tc):Oc,n.setTextureCube(t||a,i)}function rl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ec,i)}function il(e){switch(e){case 5126:return Rc;case 35664:return zc;case 35665:return Bc;case 35666:return Vc;case 35674:return Hc;case 35675:return Uc;case 35676:return Wc;case 5124:case 35670:return Gc;case 35667:case 35671:return Kc;case 35668:case 35672:return qc;case 35669:case 35673:return Jc;case 5125:return Yc;case 36294:return Xc;case 36295:return Zc;case 36296:return Qc;case 35678:case 36198:case 36298:case 36306:case 35682:return el;case 35679:case 36299:case 36307:return tl;case 35680:case 36300:case 36308:case 36293:return nl;case 36289:case 36303:case 36311:case 36292:return rl}}function al(e,t){e.uniform1fv(this.addr,t)}function ol(e,t){let n=Pc(t,this.size,2);e.uniform2fv(this.addr,n)}function sl(e,t){let n=Pc(t,this.size,3);e.uniform3fv(this.addr,n)}function cl(e,t){let n=Pc(t,this.size,4);e.uniform4fv(this.addr,n)}function ll(e,t){let n=Pc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ul(e,t){let n=Pc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dl(e,t){let n=Pc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fl(e,t){e.uniform1iv(this.addr,t)}function pl(e,t){e.uniform2iv(this.addr,t)}function ml(e,t){e.uniform3iv(this.addr,t)}function hl(e,t){e.uniform4iv(this.addr,t)}function gl(e,t){e.uniform1uiv(this.addr,t)}function _l(e,t){e.uniform2uiv(this.addr,t)}function vl(e,t){e.uniform3uiv(this.addr,t)}function yl(e,t){e.uniform4uiv(this.addr,t)}function bl(e,t,n){let r=this.cache,i=t.length,a=Lc(n,i);Fc(r,a)||(e.uniform1iv(this.addr,a),Ic(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?$c(wc):Cc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function xl(e,t,n){let r=this.cache,i=t.length,a=Lc(n,i);Fc(r,a)||(e.uniform1iv(this.addr,a),Ic(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Dc,a[e])}function Sl(e,t,n){let r=this.cache,i=t.length,a=Lc(n,i);Fc(r,a)||(e.uniform1iv(this.addr,a),Ic(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?$c(Tc):Oc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Cl(e,t,n){let r=this.cache,i=t.length,a=Lc(n,i);Fc(r,a)||(e.uniform1iv(this.addr,a),Ic(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ec,a[e])}function wl(e){switch(e){case 5126:return al;case 35664:return ol;case 35665:return sl;case 35666:return cl;case 35674:return ll;case 35675:return ul;case 35676:return dl;case 5124:case 35670:return fl;case 35667:case 35671:return pl;case 35668:case 35672:return ml;case 35669:case 35673:return hl;case 5125:return gl;case 36294:return _l;case 36295:return vl;case 36296:return yl;case 35678:case 36198:case 36298:case 36306:case 35682:return bl;case 35679:case 36299:case 36307:return xl;case 35680:case 36300:case 36308:case 36293:return Sl;case 36289:case 36303:case 36311:case 36292:return Cl}}var Tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=il(t.type)}},El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wl(t.type)}},Dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function kl(e,t){e.seq.push(t),e.map[t.id]=t}function Al(e,t,n){let r=e.name,i=r.length;for(Ol.lastIndex=0;;){let a=Ol.exec(r),o=Ol.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){kl(n,l===void 0?new Tl(s,e,t):new El(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Dl(s),kl(n,e)),n=e}}}var jl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Al(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ml(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Nl=37297,Pl=0;function Fl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Il=new U;function Ll(e){Vn._getMatrix(Il,Vn.workingColorSpace,e);let t=`mat3( ${Il.elements.map(e=>e.toFixed(4))} )`;switch(Vn.getTransfer(e)){case Ut:return[t,`LinearTransferOETF`];case Wt:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Rl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Fl(e.getShaderSource(t),r)}return i}function zl(e,t){let n=Ll(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Bl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Vl(e,t){let n=Bl[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Hl=new H;function Ul(){return Vn.getLuminanceCoefficients(Hl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Hl.x.toFixed(4)}, ${Hl.y.toFixed(4)}, ${Hl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Wl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ql).join(`
`)}function Gl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Kl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ql(e){return e!==``}function Jl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(e){return e.replace(Xl,Ql)}function Ql(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Zl(n)}var $l=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(e){return e.replace($l,tu)}function tu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ru={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function iu(e){return ru[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var au={302:`ENVMAP_MODE_REFRACTION`};function ou(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:au[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var su={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function cu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:su[e.combine]||`ENVMAP_BLENDING_NONE`}function lu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=iu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ou(n),d=cu(n),f=Wl(n),p=Gl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ql).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ql).join(`
`),g.length>0&&(g+=`
`)):(h=[nu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ql).join(`
`),g=[nu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:Vl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,zl(`linearToOutputTexel`,n.outputColorSpace),Ul(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ql).join(`
`)),o=Zl(o),o=Jl(o,n),o=Yl(o,n),s=Zl(s),s=Jl(s,n),s=Yl(s,n),o=eu(o),s=eu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Ml(i,i.VERTEX_SHADER,v),x=Ml(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Rl(i,b,`vertex`),n=Rl(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new jl(i,m),w=Kl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Nl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Pl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var uu=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fu(e),t.set(e,n)),n}},fu=class{constructor(e){this.id=uu++,this.code=e,this.usedTimes=0}};function pu(e){return e===1030||e===37490||e===36285}function mu(e,t,n,r,i,a){let o=new pr,s=new du,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Hs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,te=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,F=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,Ee=_e&&!!i.sheenRoughnessMap,I=!!i.specularMap,De=!!i.specularColorMap,L=!!i.specularIntensityMap,Oe=ve&&!!i.transmissionMap,ke=ve&&!!i.thicknessMap,R=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Fe=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:te,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Fe.length-1:null,envMapSize:re?Fe[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:P,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&pu(i.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:F,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:I,specularColorMap:De,specularIntensityMap:L,transmission:ve,transmissionMap:Oe,thicknessMap:ke,gradientMap:R,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Me,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:F&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:I&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(P||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&Vn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Vn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Hs[t];n=Ao.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new lu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function hu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function gu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _u(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||gu),r.length>1&&r.sort(t||_u),i.length>1&&i.sort(t||_u)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function yu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new vu,e.set(t,[i])):n>=r.length?(i=new vu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function bu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function xu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Su=0;function Cu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function wu(e){let t=new bu,n=xu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new W,o=new W;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Cu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Su++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Tu(e){let t=new wu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Eu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Tu(e),t.set(n,[a])):r>=i.length?(a=new Tu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Du=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ou=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ku=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Au=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],ju=new W,Mu=new H,Nu=new H;function Pu(e,t,n){let r=new Za,i=new V,a=new V,o=new Qn,s=new Io,c=new Lo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new No({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Du,fragmentShader:Ou}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Mi;m.setAttribute(`position`,new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new er(i.x,i.y,{format:Je,type:Fe,minFilter:De,magFilter:De,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new no(i.x,i.y,Pe),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=We,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Te,d.map.depthTexture.magFilter=Te}else l.isPointLight?(d.map=new Zs(i.x),d.map.depthTexture=new ro(i.x,Ne)):(d.map=new er(i.x,i.y),d.map.depthTexture=new no(i.x,i.y,Ne)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=We,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=De,d.map.depthTexture.magFilter=De):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Te,d.map.depthTexture.magFilter=Te);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Mu.setFromMatrixPosition(l.matrixWorld),e.position.copy(Mu),Nu.copy(e.position),Nu.add(ku[t]),e.up.copy(Au[t]),e.lookAt(Nu),e.updateMatrixWorld(),n.makeTranslation(-Mu.x,-Mu.y,-Mu.z),ju.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ju,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new er(i.x,i.y,{format:Je,type:Fe}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Fu(e,t){function n(){let t=!1,n=new Qn,r=null,i=new Qn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Qn().fromArray(ie),P=new Qn().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),le(e.CULL_FACE),ge(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(M&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function F(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function I(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function R(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Fe(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:F,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ae,texImage3D:je,pixelStorei:Ne,getParameter:Me,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:ke,texStorage3D:R,texSubImage2D:I,texSubImage3D:De,compressedTexSubImage2D:L,compressedTexSubImage3D:Oe,scissor:Pe,viewport:Fe,reset:Re}}function Iu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Xt(`canvas`)}function v(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ut:Vn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&ye(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[Ce]:e.REPEAT,[F]:e.CLAMP_TO_EDGE,[we]:e.MIRRORED_REPEAT},ae={[Te]:e.NEAREST,[Ee]:e.NEAREST_MIPMAP_NEAREST,[I]:e.NEAREST_MIPMAP_LINEAR,[De]:e.LINEAR,[L]:e.LINEAR_MIPMAP_NEAREST,[Oe]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function P(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ue(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Vn.getPrimaries(Vn.workingColorSpace),r=o.colorSpace===``?null:Vn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=be(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);P(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Ge,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&le(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Rs(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Rs(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=xe(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=xe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,o,s){if(o.image.length!==6)return;let c=se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Vn.getPrimaries(Vn.workingColorSpace),r=o.colorSpace===``?null:Vn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);P(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Ge,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,_e(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=_e(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ge=[];function _e(e){return Math.min(i.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Vn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ve(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),P(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),P(c,a),fe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),P(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ge.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ge.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ve,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Lu(e,t){function n(n,r=``){let i,a=Vn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ru=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new No({vertexShader:Ru,fragmentShader:zu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new bo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Bu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new _s;T.viewport=new Qn;let E=new _s;E.viewport=new Qn;let D=[T,E],O=new Ts,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Mr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Mr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Mr,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ge:We,a=_.stencil?Re:Ne);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new er(d.textureWidth,d.textureHeight,{format:Ue,type:ke,depthTexture:new no(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new er(f.framebufferWidth,f.framebufferHeight,{format:Ue,type:ke,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ln*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new _s,o.layers.enable(n),o.viewport=new Qn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new io,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new Bs;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},Hu=new W,Uu=new U;Uu.set(-1,0,0,0,1,0,0,0,1);function Wu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ko(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Hu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Uu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Gu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ku=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qu=null;function Ju(){return qu===null&&(qu=new Fa(Ku,16,16,Je,Fe),qu.name=`DFG_LUT`,qu.minFilter=De,qu.magFilter=De,qu.wrapS=F,qu.wrapT=F,qu.generateMipmaps=!1,qu.needsUpdate=!0),qu}var Yu=class{constructor(e={}){let{canvas:t=Zt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ke}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Xe,Ye,qe]),g=new Set([ke,Ne,je,Re,Ie,Le]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Vt;let j=0,ee=0,M=null,N=-1,te=null,ne=new Qn,re=new Qn,ie=null,ae=new G(0),oe=0,P=t.width,se=t.height,ce=1,le=null,ue=null,de=new Qn(0,0,P,se),fe=new Qn(0,0,P,se),pe=!1,me=new Za,he=new $a,ge=!1,_e=!1,ve=new W,ye=new H,be=new Qn,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?ce:1}let F=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,I,De,L,R,Ae,Me,Pe,ze,Be,Ve,He,Ue,We,Ge,Ke,Je,Ze,Qe,$e,et,tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,it,!1),t.addEventListener(`webglcontextrestored`,at,!1),t.addEventListener(`webglcontextcreationerror`,ot,!1),F===null){let t=`webgl2`;if(F=we(t,e),F===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nt()}catch(e){throw t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),B(`WebGLRenderer: `+e.message),e}function nt(){Te=new hc(F),Te.init(),$e=new Lu(F,Te),Ee=new Ys(F,Te,e,$e),I=new Fu(F,Te),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),De=new vc(F),L=new hu,R=new Iu(F,Te,I,L,Ee,$e,De),Ae=new mc(T),Me=new Vs(F),et=new qs(F,Me),Pe=new gc(F,Me,De,et),ze=new bc(F,Pe,Me,et,De),Je=new yc(F,Ee,R),We=new Xs(L),Be=new mu(T,Ae,Te,Ee,et,We),Ve=new Wu(T,L),He=new yu,Ue=new Eu(Te),Ke=new Ks(T,Ae,I,ze,p,s),Ge=new Pu(T,ze,Ee),tt=new Gu(F,De,Ee,I),Ze=new Js(F,Te,De),Qe=new _c(F,Te,De),De.programs=Be.programs,T.capabilities=Ee,T.extensions=Te,T.properties=L,T.renderLists=He,T.shadowMap=Ge,T.state=I,T.info=De}m!==1009&&(w=new Sc(m,t.width,t.height,o,r,i));let rt=new Vu(T,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(P,se,!1))},this.getSize=function(e){return e.set(P,se)},this.setSize=function(e,n,r=!0){rt.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(P=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(P*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){P=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),I.viewport(ne.copy(de).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.scissor(re.copy(fe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){I.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Ke.getClearColor(),r=Ke.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),Ke.dispose(),He.dispose(),Ue.dispose(),R.dispose(),L.dispose(),Ae.dispose(),ze.dispose(),Pe.dispose(),et.dispose(),tt.dispose(),Be.dispose(),rt.dispose(),rt.removeEventListener(`sessionstart`,pt),rt.removeEventListener(`sessionend`,mt),ht.stop()};function it(e){e.preventDefault(),$t(`WebGLRenderer: Context Lost.`),E=!0}function at(){$t(`WebGLRenderer: Context Restored.`),E=!1;let e=De.autoReset,t=Ge.enabled,n=Ge.autoUpdate,r=Ge.needsUpdate,i=Ge.type;nt(),De.autoReset=e,Ge.enabled=t,Ge.autoUpdate=n,Ge.needsUpdate=r,Ge.type=i}function ot(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function st(e){let t=e.target;t.removeEventListener(`dispose`,st),ct(t)}function ct(e){lt(e),L.remove(e)}function lt(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Et(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Pe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=Me.get(c),g=Qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Me.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ue.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,ge=We.init(this.clippingPlanes,_e),ge===!0&&We.setGlobalState(this.clippingPlanes,t),D!==null&&Ge.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dt=null;function ft(e){dt&&dt(e)}function pt(){ht.stop()}function mt(){ht.start()}let ht=new Bs;ht.setAnimationLoop(ft),typeof self<`u`&&ht.setContext(self),this.setAnimationLoop=function(e){dt=e,rt.setAnimationLoop(e),e===null?ht.stop():ht.start()},rt.addEventListener(`sessionstart`,pt),rt.addEventListener(`sessionend`,mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=rt.enabled===!0&&rt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(t),t=rt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Ue.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,qt,t.reversedDepth),_e=this.localClippingEnabled,ge=We.init(this.clippingPlanes,_e),b=He.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,T.sortObjects)}gt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),Se=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Se&&Ke.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&We.beginShadows();let i=x.state.shadowsArray;if(Ge.render(i,e,t),ge===!0&&We.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vt(n,r,e,i[t]);Se&&Ke.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_t(b,e,n,n.viewport)}}else r.length>0&&vt(n,r,e,t),Se&&Ke.render(e),_t(b,e,t)}M!==null&&ee===0&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),et.resetDefaultState(),N=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),ge===!0&&We.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=ze.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&We.setGlobalState(T.clippingPlanes,n),r&&I.viewport(ne.copy(r)),i.length>0&&yt(i,t,n),a.length>0&&yt(a,t,n),o.length>0&&yt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function vt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new er(1,1,{generateMipmaps:!0,type:e?Fe:ke,minFilter:Oe,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&Ke.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&We.setGlobalState(T.clippingPlanes,r),yt(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function yt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function St(e,t,n){t.isScene!==!0&&(t=xe);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ae.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,st),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=Be.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),Tt(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=St(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=jl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t,n,r,i){t.isScene!==!0&&(t=xe),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Vn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ae.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==te)){let t=e===te&&r.id===N;We.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Ct(r,t,i,s,h):St(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==N&&(N=r.id,O=!0),E||te!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,R),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Je.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Ju()),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Dt(j,k),a&&r.fog===!0&&Ve.refreshFogUniforms(j,a),Ve.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}jl.upload(F,wt(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(jl.upload(F,wt(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,w),tt.bind(n,w)}}return w}function Dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,I.viewport(ne),I.scissor(re),I.setScissorTest(ie),N=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(de).multiplyScalar(ce).floor(),re.copy(fe).multiplyScalar(ce).floor(),ie=pe;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(ne),I.scissor(re),I.setScissorTest(ie),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}N=-1};function kt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=M===null?null:L.get(M).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=M===null?null:L.get(M).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await nn(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vn._getUnpackColorSpace()}};function Xu(e,t=.022){let n=[e[0]];for(let r=1;r<e.length;r++){let i=e[r-1],a=e[r],o=Math.max(Math.ceil((a.y-i.y)/t),1);for(let e=1;e<=o;e++){let t=(t,n)=>t+(n-t)*e/o;n.push({y:t(i.y,a.y),rx:t(i.rx,a.rx),rz:t(i.rz,a.rz),x:t(i.x??0,a.x??0),z:t(i.z??0,a.z??0),n:t(i.n??2,a.n??2)})}}return n}function Zu(e,t=16){let n=[],r=[];for(let r of e){let e=2/(r.n??2);for(let i=0;i<t;i++){let a=i/t*Math.PI*2,o=Math.cos(a),s=Math.sin(a);n.push((r.x??0)+Math.sign(o)*Math.abs(o)**e*r.rx,r.y,(r.z??0)+Math.sign(s)*Math.abs(s)**e*r.rz)}}let i=(e,n)=>e*t+n%t;for(let n=0;n+1<e.length;n++)for(let e=0;e<t;e++)r.push(i(n,e),i(n+1,e),i(n,e+1),i(n,e+1),i(n+1,e),i(n+1,e+1));for(let[a,o]of[[0,!1],[e.length-1,!0]]){let s=e[a],c=n.length/3;n.push(s.x??0,s.y,s.z??0);for(let e=0;e<t;e++)o?r.push(c,i(a,e+1),i(a,e)):r.push(c,i(a,e),i(a,e+1))}let a=new Mi().setAttribute(`position`,new K(n,3));return a.setIndex(r),a.computeVertexNormals(),a}function Qu(e,t,n,r,i,a,o=12,s=6){let c=[];for(let o=0;o<=s;o++){let l=-Math.PI/2+o/s*Math.PI,u=Math.max(Math.cos(l),.04);c.push({y:t+Math.sin(l)*i,rx:r*u,rz:a*u,x:e,z:n})}return Zu(c,o)}function $u(e,t,n=t,r=12,i=7,a=1){let o=new vo(e.map(e=>new H(...e))),s=[],c=[],l=o.computeFrenetFrames(r),u=new H;for(let e=0;e<=r;e++){let c=e/r;o.getPointAt(c,u);let d=t+(n-t)*c;for(let t=0;t<i;t++){let n=t/i*Math.PI*2,r=l.normals[e],o=l.binormals[e];s.push(u.x+(Math.cos(n)*r.x+Math.sin(n)*o.x*a)*d,u.y+(Math.cos(n)*r.y+Math.sin(n)*o.y*a)*d,u.z+(Math.cos(n)*r.z+Math.sin(n)*o.z*a)*d)}}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=e*i+t,r=e*i+(t+1)%i;c.push(n,r,n+i,r,r+i,n+i)}let d=new Mi().setAttribute(`position`,new K(s,3));return d.setIndex(c),d.computeVertexNormals(),d}function X(e,t,n){let r=e.index?e.toNonIndexed():e,i=r.getAttribute(`position`),a=r.getAttribute(`normal`),o=[],s=[],c=[],l=new G;for(let e=0;e<i.count;e+=6){let r=Math.min(e+6,i.count),u=0,d=0,f=0;for(let t=e;t<r;t++)u+=i.getX(t)/(r-e),d+=i.getY(t)/(r-e),f+=i.getZ(t)/(r-e);if(!n||n(u,d,f)){l.setHex(typeof t==`number`?t:t(u,d,f));for(let t=e;t<r;t++)o.push(i.getX(t),i.getY(t),i.getZ(t)),s.push(a.getX(t),a.getY(t),a.getZ(t)),c.push(l.r,l.g,l.b)}}let u=new Mi;return u.setAttribute(`position`,new K(o,3)),u.setAttribute(`normal`,new K(s,3)),u.setAttribute(`color`,new K(c,3)),u}function ed(e,t){let n=new G(e);return n.offsetHSL(0,0,t),n.getHex()}var td=[`meera`,`kabir`,`anaya`,`gopal`,`zoya`],nd=e=>parseInt(e.slice(1),16),rd=0xffffff,id=1708054,ad=0xe7b85a,od=e=>(t,n,r)=>ed(e,Math.sin(t*120+r*70)>.75?.07:0);function sd(e){let t=e.skin,n=ed(e.woman?0xb4475a:0x9a5a50,0),r=[{bone:`neck`,geometry:X(Zu([{y:1.33,rx:.056,rz:.056},{y:1.47,rx:.044,rz:.048}],12),ed(t,-.04))},{bone:`head`,geometry:X(Zu([{y:1.436,rx:.022,rz:.024,z:-.062},{y:1.45,rx:e.woman?.046:.058,rz:.055,z:-.034},{y:1.478,rx:e.woman?.07:.08,rz:.083,z:-.012},{y:1.52,rx:.087,rz:.098,z:-.002},{y:1.57,rx:.095,rz:.104},{y:1.625,rx:.095,rz:.107},{y:1.668,rx:.077,rz:.088},{y:1.694,rx:.045,rz:.052},{y:1.702,rx:.008,rz:.01}],18),t)},{bone:`head`,geometry:X(Zu([{y:1.51,rx:.017,rz:.012,z:-.1},{y:1.518,rx:.014,rz:.019,z:-.106},{y:1.556,rx:.006,rz:.006,z:-.1}],8),ed(t,-.03))},{bone:`head`,geometry:X(Qu(-.095,1.55,.005,.014,.028,.018,8,4),t)},{bone:`head`,geometry:X(Qu(.095,1.55,.005,.014,.028,.018,8,4),t)},{bone:`mouth`,geometry:X($u([[-.027,1.482,-.095],[0,1.487,-.107],[.027,1.482,-.095]],.0045,.0045,8,5),n)},{bone:`mouth`,geometry:X($u([[-.022,1.477,-.095],[0,1.472,-.105],[.022,1.477,-.095]],.0055,.0055,8,5),ed(n,.08))}];for(let t of[-1,1]){let n=t*.036;r.push({bone:`eyes`,geometry:X(Qu(n,1.558,-.097,.017,.0082,.006,10,4),0xf6efe9)},{bone:`eyes`,geometry:X(Qu(n-t*.001,1.558,-.102,.0068,.0072,.0035,8,4),id)},{bone:`eyes`,geometry:X($u([[n-.019,1.562,-.096],[n,1.568,-.105],[n+.019,1.562,-.096]],.0022,.0022,6,4),id)},{bone:`head`,geometry:X($u([[n-.022*t-.002,1.58,-.1],[n,1.588,-.108],[n+.024*t,1.582,-.094]],e.woman?.0028:.0042,.002,8,5),ed(e.hair,-.02))})}return r}function cd(e,t,n=1,r=1.718){return{bone:`head`,geometry:X(Zu(Xu([{y:t,rx:.07*n,rz:.07*n,z:.028},{y:t+.04,rx:.1*n,rz:.108*n,z:.012},{y:1.57,rx:.108*n,rz:.118*n,z:.006},{y:1.635,rx:.108*n,rz:.12*n,z:.004},{y:1.682,rx:.088*n,rz:.1*n,z:.004},{y:1.71,rx:.052*n,rz:.062*n},{y:r,rx:.008,rz:.01}],.018),28),od(e),(e,t,n)=>!(n<-.035&&t<1.638+Math.abs(e)*.12)&&!(n<.02&&t<1.54&&Math.abs(e)<.075))}}function ld(e){let t=e.woman,n=t?.178:.215,r=t?.112:.135,i=(e,t,n)=>n<-.045&&Math.abs(e)<.035+(t-1)*.06,a=Zu(Xu([{y:.97,rx:r,rz:.088},{y:1.05,rx:r+.008,rz:.092},{y:1.17,rx:n-.032,rz:t?.118:.12,z:-.006},{y:1.25,rx:n-.012,rz:t?.11:.118,z:-.004},{y:1.315,rx:n,rz:.088},{y:1.352,rx:n*.74,rz:.07},{y:1.378,rx:.055,rz:.056}]),24),o=Zu(Xu([{y:.79,rx:.1,rz:.075},{y:.83,rx:t?.158:.15,rz:.108,z:.008},{y:.91,rx:t?.148:.142,rz:.102,z:.006},{y:.99,rx:r+.002,rz:.09}]),20),s=[{bone:`chest`,blend:{to:`spine`,at:1,range:.14},geometry:X(a,(t,n,r)=>i(t,n,r)?e.inner:Math.abs(t)<.047+(n-1)*.06&&r<-.045?e.trim:e.top)},{bone:`hips`,geometry:X(o,(t,n)=>n>.945?e.belt:e.pants)},{bone:`hips`,geometry:X(Qu(0,.965,-.093,.022,.018,.008,8,4),ad)},{bone:`chest`,geometry:X($u([[-.055,1.37,-.035],[-.04,1.39,.045],[.04,1.39,.045],[.055,1.37,-.035]],.012,.012,10,5),e.trim)}];e.hem!==void 0&&s.push({bone:`hips`,geometry:X(Zu(Xu([{y:e.hem,rx:.178,rz:.128},{y:.86,rx:.17,rz:.12},{y:.985,rx:r+.008,rz:.097}]),20),(t,n)=>n<e.hem+.07?e.trim:e.top,(t,n)=>n>e.hem+.002&&n<.98)});for(let t of[-1,1]){let r=t<0,i=t*(n-.004),a=t*.218;s.push({bone:r?`armL`:`armR`,blend:{to:r?`foreL`:`foreR`,at:1.05,range:.07},geometry:X(Zu([{y:1.035,rx:.039,rz:.04,x:a},{y:1.07,rx:.042,rz:.043,x:t*.216},{y:1.19,rx:.05,rz:.052,x:t*.21},{y:1.29,rx:.054,rz:.056,x:i},{y:1.335,rx:.046,rz:.05,x:i-t*.012},{y:1.352,rx:.012,rz:.014,x:i-t*.025}],12),(t,n)=>n<1.09&&e.shortSleeves?e.trim:e.top)},{bone:r?`foreL`:`foreR`,blend:{to:r?`armL`:`armR`,at:1.05,range:.07},geometry:X(Zu([{y:.805,rx:.026,rz:.028,x:t*.222},{y:.87,rx:.032,rz:.034,x:t*.221},{y:.98,rx:.043,rz:.044,x:a},{y:1.06,rx:.039,rz:.04,x:a}],12),(t,n)=>e.shortSleeves?e.skin:n<.85?e.trim:e.top)},{bone:r?`foreL`:`foreR`,geometry:X(Zu([{y:.715,rx:.008,rz:.016,x:t*.222},{y:.745,rx:.017,rz:.032,x:t*.223},{y:.79,rx:.021,rz:.034,x:t*.222},{y:.815,rx:.022,rz:.025,x:t*.222}],10),e.skin)},{bone:r?`foreL`:`foreR`,geometry:X($u([[t*.214,.8,-.02],[t*.205,.76,-.036]],.011,.008,4,5),e.skin)},{bone:r?`thighL`:`thighR`,blend:{to:r?`shinL`:`shinR`,at:.46,range:.08},geometry:X(Zu([{y:.44,rx:.054,rz:.058,x:t*.095},{y:.55,rx:.062,rz:.067,x:t*.094},{y:.72,rx:.079,rz:.086,x:t*.09},{y:.85,rx:.078,rz:.088,x:t*.078}],14),e.pants)},{bone:r?`shinL`:`shinR`,blend:{to:r?`thighL`:`thighR`,at:.46,range:.08},geometry:X(Zu([{y:.095,rx:.038,rz:.042,x:t*.095},{y:.17,rx:.042,rz:.047,x:t*.095},{y:.33,rx:.056,rz:.062,x:t*.095,z:.006},{y:.47,rx:.053,rz:.058,x:t*.095}],14),e.pants)},{bone:r?`footL`:`footR`,geometry:X(Zu([{y:0,rx:.058,rz:.128,x:t*.095,z:-.038,n:2.6},{y:.034,rx:.062,rz:.134,x:t*.095,z:-.038,n:2.6},{y:.075,rx:.054,rz:.11,x:t*.095,z:-.028,n:2.3},{y:.105,rx:.047,rz:.062,x:t*.095,z:.004},{y:.128,rx:.043,rz:.048,x:t*.095,z:.008}],18),(t,n)=>n<.036?rd:n>.1?e.trim:e.shoe)})}return s}function ud(e,t,n=.15,r=.19,i=.085,a=1.17){return{bone:`chest`,geometry:X(Zu([{y:a-r,rx:n*.8,rz:i*.7,z:.17,n:4},{y:a-r+.03,rx:n,rz:i,z:.18,n:5},{y:a+r-.03,rx:n,rz:i,z:.18,n:5},{y:a+r,rx:n*.8,rz:i*.7,z:.17,n:4}],24),(n,i)=>i>a+r*.35?t:e)}}var dd=e=>[-1,1].map(t=>({bone:`chest`,geometry:X($u([[t*.09,1.28,.13],[t*.11,1.37,.02],[t*.12,1.26,-.112],[t*.11,1.12,-.1]],.014,.014,14,5),e)}));function fd(e){let t=fe.runners.find(t=>t.id===e),n=Object.fromEntries(Object.entries(t.colors).map(([e,t])=>[e,nd(t)])),r={skin:n.skin,hair:n.hair,pants:n.pants,shoe:n.shoe,top:n.jacket,trim:n.jacket2,inner:rd,belt:id};return{look:{meera:{...r,woman:!0,shoe:n.accent,shortSleeves:!0},kabir:{...r,woman:!1,inner:2038835},anaya:{...r,woman:!0,inner:n.jacket,trim:n.jacket2,belt:n.jacket2,hem:.62},gopal:{...r,woman:!1,top:n.jacket2,inner:n.jacket,trim:n.jacket,hem:.6},zoya:{...r,woman:!0,inner:2038835,belt:n.cap,shortSleeves:!0}}[e],colours:n}}function pd(e){let{look:t,colours:n}=fd(e),r=[...ld(t),...sd(t)],i=(...e)=>r.push(...e),a=(e,t)=>({bone:e,geometry:t});if(t.woman){let n=e===`zoya`?1.45:1.49;for(let e of[-1,1])i(a(`head`,X($u([[e*.02,1.695,-.085],[e*.082,1.645,-.078],[e*.103,1.56,-.035],[e*.095,n,-.025]],.022,.008,12,7),od(t.hair))))}if(e===`meera`)i(cd(t.hair,1.53)),i(a(`head`,X(Zu([{y:1.644,rx:.113,rz:.125,z:.002},{y:1.69,rx:.102,rz:.115},{y:1.725,rx:.07,rz:.08},{y:1.74,rx:.012,rz:.015}],20),n.cap)),a(`head`,X(Zu([{y:1.644,rx:.075,rz:.062,z:-.14,n:2.4},{y:1.656,rx:.072,rz:.06,z:-.136,n:2.4}],16),ed(n.cap,-.1))),a(`head`,X(Qu(0,1.69,-.114,.018,.018,.008,8,4),n.accent)),a(`braid`,X($u([[0,1.65,.11],[.02,1.62,.19],[.035,1.48,.2],[.04,1.36,.17]],.045,.012,14,8),od(t.hair))),ud(n.pack,n.pack2),a(`chest`,X(Zu([{y:1.1,rx:.152,rz:.088,z:.18,n:5},{y:1.135,rx:.152,rz:.088,z:.18,n:5}],24),0xf6e7c8)),...dd(n.pack2));else if(e===`kabir`)i(cd(t.hair,1.555)),i(a(`head`,X(Zu([{y:1.665,rx:.085,rz:.095,z:-.012},{y:1.71,rx:.078,rz:.095,z:-.03},{y:1.75,rx:.055,rz:.075,z:-.045,x:.012},{y:1.775,rx:.018,rz:.03,z:-.04,x:.035}],18),od(t.hair))),a(`head`,X(Qu(0,1.462,-.065,.052,.022,.032,12,5),ed(t.hair,.04))),a(`chest`,X($u([[-.075,1.36,-.085],[-.085,1.4,.01],[0,1.41,.065],[.085,1.4,.01],[.075,1.36,-.085]],.013,.013,16,6),n.cap)),a(`chest`,X(Qu(-.075,1.345,-.095,.036,.045,.028),n.pack)),a(`chest`,X(Qu(.075,1.345,-.095,.036,.045,.028),n.pack)),ud(n.pack,n.cap,.12,.15,.06),...dd(n.pack2));else if(e===`anaya`){i(cd(t.hair,1.5));for(let e=0;e<9;e++){let n=e/8;i(a(`braid`,X(Qu(Math.sin(e*2.4)*.008+n*.03,1.55-n*.55,.115+Math.sin(n*Math.PI)*.04,.04-n*.018,.045,.036-n*.016,10,5),od(t.hair))))}i(a(`braid`,X(Qu(.03,.96,.115,.018,.026,.018,8,4),n.cap)),a(`chest`,X($u([[-.07,1.35,-.07],[-.05,1.37,.05],[.06,1.38,.04],[.065,1.34,-.08]],.024,.024,14,7),n.cap)),a(`scarf`,X($u([[.05,1.37,.07],[.16,1.36,.3],[.2,1.4,.5],[.3,1.33,.72]],.06,.03,18,8,.18),n.cap)),a(`head`,X(Qu(-.1,1.51,-.005,.014,.022,.014,8,4),n.cap)),a(`head`,X(Qu(.1,1.51,-.005,.014,.022,.014,8,4),n.cap)))}else e===`gopal`?(i(cd(t.hair,1.545,.99)),i(a(`head`,X(Zu([{y:1.65,rx:.113,rz:.128},{y:1.705,rx:.092,rz:.12},{y:1.74,rx:.045,rz:.1,n:2.6},{y:1.748,rx:.008,rz:.07}],20),n.cap)),a(`head`,X(Zu([{y:1.405,rx:.02,rz:.018,z:-.078},{y:1.44,rx:.058,rz:.045,z:-.058},{y:1.476,rx:.08,rz:.062,z:-.034},{y:1.5,rx:.088,rz:.058,z:-.018}],16),od(t.hair),(e,t,n)=>!(t>1.46&&n<-.07))),a(`mouth`,X($u([[-.038,1.482,-.1],[0,1.499,-.115],[.038,1.482,-.1]],.008,.008,8,6),n.hair)),...[0,1,2].map(e=>a(`chest`,X(Zu([{y:.98+e*.105,rx:.095,rz:.095,z:.19,n:2.3},{y:1.07+e*.105,rx:.095,rz:.095,z:.19,n:2.3}],18),(t,r)=>r>1.06+e*.105||r<.99+e*.105?n.pack2:n.pack))),a(`chest`,X($u([[-.09,1.03,.19],[-.11,1.32,.19],[0,1.38,.19],[.11,1.32,.19],[.09,1.03,.19]],.009,.009,20,5),n.accent)),...dd(t.pants))):(i(cd(t.hair,1.445,1.13)),i(a(`head`,X($u([[-.115,1.58,.02],[-.095,1.665,-.04],[0,1.695,-.095],[.095,1.665,-.04],[.115,1.58,.02]],.011,.011,20,6),n.cap)),ud(n.pack,n.pack2,.135,.17,.075),...dd(n.pack2)),[0xff5d8f,0xffc928,0xffffff,0xff8a2a,0xb77bff,0xff5d8f,0xffc928].forEach((e,t)=>{i(a(`chest`,X(Qu(-.1+t%4*.067,1.355+t%2*.035-(t>3?.04:0),.19+(t>3?.06:0),.038,.034,.038,9,5),e)))}));return r}function md(){let e=fe.chaser.colors,t=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,nd(t)])),n={woman:!1,skin:t.skin,hair:t.hair,top:t.uniform,inner:0xdfe6f5,pants:t.uniform,shoe:2365202,trim:t.cap,belt:id},r=[...ld(n),...sd(n),cd(t.hair,1.55)],i=Zu(Xu([{y:1,rx:.143,rz:.1},{y:1.05,rx:.152,rz:.102},{y:1.17,rx:.192,rz:.13,z:-.006},{y:1.25,rx:.21,rz:.127,z:-.004},{y:1.31,rx:.2,rz:.098},{y:1.345,rx:.14,rz:.08}]),24);return r.push({bone:`chest`,blend:{to:`spine`,at:1,range:.14},geometry:X(i,(e,n)=>n>1.09&&n<1.135?t.stripes:t.vest,(e,t,n)=>!(n<-.05&&Math.abs(e)<.02+(t-1)*.1))},{bone:`head`,geometry:X(Zu([{y:1.645,rx:.115,rz:.128},{y:1.668,rx:.113,rz:.126},{y:1.74,rx:.105,rz:.115,n:2.4},{y:1.752,rx:.07,rz:.08}],20),(e,n)=>n<1.668?t.stripes:t.cap)},{bone:`head`,geometry:X(Zu([{y:1.642,rx:.075,rz:.058,z:-.14,n:2.4},{y:1.652,rx:.072,rz:.056,z:-.137,n:2.4}],16),id)},{bone:`head`,geometry:X(Qu(0,1.705,-.115,.017,.02,.008,8,4),ad)},{bone:`head`,geometry:X(Zu([{y:1.422,rx:.025,rz:.022,z:-.075},{y:1.447,rx:.062,rz:.048,z:-.052},{y:1.48,rx:.084,rz:.064,z:-.028}],16),od(t.hair),(e,t,n)=>!(t>1.46&&n<-.07))},{bone:`mouth`,geometry:X($u([[-.032,1.483,-.1],[0,1.497,-.114],[.032,1.483,-.1]],.006,.006,8,5),t.hair)},{bone:`chest`,geometry:X($u([[-.05,1.37,-.06],[-.07,1.25,-.135],[-.045,1.2,-.138]],.004,.004,10,4),rd)},{bone:`chest`,geometry:X(Qu(-.043,1.19,-.14,.022,.012,.012,8,4),0xd9dde8)},{bone:`hips`,geometry:X(Zu([{y:.9,rx:.028,rz:.018,x:.095,z:.115,n:5},{y:1,rx:.028,rz:.018,x:.095,z:.115,n:5}],12),id)},{bone:`hips`,geometry:X($u([[.11,.995,.115],[.11,1.06,.115]],.004,.003,3,4),id)}),r}var hd=[`kolkata`,`mumbai`,`delhi`,`bengaluru`,`hyderabad`,`chennai`,`jaipur`],gd=[...hd,`bharat`],_d=[`candy-circuit`,`neon-monsoon`,`sunrise-jaali`];function vd(e,t){return e===`bharat`?hd[(hd.indexOf(`mumbai`)+t)%hd.length]:e}var yd=[`low`,`medium`,`high`],bd=`gully-express.save`,xd=()=>({v:3,chillar:0,best:0,bestDistance:0,daily:{day:``,score:0},weekly:{week:0,score:0},runs:0,headStarts:0,boosters:0,sneakers:0,crates:0,snakes:0,hunt:{day:``,found:0},upgrades:ce(),runner:`meera`,runners:[`meera`],style:`candy-circuit`,styleChosen:!1,route:`mumbai`,tokens:o.revive.startTokens,board:`mango`,boards:[`mango`],giftWaiting:!1,badges:{},badgeFor:``,festival:{id:``,coins:0},missions:{set:0,progress:[0,0,0]},totals:{chillar:0,metres:0,tunnels:0,perfect:0,snakes:0},stylesRun:[],streak:{count:0,last:``,forgiven:!1},settings:{music:!0,musicVolume:.7,sfx:!0,vibration:!0,calm:!1,quality:`high`},tutorialDone:!1,tips:[]}),Sd=e=>typeof e==`number`&&Number.isFinite(e)&&e>0?Math.floor(e):0,Cd=e=>typeof e==`object`&&e?e:{};function wd(e){let t=Cd(e);if(typeof t.v==`number`&&t.v>3)return null;let n=Cd(t.missions),r=Array.isArray(n.progress)?n.progress:[],i=Cd(t.totals),a=Cd(t.streak),s=Cd(t.settings),c=te.filter(e=>e===`mango`||Array.isArray(t.boards)&&t.boards.includes(e)),l=Cd(t.hunt),u=Cd(t.upgrades),d=td.filter(e=>e===`meera`||Array.isArray(t.runners)&&t.runners.includes(e));return{v:3,chillar:Sd(t.chillar),best:Sd(t.best),bestDistance:Sd(t.bestDistance),daily:{day:typeof Cd(t.daily).day==`string`?Cd(t.daily).day:``,score:Sd(Cd(t.daily).score)},weekly:{week:Sd(Cd(t.weekly).week),score:Sd(Cd(t.weekly).score)},runs:Sd(t.runs),headStarts:Sd(t.headStarts),boosters:Sd(t.boosters),sneakers:Sd(t.sneakers),crates:Sd(t.crates),snakes:Sd(t.snakes),hunt:{day:typeof l.day==`string`?l.day:``,found:Sd(l.found)},upgrades:{magnet:Sd(u.magnet),jetpack:Sd(u.jetpack),sneakers:Sd(u.sneakers)||Sd(u.boots),roller:Sd(u.roller),double:Sd(u.double)},runner:d.find(e=>e===t.runner)??`meera`,runners:d,style:_d.find(e=>e===t.style)??`candy-circuit`,styleChosen:t.styleChosen===!0,route:gd.find(e=>e===t.route)??`mumbai`,tokens:t.tokens===void 0?o.revive.startTokens:Sd(t.tokens),board:c.find(e=>e===t.board)??`mango`,boards:c,giftWaiting:t.giftWaiting===!0,badges:Object.fromEntries(td.map(e=>[e,Sd(Cd(t.badges)[e])]).filter(([,e])=>e>0)),badgeFor:d.includes(t.badgeFor)||!td.includes(t.badgeFor)?``:t.badgeFor,festival:{id:typeof Cd(t.festival).id==`string`?Cd(t.festival).id:``,coins:Sd(Cd(t.festival).coins)},missions:{set:Sd(n.set),progress:[0,1,2].map(e=>Sd(r[e]))},totals:{chillar:Sd(i.chillar),metres:Sd(i.metres),tunnels:Sd(i.tunnels),perfect:Sd(i.perfect),snakes:Sd(i.snakes)},stylesRun:_d.filter(e=>Array.isArray(t.stylesRun)&&t.stylesRun.includes(e)),streak:{count:Sd(a.count),last:typeof a.last==`string`?a.last:``,forgiven:a.forgiven===!0},settings:{music:s.music!==!1,musicVolume:typeof s.musicVolume==`number`?Math.min(Math.max(s.musicVolume,0),1):.7,sfx:s.sfx!==!1,vibration:s.vibration!==!1,calm:s.calm===!0,quality:yd.find(e=>e===s.quality)??`high`},tutorialDone:t.tutorialDone===!0||Sd(t.runs)>0,tips:Array.isArray(t.tips)?t.tips.filter(e=>typeof e==`string`):[]}}function Td(){try{let e=window.localStorage;return e.getItem(bd),e}catch{return null}}var Ed=class{constructor(e){y(this,`store`,void 0),y(this,`data`,xd()),y(this,`persistent`,void 0),this.store=e,this.persistent=e!==null,this.load()}update(e){if(this.load(),e(this.data),this.persistent)try{this.store.setItem(bd,JSON.stringify(this.data))}catch{this.persistent=!1}}load(){if(!this.persistent)return;let e=null;try{if(e=this.store.getItem(bd),e===null)return;let t=wd(JSON.parse(e));t?this.data=t:this.persistent=!1}catch{try{e!==null&&this.store.setItem(`${bd}.bad`,e),this.store.setItem(bd,JSON.stringify(this.data))}catch{this.persistent=!1}}}},Dd=class{constructor(){y(this,`age`,0),y(this,`window`,0),y(this,`slow`,0),y(this,`frames`,0),y(this,`bad`,0)}reset(){this.age=this.window=this.slow=this.frames=this.bad=0}frame(e){if(this.age+=e,this.age<M.warmupSec||(this.window+=e,this.frames++,e*1e3>M.slowFrameMs&&this.slow++,this.window<M.windowSec))return!1;let t=this.slow/this.frames;return this.window=this.slow=this.frames=0,this.bad=t>=M.slowShare?this.bad+1:0,this.bad<M.windowsInRow?!1:(this.bad=0,!0)}},Od=e=>yd[Math.max(yd.indexOf(e)-1,0)];function kd(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Ad=[`magnet`,`sneakers`,`double`,`board`,`roller`],jd=class{constructor(e){y(this,`play`,void 0),y(this,`lane`,1),y(this,`grounded`,!0),y(this,`jumps`,0),y(this,`slides`,0),y(this,`collected`,0),y(this,`sinceHum`,0),y(this,`stumble`,0),y(this,`status`,`running`),y(this,`on`,new Set),y(this,`horned`,new Set),y(this,`streak`,0),y(this,`sinceCoin`,0),y(this,`nextHorn`,0),y(this,`random`,kd(5)),this.play=e}reset(e){this.lane=e.player.lane,this.grounded=!0,this.jumps=this.slides=this.collected=this.stumble=this.streak=this.sinceCoin=0,this.status=`running`,this.on.clear(),this.horned.clear(),this.nextHorn=10}watch(e){let t=e.player,n=e.flight!==null;t.lane!==this.lane&&this.play(`lane`),e.tally.jumps>this.jumps?this.play(e.effects.on(`sneakers`)?`sneakerSpring`:`jump`):t.grounded&&!this.grounded&&!t.sliding&&!n&&this.play(`land`),e.tally.slides>this.slides&&this.play(`slide`),this.lane=t.lane,this.grounded=t.grounded,this.jumps=e.tally.jumps,this.slides=e.tally.slides,this.sinceCoin+=ae,e.collected>this.collected&&(this.streak=this.sinceCoin<.6?this.streak+1:0,this.sinceCoin=0,this.play(`coin`,this.streak),this.collected=e.collected);for(let t of Ad){let n=e.effects.on(t),r=this.on.has(t);n&&!r&&t===`board`&&this.play(`boardOn`),!n&&r&&t===`roller`?this.play(`clatter`):!n&&r&&!(t===`board`&&e.effects.on(`safe`))&&this.play(`powerupEnd`),n?this.on.add(t):this.on.delete(t)}this.sinceHum+=ae,e.rolling&&t.grounded&&this.sinceHum>=.32&&(this.sinceHum=0,this.play(`wheels`));for(let t of e.events)t.type===`gift`&&this.play(`giftOpen`),t.type===`diyaBreak`&&this.play(`diyaShield`),t.type===`event`&&this.play(t.item===`lassi`?`lassiSip`:t.item===`diya`?`diyaShield`:`badgePickup`),t.type===`pickup`?this.play(t.kind===`letter`?`letter`:t.kind===`snake`?`token`:t.kind===`sneakers`?`sneakerSpring`:`powerup`):t.type===`perfect`||t.type===`ring`?this.play(`token`):t.type===`shower`?this.play(`powerup`):t.type===`boardBreak`&&this.play(`boardBreak`);e.stumbleLeft>this.stumble&&(this.play(`stumble`),this.play(`whistle`)),this.stumble=e.stumbleLeft,e.status!==this.status&&(e.status===`crashed`?this.play(`crash`):e.status===`caught`&&(this.play(`stumble`),this.play(`whistle`)),this.status=e.status);for(let t of e.obstacles){if(t.type!==`O6`||this.horned.has(t.start))continue;let n=t.start-e.distance;n<=0||n>i.movingWindowM||(this.horned.add(t.start),this.play(`trainHorn`))}this.nextHorn-=ae,this.nextHorn<=0&&(this.nextHorn=14+this.random()*16,this.play(`autoHorn`))}},Md=[{id:`lane`,actions:[`left`,`right`],icon:`⇆`,title:`Change lane`,touch:`Swipe left or right`,keys:`Press ← or →`},{id:`jump`,actions:[`jump`],icon:`↑`,title:`Jump`,touch:`Swipe up`,keys:`Press ↑`},{id:`slide`,actions:[`slide`],icon:`↓`,title:`Slide`,touch:`Swipe down`,keys:`Press ↓`},{id:`board`,actions:[`board`],icon:`◎`,title:`Glide Board`,touch:`Double tap: it saves one crash`,keys:`Press Space: it saves one crash`}],Nd=.7,Pd=.8,Fd=class{constructor(){y(this,`index`,0),y(this,`waited`,0),y(this,`praise`,0),y(this,`active`,!1)}start(){this.active=!0,this.index=this.waited=this.praise=0}stop(){this.active=!1}get lesson(){return this.active&&this.waited>=Pd?Md[this.index]??null:null}get praising(){return this.praise>0}did(e){let t=this.lesson;!t||this.praise>0||!t.actions.includes(e)||(this.praise=Nd)}step(){return!this.active||(this.waited+=ae,!(this.praise>0?(this.praise=Math.max(this.praise-.016666666666666666,0))===0:this.waited>=7.8))||(this.index++,this.waited=Pd,this.index<Md.length)?!1:(this.active=!1,!0)}},Id={O1:`Low barrier: jump it`,O2:`Gate: slide under it`,O3:`Bar: jump over or slide under`,O4:`Tall stack: change lane`,O5:`Parked train: change lane`,O6:`Train coming: leave its lane`,O7:`Ramp: run up onto the train roof`},Ld=2.2;function Rd(e,t){let n=null;for(let r of e.obstacles){let i=r.start-e.distance;i<=0||i>e.pace*Ld||t.includes(r.type)||(!n||i<n.away)&&(n={type:r.type,away:i})}return n?.type??null}var zd=e=>i.types[e],Bd=e=>e===`O6`?1+i.movingFactor:1,Vd=(e,t)=>(e.start-t)*Bd(e.type),Hd=e=>e.start+zd(e.type).depthM/Bd(e.type),Ud=(e,t)=>e.type!==`O6`||e.start-t<=i.movingWindowM,Wd=i.widthM/2-i.hitInsetSideM+i.runnerHalfWidthM,Gd=(e,t)=>Math.abs(t-r.lanesX[e.lane])<Wd,Kd=(e,t)=>{let n=Vd(e,t);return n<=i.runnerHalfDepthM&&n+zd(e.type).depthM>=-i.runnerHalfDepthM},qd=(e,t)=>Math.min(Math.max((t-e.start)/zd(e.type).depthM,0),1)*zd(e.type).topM,Jd=(e,t)=>e.type===`O7`?qd(e,t):e.type===`O5`||e.type===`O6`?zd(e.type).topM:null;function Yd(e,t,n,r){let a=0;for(let o of e){if(o.touched||!Gd(o,t)||!Kd(o,n))continue;let e=Jd(o,n);e!==null&&r>=e-i.stepUpM&&(a=Math.max(a,e))}return a}function Xd(e,t,n,a){for(let o of e){if(o.touched||!Gd(o,t)||!Kd(o,n)||Jd(o,n)!==null)continue;let{topM:e,bottomM:s}=zd(o.type);if(s<=.9&&a>=e-i.hitInsetVerticalM&&e<r.jumpApexM+.05)return!0}return!1}function Zd(e,t,n,r,a,o){for(let s of e){if(s.touched||!Gd(s,n)||!Kd(s,o))continue;let e=Jd(s,o);if(e!==null){if(r>=e-i.stepUpM)continue}else{let{bottomM:e,topM:t}=zd(s.type),n=e>0?e+i.hitInsetVerticalM:0;if(r>=t-i.hitInsetVerticalM||r+a<=n)continue}return{obstacle:s,kind:Gd(s,t)?`front`:`side`}}return null}var Qd=class{constructor(){y(this,`airborne`,!1),y(this,`reachedApex`,!1),y(this,`cleared`,!1),y(this,`praised`,!1)}reset(){this.airborne=this.reachedApex=this.cleared=this.praised=!1}watch(e){let t=[],n=e.player,r=!n.grounded&&!n.flying&&e.flight===null;return r&&!this.airborne?n.y>n.prevY&&(this.airborne=!0,this.reachedApex=this.cleared=this.praised=!1,t.push({type:`takeoff`})):this.airborne&&!r&&(this.airborne=!1,t.push({type:`landing`,gold:n.y>.3})),this.airborne&&(!this.reachedApex&&n.y<n.prevY&&(this.reachedApex=!0,t.push({type:`apex`})),!this.cleared&&Xd(e.obstacles,n.x,e.distance,n.y)&&(this.cleared=!0),this.cleared&&this.reachedApex&&!this.praised&&(this.praised=!0,t.push({type:`praise`}))),t}},$d={default:`mumbai`,modes:{single:`run in one chosen city`,"bharat-express":`all cities in order, changing after each tunnel exit`},cities:[{id:`kolkata`,name:`Kolkata`,localName:`কলকাতা`,tagline:`City of Joy`,sky:[`#5DB7D9`,`#FFE9B8`],fog:`#FFE9B8`,deck:`#F3E6CF`,lane:`#C9A36B`,edge:`#7A3E2A`,rail:`#1F6FB2`,buildings:[`#C9563C`,`#E8B23C`,`#4E8F6A`,`#D9C3A0`],buildingKit:`Monsoon Rooftops`,landmarks:`Howrah Bridge and the Victoria Memorial dome`,details:`Yellow taxis, tram-style train, red-brick houses with green shutters, paper lanterns`,vehicle:`Flying yellow taxi`,train:{body:`#2B5FA8`,upper:`#F6EFD8`,stripe:`#F2C200`,roof:`#8A8F9E`},screen:`city-kolkata.html`},{id:`mumbai`,name:`Mumbai`,localName:`मुंबई`,tagline:`Maximum City`,sky:[`#2E8FD0`,`#CDEFFA`],fog:`#CDEFFA`,deck:`#E6EBF2`,lane:`#9AAAC2`,edge:`#33415C`,rail:`#E8572F`,buildings:[`#8FA9C9`,`#E9D6B0`,`#D9774A`,`#5F8FA8`],buildingKit:`Monsoon Rooftops`,landmarks:`Gateway of India, the sea link and the sea`,details:`Black and yellow taxis, local-train livery, sea spray, tall flats with balconies`,vehicle:`Flying black and yellow taxi`,train:{body:`#7A2436`,upper:`#F3E7CF`,stripe:`#F2B233`,roof:`#B9BECB`},screen:`city-mumbai.html`},{id:`delhi`,name:`Delhi`,localName:`दिल्ली`,tagline:`Capital Dash`,sky:[`#6FB4E8`,`#FFE4C2`],fog:`#FFE4C2`,deck:`#F4E4D2`,lane:`#CF9A72`,edge:`#8C3D2C`,rail:`#1E7A46`,buildings:[`#C96A4B`,`#E3C08F`,`#A8473A`,`#D9A066`],buildingKit:`Sunrise Heritage Skyline`,landmarks:`India Gate and Qutub Minar`,details:`Green and yellow autos, metro-style train, sandstone facades, marigold stalls`,vehicle:`Flying green and yellow auto`,train:{body:`#C7CCD8`,upper:`#EEF1F7`,stripe:`#D92D20`,roof:`#8A92A6`},screen:`city-delhi.html`},{id:`bengaluru`,name:`Bengaluru`,localName:`ಬೆಂಗಳೂರು`,tagline:`Garden City`,sky:[`#4FA8DE`,`#DDF6E4`],fog:`#DDF6E4`,deck:`#E9F0E6`,lane:`#9DBE94`,edge:`#2F5D46`,rail:`#7B4BE0`,buildings:[`#6DAF8A`,`#7C93D9`,`#E6E1D6`,`#B77BC9`],buildingKit:`Neon Market`,landmarks:`Vidhana Soudha, glass tech towers and flowering trees`,details:`Rain trees with purple and pink blossom, glass offices, filter-coffee stalls`,vehicle:`Flying delivery auto`,train:{body:`#5B2BA8`,upper:`#F4F1FA`,stripe:`#34B36B`,roof:`#9AA0B5`},screen:`city-bengaluru.html`},{id:`hyderabad`,name:`Hyderabad`,localName:`హైదరాబాద్`,tagline:`City of Pearls`,sky:[`#E8895A`,`#FFE8BE`],fog:`#FFE8BE`,deck:`#F6E8D0`,lane:`#CBA46A`,edge:`#6E4A2A`,rail:`#0F7C86`,buildings:[`#E2C48F`,`#0F7C86`,`#C97A4B`,`#9C5A7C`],buildingKit:`Sunrise Heritage Skyline`,landmarks:`Charminar and rocky hills`,details:`Bangle bazaar arches, pearl shop signs, minaret lamps`,vehicle:`Flying bazaar auto`,train:{body:`#0F6E75`,upper:`#F5EBD3`,stripe:`#E7B85A`,roof:`#B8533C`},screen:`city-hyderabad.html`},{id:`chennai`,name:`Chennai`,localName:`சென்னை`,tagline:`Marina Run`,sky:[`#2FA7D8`,`#FFF0C8`],fog:`#FFF0C8`,deck:`#F5ECD8`,lane:`#D1B47A`,edge:`#8A5A2A`,rail:`#D93A3A`,buildings:[`#F0A6A0`,`#7FC4C9`,`#F3D36B`,`#E8895A`],buildingKit:`Sunrise Heritage Skyline`,landmarks:`Temple gopuram, Marina lighthouse and the beach`,details:`Kolam floor patterns, jasmine strings, coconut palms`,vehicle:`Flying yellow auto`,train:{body:`#C9362E`,upper:`#FFF1C9`,stripe:`#F2B233`,roof:`#7E8798`},screen:`city-chennai.html`},{id:`jaipur`,name:`Jaipur`,localName:`जयपुर`,tagline:`Pink City`,sky:[`#58AEE0`,`#FFE0D2`],fog:`#FFE0D2`,deck:`#F8E3DA`,lane:`#D99A8A`,edge:`#8E3F45`,rail:`#B03A6B`,buildings:[`#E58C80`,`#D9747A`,`#F0A98C`,`#C75D6E`],buildingKit:`Sunrise Heritage Skyline`,landmarks:`Hawa Mahal and hill forts`,details:`Pink arcades, patang kites, block-print awnings`,vehicle:`Flying pink rickshaw`,train:{body:`#B23B5E`,upper:`#F9E4D4`,stripe:`#E7B85A`,roof:`#8E3F45`},screen:`city-jaipur.html`}]},ef={kolkata:`<svg viewBox="-195 -150 390 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="display:block;background:#FFE9B8"><path d="M-175,0 L-95,-96 L-40,-40 Q0,-62 40,-40 L95,-96 L175,0" fill="none" stroke="#8D97A8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-175,-18 H175" fill="none" stroke="#8D97A8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-150,-18 L-138,-41 L-125,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-125,-18 L-113,-66 L-100,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-100,-18 L-88,-91 L-75,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-75,-18 L-63,-76 L-50,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-50,-18 L-38,-51 L-25,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-25,-18 L-13,-26 L0,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M0,-18 L12,-24 L25,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M25,-18 L37,-26 L50,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M50,-18 L62,-51 L75,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M75,-18 L87,-76 L100,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M100,-18 L112,-91 L125,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M125,-18 L137,-66 L150,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M150,-18 L162,-41 L175,-18" fill="none" stroke="#8D97A8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-95,0 V-112" fill="none" stroke="#8D97A8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M95,0 V-112" fill="none" stroke="#8D97A8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="-46" y="-30" width="92" height="30" rx="0" fill="#F7F2E6"/><path d="M-38,0 v-17.0 q0,-5.0 5.0,-8.0 q5.0,3.0 5.0,8.0 v17.0 Z" fill="#B9AE9A" /><path d="M-24,0 v-17.0 q0,-5.0 5.0,-8.0 q5.0,3.0 5.0,8.0 v17.0 Z" fill="#B9AE9A" /><path d="M-5,0 v-17.0 q0,-5.0 5.0,-8.0 q5.0,3.0 5.0,8.0 v17.0 Z" fill="#B9AE9A" /><path d="M14,0 v-17.0 q0,-5.0 5.0,-8.0 q5.0,3.0 5.0,8.0 v17.0 Z" fill="#B9AE9A" /><path d="M28,0 v-17.0 q0,-5.0 5.0,-8.0 q5.0,3.0 5.0,8.0 v17.0 Z" fill="#B9AE9A" /><rect x="-18" y="-48" width="36" height="20" rx="0" fill="#F7F2E6"/><path d="M-19,-48 C-23.75,-67 -6.6499999999999995,-69.85 0,-79.35 C6.6499999999999995,-69.85 23.75,-67 19,-48 Z" fill="#FFFDF6" /><path d="M0,-79.35 v-8.55" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-45,-30 C-47.0,-38 -39.8,-39.2 -37,-43.2 C-34.2,-39.2 -27.0,-38 -29,-30 Z" fill="#FFFDF6" /><path d="M-37,-43.2 v-3.6" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M29,-30 C27.0,-38 34.2,-39.2 37,-43.2 C39.8,-39.2 47.0,-38 45,-30 Z" fill="#FFFDF6" /><path d="M37,-43.2 v-3.6" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,mumbai:`<svg viewBox="-195 -150 390 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="display:block;background:#CDEFFA"><rect x="-190" y="-14" width="380" height="22" rx="0" fill="#4FA9D6"/><path d="M-180,-4 q8,-5 16,0" fill="none" stroke="#D6F2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-142,-4 q8,-5 16,0" fill="none" stroke="#D6F2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-104,-4 q8,-5 16,0" fill="none" stroke="#D6F2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-66,-4 q8,-5 16,0" fill="none" stroke="#D6F2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-28,-4 q8,-5 16,0" fill="none" stroke="#D6F2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10,-4 q8,-5 16,0" fill="none" stroke="#D6F2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M48,-4 q8,-5 16,0" fill="none" stroke="#D6F2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M86,-4 q8,-5 16,0" fill="none" stroke="#D6F2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M124,-4 q8,-5 16,0" fill="none" stroke="#D6F2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M162,-4 q8,-5 16,0" fill="none" stroke="#D6F2FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-135,-12 V-112" fill="none" stroke="#EDEFF4" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-135,-108 L-149,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-135,-108 L-121,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-135,-98 L-158,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-135,-98 L-112,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-135,-88 L-167,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-135,-88 L-103,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-135,-78 L-176,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-135,-78 L-94,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-135,-68 L-185,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-135,-68 L-85,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M130,-12 V-112" fill="none" stroke="#EDEFF4" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M130,-108 L116,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M130,-108 L144,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M130,-98 L107,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M130,-98 L153,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M130,-88 L98,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M130,-88 L162,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M130,-78 L89,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M130,-78 L171,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M130,-68 L80,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M130,-68 L180,-26" fill="none" stroke="#EDEFF4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-190,-24 H-70 M70,-24 H190" fill="none" stroke="#C7CEDB" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-62" y="-72" width="124" height="60" rx="0" fill="#D9B77E"/><rect x="-66" y="-78" width="132" height="8" rx="0" fill="#C39F66"/><path d="M-17,-12 v-39.0 q0,-17.0 17.0,-27.200000000000003 q17.0,10.2 17.0,27.200000000000003 v39.0 Z" fill="#7C5E38" /><path d="M-48,-12 v-23.5 q0,-8.5 8.5,-13.600000000000001 q8.5,5.1 8.5,13.600000000000001 v23.5 Z" fill="#8F6E44" /><path d="M31,-12 v-23.5 q0,-8.5 8.5,-13.600000000000001 q8.5,5.1 8.5,13.600000000000001 v23.5 Z" fill="#8F6E44" /><rect x="-60" y="-94" width="9" height="22" rx="0" fill="#D9B77E"/><path d="M-61.5,-94 C-63.0,-100 -57.6,-100.9 -55.5,-103.9 C-53.4,-100.9 -48.0,-100 -49.5,-94 Z" fill="#C39F66" /><path d="M-55.5,-103.9 v-2.7" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="-26" y="-94" width="9" height="22" rx="0" fill="#D9B77E"/><path d="M-27.5,-94 C-29.0,-100 -23.6,-100.9 -21.5,-103.9 C-19.4,-100.9 -14.0,-100 -15.5,-94 Z" fill="#C39F66" /><path d="M-21.5,-103.9 v-2.7" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="18" y="-94" width="9" height="22" rx="0" fill="#D9B77E"/><path d="M16.5,-94 C15.0,-100 20.4,-100.9 22.5,-103.9 C24.6,-100.9 30.0,-100 28.5,-94 Z" fill="#C39F66" /><path d="M22.5,-103.9 v-2.7" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="52" y="-94" width="9" height="22" rx="0" fill="#D9B77E"/><path d="M50.5,-94 C49.0,-100 54.4,-100.9 56.5,-103.9 C58.6,-100.9 64.0,-100 62.5,-94 Z" fill="#C39F66" /><path d="M56.5,-103.9 v-2.7" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-15,-78 C-18.75,-93 -5.25,-95.25 0,-102.75 C5.25,-95.25 18.75,-93 15,-78 Z" fill="#E6C791" /><path d="M0,-102.75 v-6.75" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,delhi:`<svg viewBox="-195 -150 390 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="display:block;background:#FFE4C2"><rect x="-152" y="-24" width="4" height="24" rx="0" fill="#6E4A2A"/><circle cx="-150" cy="-30" r="15" fill="#3F8F4E"/><circle cx="-160" cy="-23" r="10" fill="#5BAA62"/><circle cx="-139" cy="-24" r="11" fill="#3F8F4E"/><rect x="-84" y="-24" width="4" height="24" rx="0" fill="#6E4A2A"/><circle cx="-82" cy="-30" r="15" fill="#3F8F4E"/><circle cx="-92" cy="-23" r="10" fill="#5BAA62"/><circle cx="-71" cy="-24" r="11" fill="#3F8F4E"/><rect x="76" y="-24" width="4" height="24" rx="0" fill="#6E4A2A"/><circle cx="78" cy="-30" r="15" fill="#3F8F4E"/><circle cx="68" cy="-23" r="10" fill="#5BAA62"/><circle cx="89" cy="-24" r="11" fill="#3F8F4E"/><rect x="148" y="-24" width="4" height="24" rx="0" fill="#6E4A2A"/><circle cx="150" cy="-30" r="15" fill="#3F8F4E"/><circle cx="140" cy="-23" r="10" fill="#5BAA62"/><circle cx="161" cy="-24" r="11" fill="#3F8F4E"/><path d="M-130.0,0 L-128.5,-34 L-111.5,-34 L-110.0,0 Z" fill="#B4543C" /><rect x="-131.5" y="-36" width="23" height="4" rx="0" fill="#E6B48C"/><path d="M-124.76,-3 V-31" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-120,-3 V-31" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-115.24,-3 V-31" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-128.5,-34 L-127.0,-66 L-113.0,-66 L-111.5,-34 Z" fill="#B4543C" /><rect x="-130.0" y="-68" width="20" height="4" rx="0" fill="#E6B48C"/><path d="M-123.92,-37 V-63" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-120,-37 V-63" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-116.08,-37 V-63" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-127.0,-66 L-125.5,-94 L-114.5,-94 L-113.0,-66 Z" fill="#B4543C" /><rect x="-128.5" y="-96" width="17" height="4" rx="0" fill="#E6B48C"/><path d="M-123.08,-69 V-91" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-120,-69 V-91" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-116.92,-69 V-91" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-125.5,-94 L-124.0,-118 L-116.0,-118 L-114.5,-94 Z" fill="#B4543C" /><rect x="-127.0" y="-120" width="14" height="4" rx="0" fill="#E6B48C"/><path d="M-122.24,-97 V-115" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-120,-97 V-115" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-117.76,-97 V-115" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-124.0,-118 L-122.5,-136 L-117.5,-136 L-116.0,-118 Z" fill="#B4543C" /><rect x="-125.5" y="-138" width="11" height="4" rx="0" fill="#E6B48C"/><path d="M-121.4,-121 V-133" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-120,-121 V-133" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-118.6,-121 V-133" fill="none" stroke="#8C3D2C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-124,-136 C-125.0,-140 -121.4,-140.6 -120,-142.6 C-118.6,-140.6 -115.0,-140 -116,-136 Z" fill="#B4543C" /><path d="M-120,-142.6 v-1.8" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="-48" y="-104" width="96" height="104" rx="0" fill="#D69A6A"/><rect x="-54" y="-116" width="108" height="12" rx="0" fill="#C4875A"/><rect x="-40" y="-130" width="80" height="14" rx="0" fill="#D69A6A"/><rect x="-30" y="-136" width="60" height="6" rx="0" fill="#C4875A"/><path d="M-20,0 v-62.0 q0,-20.0 20.0,-32.0 q20.0,12.0 20.0,32.0 v62.0 Z" fill="#FFE4C2" /><rect x="-48" y="-76" width="28" height="4" rx="0" fill="#C4875A"/><rect x="20" y="-76" width="28" height="4" rx="0" fill="#C4875A"/><path d="M-40,-22 v-24.0 q0,-6.0 6.0,-9.600000000000001 q6.0,3.5999999999999996 6.0,9.600000000000001 v24.0 Z" fill="#A86C42" /><path d="M28,-22 v-24.0 q0,-6.0 6.0,-9.600000000000001 q6.0,3.5999999999999996 6.0,9.600000000000001 v24.0 Z" fill="#A86C42" /><text x="0" y="-107" font-size="9" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="#5A2E18">भारत</text><path d="M-5,0 q-5,-14 5,-22 q10,8 5,22 Z" fill="#FF8A2A" /></svg>`,bengaluru:`<svg viewBox="-195 -150 390 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="display:block;background:#DDF6E4"><rect x="-170" y="-92" width="30" height="92" rx="4" fill="#7FB6DD"/><path d="M-167,-84 h24" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-167,-73 h24" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-167,-62 h24" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-167,-51 h24" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-167,-40 h24" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-167,-29 h24" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-167,-18 h24" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-167,-7 h24" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="-136" y="-124" width="24" height="124" rx="4" fill="#7FB6DD"/><path d="M-133,-116 h18" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-133,-105 h18" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-133,-94 h18" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-133,-83 h18" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-133,-72 h18" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-133,-61 h18" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-133,-50 h18" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-133,-39 h18" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-133,-28 h18" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-133,-17 h18" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-133,-6 h18" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="132" y="-110" width="26" height="110" rx="4" fill="#7FB6DD"/><path d="M135,-102 h20" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M135,-91 h20" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M135,-80 h20" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M135,-69 h20" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M135,-58 h20" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M135,-47 h20" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M135,-36 h20" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M135,-25 h20" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M135,-14 h20" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="162" y="-80" width="28" height="80" rx="4" fill="#7FB6DD"/><path d="M165,-72 h22" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M165,-61 h22" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M165,-50 h22" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M165,-39 h22" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M165,-28 h22" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M165,-17 h22" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M165,-6 h22" fill="none" stroke="#D8F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="-98" y="-42" width="196" height="42" rx="0" fill="#E8E0CE"/><rect x="-92" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="-81" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="-70" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="-59" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="-48" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="-37" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="-26" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="-15" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="-4" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="7" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="18" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="29" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="40" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="51" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="62" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="73" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="84" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="95" y="-38" width="4" height="34" rx="0" fill="#BDB29A"/><rect x="-104" y="-48" width="208" height="7" rx="0" fill="#CFC5AE"/><rect x="-36" y="-66" width="72" height="20" rx="0" fill="#E8E0CE"/><rect x="-30" y="-64" width="4" height="16" rx="0" fill="#BDB29A"/><rect x="-20" y="-64" width="4" height="16" rx="0" fill="#BDB29A"/><rect x="-10" y="-64" width="4" height="16" rx="0" fill="#BDB29A"/><rect x="0" y="-64" width="4" height="16" rx="0" fill="#BDB29A"/><rect x="10" y="-64" width="4" height="16" rx="0" fill="#BDB29A"/><rect x="20" y="-64" width="4" height="16" rx="0" fill="#BDB29A"/><rect x="30" y="-64" width="4" height="16" rx="0" fill="#BDB29A"/><path d="M-42,-66 L0,-82 L42,-66 Z" fill="#D8CFB9" /><rect x="-16" y="-92" width="32" height="14" rx="0" fill="#E8E0CE"/><path d="M-18,-92 C-22.5,-110 -6.3,-112.7 0,-121.7 C6.3,-112.7 22.5,-110 18,-92 Z" fill="#EFE8D8" /><path d="M0,-121.7 v-8.1" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-100,-48 C-102.5,-58 -93.5,-59.5 -90,-64.5 C-86.5,-59.5 -77.5,-58 -80,-48 Z" fill="#EFE8D8" /><path d="M-90,-64.5 v-4.5" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M80,-48 C77.5,-58 86.5,-59.5 90,-64.5 C93.5,-59.5 102.5,-58 100,-48 Z" fill="#EFE8D8" /><path d="M90,-64.5 v-4.5" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="-114" y="-22" width="4" height="24" rx="0" fill="#6E4A2A"/><circle cx="-112" cy="-28" r="15" fill="#B27AD9"/><circle cx="-122" cy="-21" r="10" fill="#D79BE8"/><circle cx="-101" cy="-22" r="11" fill="#B27AD9"/><rect x="110" y="-22" width="4" height="24" rx="0" fill="#6E4A2A"/><circle cx="112" cy="-28" r="15" fill="#F08FB4"/><circle cx="102" cy="-21" r="10" fill="#F7B6CF"/><circle cx="123" cy="-22" r="11" fill="#F08FB4"/><rect x="-54" y="-20" width="4" height="24" rx="0" fill="#6E4A2A"/><circle cx="-52" cy="-26" r="15" fill="#4E9E5A"/><circle cx="-62" cy="-19" r="10" fill="#6FBF73"/><circle cx="-41" cy="-20" r="11" fill="#4E9E5A"/><rect x="53" y="-20" width="4" height="24" rx="0" fill="#6E4A2A"/><circle cx="55" cy="-26" r="15" fill="#B27AD9"/><circle cx="45" cy="-19" r="10" fill="#D79BE8"/><circle cx="66" cy="-20" r="11" fill="#B27AD9"/></svg>`,hyderabad:`<svg viewBox="-195 -150 390 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="display:block;background:#FFE8BE"><path d="M-195,0 Q-160,-60 -118,-38 Q-100,-74 -62,-22 L-50,0 Z" fill="#C98F6A" /><path d="M50,0 Q80,-58 112,-30 Q148,-72 195,0 Z" fill="#C98F6A" /><rect x="-52" y="-78" width="104" height="78" rx="0" fill="#E6C58E"/><path d="M-23,0 v-43.0 q0,-23.0 23.0,-36.800000000000004 q23.0,13.799999999999999 23.0,36.800000000000004 v43.0 Z" fill="#FFE8BE" /><rect x="-54" y="-86" width="108" height="8" rx="0" fill="#B8935A"/><path d="M-40,-88 v-13.5 q0,-4.5 4.5,-7.2 q4.5,2.6999999999999997 4.5,7.2 v13.5 Z" fill="#9C7846" /><path d="M-26,-88 v-13.5 q0,-4.5 4.5,-7.2 q4.5,2.6999999999999997 4.5,7.2 v13.5 Z" fill="#9C7846" /><path d="M-12,-88 v-13.5 q0,-4.5 4.5,-7.2 q4.5,2.6999999999999997 4.5,7.2 v13.5 Z" fill="#9C7846" /><path d="M2,-88 v-13.5 q0,-4.5 4.5,-7.2 q4.5,2.6999999999999997 4.5,7.2 v13.5 Z" fill="#9C7846" /><path d="M16,-88 v-13.5 q0,-4.5 4.5,-7.2 q4.5,2.6999999999999997 4.5,7.2 v13.5 Z" fill="#9C7846" /><path d="M30,-88 v-13.5 q0,-4.5 4.5,-7.2 q4.5,2.6999999999999997 4.5,7.2 v13.5 Z" fill="#9C7846" /><rect x="-44" y="-110" width="88" height="5" rx="0" fill="#B8935A"/><rect x="-66" y="-136" width="12" height="136" rx="0" fill="#E6C58E"/><rect x="-69" y="-82" width="18" height="4" rx="0" fill="#B8935A"/><rect x="-69" y="-108" width="18" height="4" rx="0" fill="#B8935A"/><rect x="-69" y="-136" width="18" height="4" rx="0" fill="#B8935A"/><path d="M-68,-136 C-70.0,-144 -62.8,-145.2 -60,-149.2 C-57.2,-145.2 -50.0,-144 -52,-136 Z" fill="#C9A468" /><path d="M-60,-149.2 v-3.6" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="-48" y="-122" width="12" height="122" rx="0" fill="#D6B47C"/><rect x="-51" y="-82" width="18" height="4" rx="0" fill="#B8935A"/><rect x="-51" y="-108" width="18" height="4" rx="0" fill="#B8935A"/><rect x="-51" y="-122" width="18" height="4" rx="0" fill="#B8935A"/><path d="M-50,-122 C-52.0,-130 -44.8,-131.2 -42,-135.2 C-39.2,-131.2 -32.0,-130 -34,-122 Z" fill="#C9A468" /><path d="M-42,-135.2 v-3.6" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="36" y="-122" width="12" height="122" rx="0" fill="#D6B47C"/><rect x="33" y="-82" width="18" height="4" rx="0" fill="#B8935A"/><rect x="33" y="-108" width="18" height="4" rx="0" fill="#B8935A"/><rect x="33" y="-122" width="18" height="4" rx="0" fill="#B8935A"/><path d="M34,-122 C32.0,-130 39.2,-131.2 42,-135.2 C44.8,-131.2 52.0,-130 50,-122 Z" fill="#C9A468" /><path d="M42,-135.2 v-3.6" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="54" y="-136" width="12" height="136" rx="0" fill="#E6C58E"/><rect x="51" y="-82" width="18" height="4" rx="0" fill="#B8935A"/><rect x="51" y="-108" width="18" height="4" rx="0" fill="#B8935A"/><rect x="51" y="-136" width="18" height="4" rx="0" fill="#B8935A"/><path d="M52,-136 C50.0,-144 57.2,-145.2 60,-149.2 C62.8,-145.2 70.0,-144 68,-136 Z" fill="#C9A468" /><path d="M60,-149.2 v-3.6" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="-96" r="6" fill="#FFFDF2" stroke="#B8935A" stroke-width="2"/></svg>`,chennai:`<svg viewBox="-195 -150 390 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="display:block;background:#FFF0C8"><rect x="-190" y="-10" width="380" height="18" rx="0" fill="#58B7D9"/><rect x="-190" y="4" width="380" height="10" rx="0" fill="#F4DDA6"/><rect x="-52.0" y="-20" width="104" height="17" rx="0" fill="#E8895A"/><rect x="-56.0" y="-21" width="112" height="4" rx="0" fill="#FFF6E0"/><path d="M-45,-4 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M-33,-4 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M-21,-4 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M-9,-4 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M3,-4 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M15,-4 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M27,-4 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M39,-4 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><rect x="-45.5" y="-40" width="91" height="17" rx="0" fill="#4FA9B1"/><rect x="-49.5" y="-41" width="99" height="4" rx="0" fill="#FFF6E0"/><path d="M-38,-24 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M-26,-24 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M-14,-24 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M-2,-24 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M10,-24 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M22,-24 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M34,-24 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><rect x="-39.0" y="-60" width="78" height="17" rx="0" fill="#F3D36B"/><rect x="-43.0" y="-61" width="86" height="4" rx="0" fill="#FFF6E0"/><path d="M-32,-44 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M-20,-44 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M-8,-44 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M4,-44 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M16,-44 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M28,-44 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><rect x="-32.5" y="-80" width="65" height="17" rx="0" fill="#D9747A"/><rect x="-36.5" y="-81" width="73" height="4" rx="0" fill="#FFF6E0"/><path d="M-25,-64 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M-13,-64 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M-1,-64 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M11,-64 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><rect x="-26.0" y="-100" width="52" height="17" rx="0" fill="#7BB661"/><rect x="-30.0" y="-101" width="60" height="4" rx="0" fill="#FFF6E0"/><path d="M-19,-84 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M-7,-84 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M5,-84 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><rect x="-19.5" y="-120" width="39" height="17" rx="0" fill="#E8895A"/><rect x="-23.5" y="-121" width="47" height="4" rx="0" fill="#FFF6E0"/><path d="M-12,-104 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M0,-104 v-9.0 q0,-3.0 3.0,-4.800000000000001 q3.0,1.7999999999999998 3.0,4.800000000000001 v9.0 Z" fill="#7A3E2A" /><path d="M-18,-120 Q0,-150 18,-120 Z" fill="#C9563C" /><circle cx="-6" cy="-137" r="2.6" fill="#E7B85A"/><circle cx="0" cy="-137" r="2.6" fill="#E7B85A"/><circle cx="6" cy="-137" r="2.6" fill="#E7B85A"/><path d="M-11,0 v-19.0 q0,-11.0 11.0,-17.6 q11.0,6.6 11.0,17.6 v19.0 Z" fill="#5A2E18" /><path d="M126,0 L134,-96 L148,-96 L156,0 Z" fill="#F6F2E8" /><rect x="131.0" y="-78" width="20.0" height="12" rx="0" fill="#D93A3A"/><rect x="131.3" y="-50" width="19.4" height="12" rx="0" fill="#D93A3A"/><rect x="131.6" y="-22" width="18.8" height="12" rx="0" fill="#D93A3A"/><rect x="130" y="-108" width="22" height="12" rx="3" fill="#F2C200"/><path d="M128,-108 L141,-122 L154,-108 Z" fill="#D93A3A" /><path d="M-142,2 q6,-35.0 2,-70" fill="none" stroke="#8A5A2A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-140,-68 q-14.399999999999999,-2 -24,6" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-140,-68 q-10.799999999999999,-20 -18,-12" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-140,-68 q0.0,-26 0,-18" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-140,-68 q10.799999999999999,-20 18,-12" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-140,-68 q14.399999999999999,-2 24,6" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-112,4 q6,-26.0 2,-52" fill="none" stroke="#8A5A2A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-110,-48 q-14.399999999999999,-2 -24,6" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-110,-48 q-10.799999999999999,-20 -18,-12" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-110,-48 q0.0,-26 0,-18" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-110,-48 q10.799999999999999,-20 18,-12" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-110,-48 q14.399999999999999,-2 24,6" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M96,4 q6,-24.0 2,-48" fill="none" stroke="#8A5A2A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M98,-44 q-14.399999999999999,-2 -24,6" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M98,-44 q-10.799999999999999,-20 -18,-12" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M98,-44 q0.0,-26 0,-18" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M98,-44 q10.799999999999999,-20 18,-12" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M98,-44 q14.399999999999999,-2 24,6" fill="none" stroke="#2E8B57" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,jaipur:`<svg viewBox="-195 -150 390 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="display:block;background:#FFE0D2"><path d="M-195,0 L-150,-54 L-96,-40 L-60,0 Z" fill="#C9906E" /><path d="M60,0 L110,-62 L160,-46 L195,0 Z" fill="#C9906E" /><rect x="-156" y="-64" width="10" height="12" rx="0" fill="#E0A98A"/><rect x="-138" y="-62" width="10" height="12" rx="0" fill="#E0A98A"/><rect x="112" y="-72" width="10" height="12" rx="0" fill="#E0A98A"/><rect x="132" y="-68" width="10" height="12" rx="0" fill="#E0A98A"/><rect x="-85.0" y="-24" width="170" height="24" rx="0" fill="#E07A72"/><rect x="-88.0" y="-26" width="176" height="3" rx="0" fill="#FBE3D6"/><path d="M-81.9090909090909,-3 v-11.363636363636363 q0,-4.636363636363637 4.636363636363637,-7.418181818181819 q4.636363636363637,2.7818181818181817 4.636363636363637,7.418181818181819 v11.363636363636363 Z" fill="#7E2F3A" /><path d="M-81.29090909090908,-26 C-82.29545454545453,-30.01818181818182 -78.6790909090909,-30.62090909090909 -77.27272727272727,-32.63 C-75.86636363636363,-30.62090909090909 -72.25,-30.01818181818182 -73.25454545454545,-26 Z" fill="#E07A72" /><path d="M-77.27272727272727,-32.63 v-1.8081818181818183" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-66.45454545454545,-3 v-11.363636363636363 q0,-4.636363636363637 4.636363636363637,-7.418181818181819 q4.636363636363637,2.7818181818181817 4.636363636363637,7.418181818181819 v11.363636363636363 Z" fill="#7E2F3A" /><path d="M-65.83636363636363,-26 C-66.8409090909091,-30.01818181818182 -63.22454545454545,-30.62090909090909 -61.81818181818181,-32.63 C-60.41181818181818,-30.62090909090909 -56.79545454545454,-30.01818181818182 -57.8,-26 Z" fill="#E07A72" /><path d="M-61.81818181818181,-32.63 v-1.8081818181818183" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-51.0,-3 v-11.363636363636363 q0,-4.636363636363637 4.636363636363637,-7.418181818181819 q4.636363636363637,2.7818181818181817 4.636363636363637,7.418181818181819 v11.363636363636363 Z" fill="#7E2F3A" /><path d="M-50.381818181818176,-26 C-51.38636363636363,-30.01818181818182 -47.769999999999996,-30.62090909090909 -46.36363636363636,-32.63 C-44.95727272727272,-30.62090909090909 -41.340909090909086,-30.01818181818182 -42.345454545454544,-26 Z" fill="#E07A72" /><path d="M-46.36363636363636,-32.63 v-1.8081818181818183" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-35.54545454545455,-3 v-11.363636363636363 q0,-4.636363636363637 4.636363636363637,-7.418181818181819 q4.636363636363637,2.7818181818181817 4.636363636363637,7.418181818181819 v11.363636363636363 Z" fill="#7E2F3A" /><path d="M-34.92727272727272,-26 C-35.93181818181818,-30.01818181818182 -32.31545454545454,-30.62090909090909 -30.909090909090907,-32.63 C-29.50272727272727,-30.62090909090909 -25.886363636363633,-30.01818181818182 -26.890909090909087,-26 Z" fill="#E07A72" /><path d="M-30.909090909090907,-32.63 v-1.8081818181818183" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20.09090909090909,-3 v-11.363636363636363 q0,-4.636363636363637 4.636363636363637,-7.418181818181819 q4.636363636363637,2.7818181818181817 4.636363636363637,7.418181818181819 v11.363636363636363 Z" fill="#7E2F3A" /><path d="M-19.472727272727273,-26 C-20.477272727272727,-30.01818181818182 -16.86090909090909,-30.62090909090909 -15.454545454545453,-32.63 C-14.048181818181817,-30.62090909090909 -10.43181818181818,-30.01818181818182 -11.436363636363634,-26 Z" fill="#E07A72" /><path d="M-15.454545454545453,-32.63 v-1.8081818181818183" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-4.636363636363637,-3 v-11.363636363636363 q0,-4.636363636363637 4.636363636363637,-7.418181818181819 q4.636363636363637,2.7818181818181817 4.636363636363637,7.418181818181819 v11.363636363636363 Z" fill="#7E2F3A" /><path d="M-4.0181818181818185,-26 C-5.022727272727273,-30.01818181818182 -1.4063636363636365,-30.62090909090909 0.0,-32.63 C1.4063636363636365,-30.62090909090909 5.022727272727273,-30.01818181818182 4.0181818181818185,-26 Z" fill="#E07A72" /><path d="M0.0,-32.63 v-1.8081818181818183" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.818181818181817,-3 v-11.363636363636363 q0,-4.636363636363637 4.636363636363637,-7.418181818181819 q4.636363636363637,2.7818181818181817 4.636363636363637,7.418181818181819 v11.363636363636363 Z" fill="#7E2F3A" /><path d="M11.436363636363634,-26 C10.43181818181818,-30.01818181818182 14.048181818181817,-30.62090909090909 15.454545454545453,-32.63 C16.86090909090909,-30.62090909090909 20.477272727272727,-30.01818181818182 19.472727272727273,-26 Z" fill="#E07A72" /><path d="M15.454545454545453,-32.63 v-1.8081818181818183" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M26.27272727272727,-3 v-11.363636363636363 q0,-4.636363636363637 4.636363636363637,-7.418181818181819 q4.636363636363637,2.7818181818181817 4.636363636363637,7.418181818181819 v11.363636363636363 Z" fill="#7E2F3A" /><path d="M26.890909090909087,-26 C25.886363636363633,-30.01818181818182 29.50272727272727,-30.62090909090909 30.909090909090907,-32.63 C32.31545454545454,-30.62090909090909 35.93181818181818,-30.01818181818182 34.92727272727272,-26 Z" fill="#E07A72" /><path d="M30.909090909090907,-32.63 v-1.8081818181818183" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M41.727272727272734,-3 v-11.363636363636363 q0,-4.636363636363637 4.636363636363637,-7.418181818181819 q4.636363636363637,2.7818181818181817 4.636363636363637,7.418181818181819 v11.363636363636363 Z" fill="#7E2F3A" /><path d="M42.34545454545456,-26 C41.3409090909091,-30.01818181818182 44.95727272727274,-30.62090909090909 46.363636363636374,-32.63 C47.77000000000001,-30.62090909090909 51.38636363636365,-30.01818181818182 50.38181818181819,-26 Z" fill="#E07A72" /><path d="M46.363636363636374,-32.63 v-1.8081818181818183" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M57.18181818181817,-3 v-11.363636363636363 q0,-4.636363636363637 4.636363636363637,-7.418181818181819 q4.636363636363637,2.7818181818181817 4.636363636363637,7.418181818181819 v11.363636363636363 Z" fill="#7E2F3A" /><path d="M57.8,-26 C56.79545454545454,-30.01818181818182 60.41181818181818,-30.62090909090909 61.81818181818181,-32.63 C63.22454545454545,-30.62090909090909 66.8409090909091,-30.01818181818182 65.83636363636363,-26 Z" fill="#E07A72" /><path d="M61.81818181818181,-32.63 v-1.8081818181818183" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M72.63636363636364,-3 v-11.363636363636363 q0,-4.636363636363637 4.636363636363637,-7.418181818181819 q4.636363636363637,2.7818181818181817 4.636363636363637,7.418181818181819 v11.363636363636363 Z" fill="#7E2F3A" /><path d="M73.25454545454546,-26 C72.25,-30.01818181818182 75.86636363636364,-30.62090909090909 77.27272727272728,-32.63 C78.67909090909092,-30.62090909090909 82.29545454545456,-30.01818181818182 81.2909090909091,-26 Z" fill="#E07A72" /><path d="M77.27272727272728,-32.63 v-1.8081818181818183" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="-74.0" y="-48" width="148" height="24" rx="0" fill="#E07A72"/><rect x="-77.0" y="-50" width="154" height="3" rx="0" fill="#FBE3D6"/><path d="M-70.71111111111111,-27 v-11.066666666666666 q0,-4.933333333333333 4.933333333333333,-7.893333333333333 q4.933333333333333,2.9599999999999995 4.933333333333333,7.893333333333333 v11.066666666666666 Z" fill="#7E2F3A" /><path d="M-70.05333333333333,-50 C-71.12222222222222,-54.275555555555556 -67.27422222222222,-54.91688888888889 -65.77777777777777,-57.05466666666666 C-64.28133333333332,-54.91688888888889 -60.43333333333333,-54.275555555555556 -61.502222222222215,-50 Z" fill="#E07A72" /><path d="M-65.77777777777777,-57.05466666666666 v-1.924" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-54.266666666666666,-27 v-11.066666666666666 q0,-4.933333333333333 4.933333333333333,-7.893333333333333 q4.933333333333333,2.9599999999999995 4.933333333333333,7.893333333333333 v11.066666666666666 Z" fill="#7E2F3A" /><path d="M-53.60888888888889,-50 C-54.67777777777778,-54.275555555555556 -50.82977777777778,-54.91688888888889 -49.333333333333336,-57.05466666666666 C-47.83688888888889,-54.91688888888889 -43.988888888888894,-54.275555555555556 -45.05777777777778,-50 Z" fill="#E07A72" /><path d="M-49.333333333333336,-57.05466666666666 v-1.924" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-37.82222222222222,-27 v-11.066666666666666 q0,-4.933333333333333 4.933333333333333,-7.893333333333333 q4.933333333333333,2.9599999999999995 4.933333333333333,7.893333333333333 v11.066666666666666 Z" fill="#7E2F3A" /><path d="M-37.16444444444445,-50 C-38.233333333333334,-54.275555555555556 -34.385333333333335,-54.91688888888889 -32.88888888888889,-57.05466666666666 C-31.39244444444445,-54.91688888888889 -27.544444444444448,-54.275555555555556 -28.613333333333337,-50 Z" fill="#E07A72" /><path d="M-32.88888888888889,-57.05466666666666 v-1.924" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-21.377777777777784,-27 v-11.066666666666666 q0,-4.933333333333333 4.933333333333333,-7.893333333333333 q4.933333333333333,2.9599999999999995 4.933333333333333,7.893333333333333 v11.066666666666666 Z" fill="#7E2F3A" /><path d="M-20.720000000000006,-50 C-21.788888888888895,-54.275555555555556 -17.940888888888892,-54.91688888888889 -16.44444444444445,-57.05466666666666 C-14.948000000000006,-54.91688888888889 -11.100000000000005,-54.275555555555556 -12.168888888888894,-50 Z" fill="#E07A72" /><path d="M-16.44444444444445,-57.05466666666666 v-1.924" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-4.933333333333333,-27 v-11.066666666666666 q0,-4.933333333333333 4.933333333333333,-7.893333333333333 q4.933333333333333,2.9599999999999995 4.933333333333333,7.893333333333333 v11.066666666666666 Z" fill="#7E2F3A" /><path d="M-4.275555555555555,-50 C-5.344444444444444,-54.275555555555556 -1.4964444444444442,-54.91688888888889 0.0,-57.05466666666666 C1.4964444444444442,-54.91688888888889 5.344444444444444,-54.275555555555556 4.275555555555555,-50 Z" fill="#E07A72" /><path d="M0.0,-57.05466666666666 v-1.924" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.511111111111095,-27 v-11.066666666666666 q0,-4.933333333333333 4.933333333333333,-7.893333333333333 q4.933333333333333,2.9599999999999995 4.933333333333333,7.893333333333333 v11.066666666666666 Z" fill="#7E2F3A" /><path d="M12.168888888888873,-50 C11.099999999999984,-54.275555555555556 14.947999999999984,-54.91688888888889 16.44444444444443,-57.05466666666666 C17.94088888888887,-54.91688888888889 21.788888888888874,-54.275555555555556 20.719999999999985,-50 Z" fill="#E07A72" /><path d="M16.44444444444443,-57.05466666666666 v-1.924" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M27.955555555555552,-27 v-11.066666666666666 q0,-4.933333333333333 4.933333333333333,-7.893333333333333 q4.933333333333333,2.9599999999999995 4.933333333333333,7.893333333333333 v11.066666666666666 Z" fill="#7E2F3A" /><path d="M28.61333333333333,-50 C27.54444444444444,-54.275555555555556 31.392444444444443,-54.91688888888889 32.888888888888886,-57.05466666666666 C34.38533333333333,-54.91688888888889 38.23333333333333,-54.275555555555556 37.16444444444444,-50 Z" fill="#E07A72" /><path d="M32.888888888888886,-57.05466666666666 v-1.924" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M44.399999999999984,-27 v-11.066666666666666 q0,-4.933333333333333 4.933333333333333,-7.893333333333333 q4.933333333333333,2.9599999999999995 4.933333333333333,7.893333333333333 v11.066666666666666 Z" fill="#7E2F3A" /><path d="M45.05777777777776,-50 C43.98888888888887,-54.275555555555556 47.83688888888887,-54.91688888888889 49.333333333333314,-57.05466666666666 C50.82977777777776,-54.91688888888889 54.677777777777756,-54.275555555555556 53.60888888888887,-50 Z" fill="#E07A72" /><path d="M49.333333333333314,-57.05466666666666 v-1.924" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M60.84444444444444,-27 v-11.066666666666666 q0,-4.933333333333333 4.933333333333333,-7.893333333333333 q4.933333333333333,2.9599999999999995 4.933333333333333,7.893333333333333 v11.066666666666666 Z" fill="#7E2F3A" /><path d="M61.502222222222215,-50 C60.43333333333333,-54.275555555555556 64.28133333333332,-54.91688888888889 65.77777777777777,-57.05466666666666 C67.27422222222222,-54.91688888888889 71.12222222222222,-54.275555555555556 70.05333333333333,-50 Z" fill="#E07A72" /><path d="M65.77777777777777,-57.05466666666666 v-1.924" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="-60.0" y="-72" width="120" height="24" rx="0" fill="#E07A72"/><rect x="-63.0" y="-74" width="126" height="3" rx="0" fill="#FBE3D6"/><path d="M-56.57142857142857,-51 v-10.857142857142858 q0,-5.142857142857142 5.142857142857142,-8.228571428571428 q5.142857142857142,3.0857142857142854 5.142857142857142,8.228571428571428 v10.857142857142858 Z" fill="#7E2F3A" /><path d="M-55.885714285714286,-74 C-57.0,-78.45714285714286 -52.98857142857143,-79.12571428571428 -51.42857142857143,-81.35428571428571 C-49.86857142857143,-79.12571428571428 -45.85714285714286,-78.45714285714286 -46.971428571428575,-74 Z" fill="#E07A72" /><path d="M-51.42857142857143,-81.35428571428571 v-2.005714285714286" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-39.42857142857143,-51 v-10.857142857142858 q0,-5.142857142857142 5.142857142857142,-8.228571428571428 q5.142857142857142,3.0857142857142854 5.142857142857142,8.228571428571428 v10.857142857142858 Z" fill="#7E2F3A" /><path d="M-38.74285714285714,-74 C-39.857142857142854,-78.45714285714286 -35.84571428571429,-79.12571428571428 -34.285714285714285,-81.35428571428571 C-32.72571428571428,-79.12571428571428 -28.714285714285715,-78.45714285714286 -29.82857142857143,-74 Z" fill="#E07A72" /><path d="M-34.285714285714285,-81.35428571428571 v-2.005714285714286" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-22.28571428571429,-51 v-10.857142857142858 q0,-5.142857142857142 5.142857142857142,-8.228571428571428 q5.142857142857142,3.0857142857142854 5.142857142857142,8.228571428571428 v10.857142857142858 Z" fill="#7E2F3A" /><path d="M-21.6,-74 C-22.714285714285715,-78.45714285714286 -18.702857142857145,-79.12571428571428 -17.142857142857146,-81.35428571428571 C-15.582857142857145,-79.12571428571428 -11.571428571428575,-78.45714285714286 -12.685714285714289,-74 Z" fill="#E07A72" /><path d="M-17.142857142857146,-81.35428571428571 v-2.005714285714286" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5.142857142857142,-51 v-10.857142857142858 q0,-5.142857142857142 5.142857142857142,-8.228571428571428 q5.142857142857142,3.0857142857142854 5.142857142857142,8.228571428571428 v10.857142857142858 Z" fill="#7E2F3A" /><path d="M-4.457142857142857,-74 C-5.571428571428571,-78.45714285714286 -1.56,-79.12571428571428 0.0,-81.35428571428571 C1.56,-79.12571428571428 5.571428571428571,-78.45714285714286 4.457142857142857,-74 Z" fill="#E07A72" /><path d="M0.0,-81.35428571428571 v-2.005714285714286" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.999999999999996,-51 v-10.857142857142858 q0,-5.142857142857142 5.142857142857142,-8.228571428571428 q5.142857142857142,3.0857142857142854 5.142857142857142,8.228571428571428 v10.857142857142858 Z" fill="#7E2F3A" /><path d="M12.685714285714282,-74 C11.571428571428568,-78.45714285714286 15.582857142857138,-79.12571428571428 17.14285714285714,-81.35428571428571 C18.702857142857138,-79.12571428571428 22.714285714285708,-78.45714285714286 21.599999999999994,-74 Z" fill="#E07A72" /><path d="M17.14285714285714,-81.35428571428571 v-2.005714285714286" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M29.142857142857135,-51 v-10.857142857142858 q0,-5.142857142857142 5.142857142857142,-8.228571428571428 q5.142857142857142,3.0857142857142854 5.142857142857142,8.228571428571428 v10.857142857142858 Z" fill="#7E2F3A" /><path d="M29.828571428571422,-74 C28.714285714285708,-78.45714285714286 32.725714285714275,-79.12571428571428 34.28571428571428,-81.35428571428571 C35.84571428571428,-79.12571428571428 39.85714285714285,-78.45714285714286 38.74285714285713,-74 Z" fill="#E07A72" /><path d="M34.28571428571428,-81.35428571428571 v-2.005714285714286" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M46.28571428571429,-51 v-10.857142857142858 q0,-5.142857142857142 5.142857142857142,-8.228571428571428 q5.142857142857142,3.0857142857142854 5.142857142857142,8.228571428571428 v10.857142857142858 Z" fill="#7E2F3A" /><path d="M46.971428571428575,-74 C45.85714285714286,-78.45714285714286 49.86857142857143,-79.12571428571428 51.42857142857143,-81.35428571428571 C52.98857142857143,-79.12571428571428 57.0,-78.45714285714286 55.885714285714286,-74 Z" fill="#E07A72" /><path d="M51.42857142857143,-81.35428571428571 v-2.005714285714286" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="-44.0" y="-90" width="88" height="20" rx="0" fill="#E07A72"/><rect x="-47.0" y="-92" width="94" height="3" rx="0" fill="#FBE3D6"/><path d="M-40.480000000000004,-73 v-6.72 q0,-5.28 5.28,-8.448 q5.28,3.168 5.28,8.448 v6.72 Z" fill="#7E2F3A" /><path d="M-39.776,-92 C-40.92,-96.576 -36.8016,-97.2624 -35.2,-99.5504 C-33.598400000000005,-97.2624 -29.480000000000004,-96.576 -30.624000000000002,-92 Z" fill="#E07A72" /><path d="M-35.2,-99.5504 v-2.0592" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-22.88,-73 v-6.72 q0,-5.28 5.28,-8.448 q5.28,3.168 5.28,8.448 v6.72 Z" fill="#7E2F3A" /><path d="M-22.176,-92 C-23.32,-96.576 -19.2016,-97.2624 -17.599999999999998,-99.5504 C-15.998399999999998,-97.2624 -11.879999999999997,-96.576 -13.023999999999997,-92 Z" fill="#E07A72" /><path d="M-17.599999999999998,-99.5504 v-2.0592" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5.28,-73 v-6.72 q0,-5.28 5.28,-8.448 q5.28,3.168 5.28,8.448 v6.72 Z" fill="#7E2F3A" /><path d="M-4.5760000000000005,-92 C-5.720000000000001,-96.576 -1.6016000000000001,-97.2624 0.0,-99.5504 C1.6016000000000001,-97.2624 5.720000000000001,-96.576 4.5760000000000005,-92 Z" fill="#E07A72" /><path d="M0.0,-99.5504 v-2.0592" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.320000000000007,-73 v-6.72 q0,-5.28 5.28,-8.448 q5.28,3.168 5.28,8.448 v6.72 Z" fill="#7E2F3A" /><path d="M13.024000000000008,-92 C11.880000000000008,-96.576 15.998400000000009,-97.2624 17.60000000000001,-99.5504 C19.20160000000001,-97.2624 23.320000000000007,-96.576 22.17600000000001,-92 Z" fill="#E07A72" /><path d="M17.60000000000001,-99.5504 v-2.0592" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M29.92,-73 v-6.72 q0,-5.28 5.28,-8.448 q5.28,3.168 5.28,8.448 v6.72 Z" fill="#7E2F3A" /><path d="M30.624000000000002,-92 C29.480000000000004,-96.576 33.598400000000005,-97.2624 35.2,-99.5504 C36.8016,-97.2624 40.92,-96.576 39.776,-92 Z" fill="#E07A72" /><path d="M35.2,-99.5504 v-2.0592" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="-27.0" y="-110" width="54" height="20" rx="0" fill="#E07A72"/><rect x="-30.0" y="-112" width="60" height="3" rx="0" fill="#FBE3D6"/><path d="M-23.4,-93 v-6.6000000000000005 q0,-5.3999999999999995 5.3999999999999995,-8.639999999999999 q5.3999999999999995,3.2399999999999998 5.3999999999999995,8.639999999999999 v6.6000000000000005 Z" fill="#7E2F3A" /><path d="M-22.68,-112 C-23.85,-116.68 -19.637999999999998,-117.382 -18.0,-119.722 C-16.362000000000002,-117.382 -12.15,-116.68 -13.32,-112 Z" fill="#E07A72" /><path d="M-18.0,-119.722 v-2.106" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5.3999999999999995,-93 v-6.6000000000000005 q0,-5.3999999999999995 5.3999999999999995,-8.639999999999999 q5.3999999999999995,3.2399999999999998 5.3999999999999995,8.639999999999999 v6.6000000000000005 Z" fill="#7E2F3A" /><path d="M-4.68,-112 C-5.85,-116.68 -1.638,-117.382 0.0,-119.722 C1.638,-117.382 5.85,-116.68 4.68,-112 Z" fill="#E07A72" /><path d="M0.0,-119.722 v-2.106" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.600000000000001,-93 v-6.6000000000000005 q0,-5.3999999999999995 5.3999999999999995,-8.639999999999999 q5.3999999999999995,3.2399999999999998 5.3999999999999995,8.639999999999999 v6.6000000000000005 Z" fill="#7E2F3A" /><path d="M13.32,-112 C12.15,-116.68 16.362000000000002,-117.382 18.0,-119.722 C19.637999999999998,-117.382 23.85,-116.68 22.68,-112 Z" fill="#E07A72" /><path d="M18.0,-119.722 v-2.106" fill="none" stroke="#FBE3D6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-12,-112 C-15.0,-124 -4.199999999999999,-125.8 0,-131.8 C4.199999999999999,-125.8 15.0,-124 12,-112 Z" fill="#E07A72" /><path d="M0,-131.8 v-5.4" fill="none" stroke="#E7B85A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-130,-104) rotate(-16) scale(.7)"><path d="M0,-22 L18,0 L0,24 L-18,0 Z" fill="#F2B233"/><path d="M0,-22 L0,24 L-18,0 Z" fill="#B03A6B"/><path d="M-18,0 Q0,-12 18,0 M0,-22 V24" stroke="#3A2A24" stroke-width="1.2" fill="none"/><path d="M0,24 q10,10 0,20 q-10,10 0,20" stroke="#FFFFFF" stroke-width="1.4" fill="none"/><path d="M-5,28 L5,24 L0,34 Z" fill="#B03A6B"/></g><g transform="translate(128,-112) rotate(14) scale(.6)"><path d="M0,-22 L18,0 L0,24 L-18,0 Z" fill="#0F8F6F"/><path d="M0,-22 L0,24 L-18,0 Z" fill="#FFD23F"/><path d="M-18,0 Q0,-12 18,0 M0,-22 V24" stroke="#3A2A24" stroke-width="1.2" fill="none"/><path d="M0,24 q10,10 0,20 q-10,10 0,20" stroke="#FFFFFF" stroke-width="1.4" fill="none"/><path d="M-5,28 L5,24 L0,34 Z" fill="#FFD23F"/></g></svg>`},Z=e=>{let t=document.getElementById(e);if(!t)throw Error(`missing #${e}`);return t};function tf(e){for(let t of document.querySelectorAll(`[data-show]`))t.hidden=!(t.dataset.show??``).split(` `).includes(e)}function Q(e,t){let n=Z(e);n.addEventListener(`click`,()=>{n.blur(),t()})}var nf=e=>{if(e===`bharat`)return{name:`Bharat Express`,local:`भारत एक्सप्रेस`,tagline:`All 7 cities`,landmarks:`the landmarks of all seven cities`};let t=$d.cities.find(t=>t.id===e);return{name:t.name,local:t.localName,tagline:t.tagline,landmarks:t.landmarks}},rf=e=>{let t=document.createElement(`span`);return t.className=`pic`,t.innerHTML=ef[e]??``,t};function af(e){let t=Z(`result-cities`),n=new Map;for(let r of[...hd,`bharat`]){let i=document.createElement(`button`);if(i.type=`button`,i.setAttribute(`aria-label`,nf(r).name),r===`bharat`)i.className=`bharat`,i.innerHTML=`<b>Bharat Express</b><span>all 7 cities</span>`;else{let e=document.createElement(`b`);e.textContent=nf(r).name,i.append(rf(r),e)}i.addEventListener(`click`,()=>{i.blur(),e(r)}),t.append(i),n.set(r,i)}let r=Z(`hero-collage`);for(let e of hd)r.append(rf(e));let i=document.createElement(`b`);return i.textContent=`All 7 cities`,r.append(i),{note:``,show(e){let t=nf(e);for(let[t,r]of n){r.setAttribute(`aria-pressed`,String(t===e));let n=r.querySelector(`b`);t!==`bharat`&&(n.textContent=t===e?`${nf(t).name} ✓`:nf(t).name)}Z(`result-city`).textContent=`${t.name} · ${t.local}`,Z(`result-tagline`).textContent=this.note||t.tagline,Z(`result-selected`).textContent=`${t.name} selected`,Z(`again-city`).textContent=t.name,Z(`result-hero`).setAttribute(`aria-label`,`${t.name} postcard: ${t.landmarks}, with your runner and Marshal Veer.`),Z(`hero-collage`).hidden=e!==`bharat`,Z(`hero-canvas`).hidden=e===`bharat`}}}var of={_note:`The Air Run: what the player sees between take-off and landing. Tunable.`,shadowMinScale:.4,shadowOpacity:.4,dipM:.03,dipSec:.18,squashX:1.06,squashY:.9,squashSec:.08,puffSec:.3,ringSec:.35,praiseText:`Nice jump!`,praiseSec:.6,linesFadeSec:.1,linesOpacity:.35,dots:7,gold:`#ffc83d`},sf=e=>Number.isInteger(e)&&e>0,cf=class{constructor(e){y(this,`save`,void 0),this.save=e}balance(){return this.save.data.chillar}earn(e){return sf(e)?(this.save.update(t=>t.chillar+=e),!0):!1}spend(e){if(!sf(e))return!1;let t=!1;return this.save.update(n=>{n.chillar<e||(n.chillar-=e,t=!0)}),t}};function lf(){try{return window.Stratos||window.parent.Stratos||null}catch{return null}}function uf(e,t){try{let n=lf();n&&n.track(e,t)}catch{}}function df(){try{return lf()?.coins?.price(`continue`)??null}catch{return null}}function ff(e,t){let n=lf()?.coins;if(!n)return t();n.offer(`continue`,e,{title:`Keep running?`,what:`A second chance`,onCancel:t})}var pf={multiplierCap:30,growthPerSet:.25,first:[`chillar`,`jumps`,`oneRunM`],kinds:{chillar:{text:`Collect {n} Chillar`,help:`Pick up Chillar coins on the track.`,target:100,step:10},jumps:{text:`Jump {n} times`,help:`Swipe up or press Up to jump.`,target:10,step:1},slides:{text:`Slide {n} times`,help:`Swipe down or press Down to slide under signs.`,target:10,step:1},oneRunM:{text:`Run {n} m in one go`,help:`Go this far without crashing, in a single run.`,target:500,step:50,oneRun:!0,max:5e3},oneRunScore:{text:`Score {n} in one run`,help:`Reach this score in a single run.`,target:1500,step:100,oneRun:!0,max:6e4},tunnels:{text:`Clear {n} tunnels`,help:`Run all the way through a tunnel and out the other end.`,target:2,step:1},perfect:{text:`Make {n} perfect moves`,help:`A perfect move is a jump or slide timed just before an obstacle, or a close pass.`,target:5,step:1},powerups:{text:`Pick up {n} power-ups`,help:`Pick up the badges: Magnet, Jet Pack, Stratos Sneakers, Double Score.`,target:4,step:1},boards:{text:`Ride the Glide Board {n} times`,help:`Double tap or press Space to ride the Glide Board.`,target:2,step:1,max:12}},awards:[{id:`coin`,name:`Coin Collector`,text:`Collect 1k / 10k / 50k Chillar`,tiers:[1e3,1e4,5e4]},{id:`long`,name:`Long Runner`,text:`Run 5 / 50 / 200 km`,tiers:[5e3,5e4,2e5]},{id:`tunnel`,name:`Tunnel Explorer`,text:`Clear 5 / 25 / 100 tunnels`,tiers:[5,25,100]},{id:`perfect`,name:`Perfect Mover`,text:`50 / 500 / 2k perfect moves`,tiers:[50,500,2e3]},{id:`snake`,name:`Snake Finder`,text:`Find 5 / 25 / 100 snakes`,tiers:[5,25,100]},{id:`style`,name:`Style Star`,text:`Run in 1 / 2 / 3 styles`,tiers:[1,2,3]}]},mf=()=>({chillar:0,metres:0,score:0,jumps:0,slides:0,tunnels:0,perfect:0,powerups:0,boards:0,snakes:0}),hf=pf.kinds;function gf(e){let t=pf.first;if(e>0){let n=kd(e*7919),r=Object.keys(hf);t=[0,1,2].map(()=>r.splice(Math.floor(n()*r.length),1)[0])}return t.map(t=>{let n=hf[t],r=Math.round(n.target*(1+e*pf.growthPerSet)/n.step)*n.step,i=Math.min(r,n.max??1/0);return{kind:t,target:i,text:n.text.replace(`{n}`,i.toLocaleString(`en-IN`)),help:n.help,oneRun:n.oneRun===!0}})}var _f=(e,t)=>e===`oneRunM`?t.metres:e===`oneRunScore`?t.score:t[e];function vf(e,t,n){return e.map((e,r)=>{let i=t[r]??0,a=_f(e.kind,n);return Math.min(e.oneRun?Math.max(i,a):i+a,e.target)})}var yf=e=>Math.min(1+e,pf.multiplierCap),bf=(e,t)=>e.filter(e=>t>=e).length,xf={_note:`Events and challenges. Event items appear only in a run that is started as the event, and only if the event's own switch is on. Dates are local days, the end day included.`,events:[{id:`monsoon-mela`,name:`Monsoon Mela`,start:`2026-12-01`,end:`2027-01-15`,runSec:90,items:{lassi:!0,watch:!0,diya:!0},festivalCoin:{name:`Mela Coin`}}],lassi:{everyM:260,effectSec:10,slowFactor:.8,effects:[{id:`shower`,weight:1,label:`Coin shower`},{id:`double`,weight:1,label:`Score x2 for 10 s`},{id:`magnet`,weight:1,label:`Magnet for 10 s`},{id:`slow`,weight:1,label:`Slow trains for 10 s`}]},watch:{everyM:420,addSec:15},diya:{everyM:520},festival:{everyM:110},badge:{everyM:450,perRunner:{kabir:6,anaya:10,gopal:14,zoya:18}},reactionSec:.45},Sf=e=>String(e).padStart(2,`0`),Cf=e=>`${e.getFullYear()}-${Sf(e.getMonth()+1)}-${Sf(e.getDate())}`;function wf(e=new Date){let t=Cf(e);return xf.events.find(e=>e.start<=t&&t<=e.end)??null}var Tf=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],Ef=e=>{let[t,n,r]=e.end.split(`-`).map(Number);return`${r} ${Tf[n-1]} ${t}`};function Df(e,t=new Date){let n=wf(t);return n&&e.festival.id===n.id?e.festival.coins:0}function Of(){let e=xf.lassi.effects,t=e.reduce((e,t)=>e+t.weight,0),n=e.map(e=>({id:e.id,label:e.label,percent:Math.floor(e.weight/t*100)}));return n[0].percent+=100-n.reduce((e,t)=>e+t.percent,0),n}var kf=e=>xf.badge.perRunner[e]??null;function Af(e){let t=t=>!e.runners.includes(t)&&kf(t)!==null;return e.badgeFor&&t(e.badgeFor)?e.badgeFor:td.find(t)??``}var jf=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`;function Mf(e=jf()){let t=o.hunt.words,[n,r,i]=e.split(`-`).map(Number);return t[(Math.floor(Date.UTC(n,r-1,i)/864e5)%t.length+t.length)%t.length]}var Nf=()=>({letters:0,crates:0,snakes:0,festival:0,festivalId:``,badges:0,badgeFor:``}),Pf=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,Ff=(e,t)=>(Date.parse(t)-Date.parse(e))/864e5,If=(e,t=Pf())=>e.hunt.day===t?e.hunt.found:0,Lf=e=>(e-1)%o.streak.cycle+1;function Rf(e,t){let n=e.streak;if(n.last===t)return null;let r=n.last?Ff(n.last,t)-1:1/0,i=r>0&&r<=o.streak.forgivenDays&&!n.forgiven;r===0||i?(n.count++,i&&(n.forgiven=!0)):(n.count=1,n.forgiven=!1),n.last=t;let a=Lf(n.count);a===1&&(n.forgiven=!1);let s=a===o.streak.crateDay,c=s?0:a*o.streak.chillarPerDay;return s&&e.crates++,e.chillar+=c,{day:a,chillar:c,crate:s}}function zf(e,t=Pf()){let n=e.streak;return n.last&&Ff(n.last,t)-1<=(n.forgiven?0:o.streak.forgivenDays)?n.count:0}function Bf(e,n,r=Pf()){e.snakes+=n.snakes,e.crates+=n.crates+Math.floor(e.snakes/t.snake.perCrate),e.snakes%=t.snake.perCrate,n.festival>0&&(e.festival.id!==n.festivalId&&(e.festival={id:n.festivalId,coins:0}),e.festival.coins+=n.festival);let i=kf(n.badgeFor);if(n.badges>0&&i!==null&&!e.runners.includes(n.badgeFor)){let t=n.badgeFor;e.badges[t]=Math.min((e.badges[t]??0)+n.badges,i),e.badges[t]>=i&&(e.runners.push(t),e.badgeFor=``)}if(n.letters<=0)return null;e.hunt.day!==r&&(e.hunt={day:r,found:0}),e.hunt.found=Math.min(e.hunt.found+n.letters,Mf(r).length);let a=e.hunt.found===Mf(r).length?Rf(e,r):null;return a&&(e.giftWaiting=!0),a}function Vf(e,t){let n=e.totals;return{coin:n.chillar,long:n.metres,tunnel:n.tunnels,perfect:n.perfect,snake:n.snakes,style:e.stylesRun.length}[t]}var Hf=e=>pf.awards.map(t=>bf(t.tiers,Vf(e,t.id))),Uf=e=>Math.floor((Date.parse(e)/864e5+3)/7);function Wf(e,t,n,r,i=Pf()){let a=Hf(e),o=e.runs>0&&t.score>e.best;e.runs++,e.best=Math.max(e.best,t.score),e.bestDistance=Math.max(e.bestDistance,t.metres),e.daily.day!==i&&(e.daily={day:i,score:0}),e.daily.score=Math.max(e.daily.score,t.score),e.weekly.week!==Uf(i)&&(e.weekly={week:Uf(i),score:0}),e.weekly.score=Math.max(e.weekly.score,t.score);let s=Bf(e,n,i),c=e.totals;c.chillar+=t.chillar,c.metres+=t.metres,c.tunnels+=t.tunnels,c.perfect+=t.perfect,c.snakes+=t.snakes,e.stylesRun.includes(r)||e.stylesRun.push(r);let l=null,u=gf(e.missions.set);e.missions.progress=vf(u,e.missions.progress,t),u.every((t,n)=>e.missions.progress[n]>=t.target)&&(e.missions={set:e.missions.set+1,progress:[0,0,0]},l=e.missions.set);let d=Hf(e).flatMap((e,t)=>e>a[t]?[pf.awards[t].name]:[]);return{newBest:o,setDone:l,awards:d,streak:s}}var Gf={spacingM:2,heightM:.6,slideHeightM:.45,maxPerTrail:6,trailChance:.75,laneSwitchChance:.3,laneChangeSec:.25,reachX:.8,reachAlongM:.35,reachY:.3},Kf={everyM:600,heightM:1,odds:{roller:60,coins:25,power:15},coins:300,powers:[`magnet`,`sneakers`,`double`],reactionSec:.45},qf={startClearM:40,aheadM:140,behindM:20,rowGapSec:[1.15,.95,.8,.68],difficultyFromM:[0,300,900,2e3],spacingSpeedFactor:1.25},Jf=class{constructor(){y(this,`count`,0),y(this,`quiet`,0)}reset(){this.count=this.quiet=0}hit(){return this.count++,this.quiet=P(t.perfect.resetSec),t.perfect.bonus}step(){this.quiet>0&&--this.quiet===0&&(this.count=0)}};function Yf(e,t){let n=t.jumpAirtimeSec-t.jumpRiseSec;return{speed:2*e/t.jumpRiseSec,up:2*e/t.jumpRiseSec**2,down:2*e/n**2}}function Xf(e,t,n){let r=Yf(e,t);if(n<=t.jumpRiseSec)return r.speed*n-r.up*n*n/2;let i=n-t.jumpRiseSec;return Math.max(e-r.down*i*i/2,0)}var Zf=1e-6,Qf=e=>e*e*(3-2*e),$f=class{constructor(e){y(this,`cfg`,void 0),y(this,`lane`,1),y(this,`x`,0),y(this,`y`,0),y(this,`prevX`,0),y(this,`prevY`,0),y(this,`grounded`,!0),y(this,`vy`,0),y(this,`fromX`,0),y(this,`laneStep`,void 0),y(this,`queued`,0),y(this,`fromLane`,1),y(this,`slideLeft`,0),y(this,`slideOnLand`,!1),y(this,`jumpBuffer`,0),y(this,`coyote`,0),y(this,`laneSteps`,void 0),y(this,`slideSteps`,void 0),y(this,`bufferSteps`,void 0),y(this,`coyoteSteps`,void 0),y(this,`pullUp`,0),y(this,`pullDown`,0),y(this,`apex`,0),y(this,`hang`,0),y(this,`flightHeight`,0),y(this,`flightRise`,0),this.cfg=e,this.laneSteps=P(e.laneChangeSec),this.slideSteps=P(e.slideSec),this.bufferSteps=P(e.inputBufferSec),this.coyoteSteps=P(e.coyoteSec),this.laneStep=this.laneSteps,this.reset()}reset(){this.lane=1,this.x=this.prevX=this.fromX=this.laneX(1),this.y=this.prevY=this.vy=0,this.flightHeight=0,this.apex=this.cfg.jumpApexM,this.setArc(this.apex),this.grounded=!0,this.laneStep=this.laneSteps,this.queued=0,this.fromLane=1,this.slideLeft=this.jumpBuffer=this.coyote=0,this.slideOnLand=!1}get sliding(){return this.slideLeft>0}get height(){return this.sliding?this.cfg.slidingHeightM:this.cfg.standingHeightM}get lean(){return this.laneStep>=this.laneSteps?0:this.laneX(this.lane)<this.fromX?-1:1}bounce(){this.queued=0,this.moveTo(this.fromLane)}fly(e,t=0){this.flightHeight=e,e>0&&(this.flightRise=e/Math.max(P(t),1),this.slideLeft=this.jumpBuffer=this.coyote=0,this.slideOnLand=!1),this.vy=0,this.grounded=!1,this.setArc(this.cfg.jumpApexM)}setRoller(e,t,n){this.laneStep>=this.laneSteps&&(this.laneSteps=P(e?t:this.cfg.laneChangeSec)),this.slideLeft===0&&(this.slideSteps=P(e?n:this.cfg.slideSec))}get flying(){return this.flightHeight>0}handle(e){if(!this.flying||e!==`jump`&&e!==`slide`)switch(e){case`left`:case`right`:{let t=e===`left`?-1:1;this.laneStep<this.laneSteps?this.queued=t:this.changeLane(t);break}case`jump`:this.slideOnLand=!1,this.grounded||this.coyote>0?this.jump():this.jumpBuffer=this.bufferSteps;break;case`slide`:this.jumpBuffer=0,this.grounded?this.slideLeft=this.slideSteps:(this.vy=Math.min(this.vy,-this.cfg.fastDropMps),this.slideOnLand=!0,this.coyote=0)}}step(e=0){this.prevX=this.x,this.prevY=this.y,this.stepLane(),this.slideLeft>0&&this.slideLeft--,this.flying?this.y=Math.min(this.y+this.flightRise,this.flightHeight):this.stepVertical(e),this.jumpBuffer>0&&this.jumpBuffer--}laneX(e){return this.cfg.lanesX[e]??0}changeLane(e){let t=this.lane+e;t>=0&&t<this.cfg.lanesX.length&&this.moveTo(t)}moveTo(e){this.fromLane=this.lane,this.lane=e,this.fromX=this.x,this.laneStep=0}stepLane(){if(this.laneStep>=this.laneSteps)return;this.laneStep++;let e=Qf(this.laneStep/this.laneSteps);if(this.x=this.fromX+(this.laneX(this.lane)-this.fromX)*e,this.laneStep===this.laneSteps&&this.queued!==0){let e=this.queued;this.queued=0,this.changeLane(e)}}doubleJump(){return this.grounded||this.flying||this.coyote>0?!1:(this.setArc(this.apex),this.vy=Yf(this.apex,this.cfg).speed,this.jumpBuffer=0,this.slideOnLand=!1,!0)}setArc(e){let t=Yf(e,{jumpRiseSec:this.cfg.jumpRiseSec,jumpAirtimeSec:this.cfg.jumpAirtimeSec+(e>this.cfg.jumpApexM?this.hang:0)});this.pullUp=t.up,this.pullDown=t.down}jump(){this.setArc(this.apex),this.vy=Yf(this.apex,this.cfg).speed,this.grounded=!1,this.slideLeft=0,this.jumpBuffer=0,this.coyote=0}stepVertical(e){if(this.grounded){if(e>=this.y-Zf){this.y=e;return}this.grounded=!1,this.vy=0,this.setArc(this.cfg.jumpApexM),this.slideLeft=0,this.coyote=this.coyoteSteps+1}this.coyote>0&&this.coyote--;let t=this.vy>0?this.pullUp:this.pullDown;this.y+=this.vy*ae-.5*t*ae**2,this.vy-=t*ae,this.vy<=0&&this.y<=e+Zf&&this.land(e)}land(e){this.y=e,this.vy=0,this.grounded=!0,this.coyote=0,this.jumpBuffer>0?this.jump():this.slideOnLand&&(this.slideLeft=this.slideSteps),this.slideOnLand=!1}},ep=class{constructor(){y(this,`multiplier`,s.baseMultiplier),y(this,`fromDistance`,0),y(this,`bonus`,0)}reset(){this.multiplier=s.baseMultiplier,this.fromDistance=this.bonus=0}advance(e){this.fromDistance+=e*this.multiplier}addBonus(e){this.bonus+=e}get value(){return Math.floor(this.fromDistance+1e-6)+this.bonus}},tp=[{id:`hop`,difficulty:1,rows:[[`.`,`O1`,`.`]]},{id:`hop-side`,difficulty:1,rows:[[`O1`,`.`,`.`],[`.`,`.`,`O1`]]},{id:`hop-wide`,difficulty:1,rows:[[`O1`,`O1`,`O1`]]},{id:`duck`,difficulty:1,rows:[[`.`,`O2`,`.`]]},{id:`duck-wide`,difficulty:1,rows:[[`O2`,`O2`,`O2`]]},{id:`bar`,difficulty:1,rows:[[`.`,`O3`,`.`],[`O3`,`.`,`.`]]},{id:`stack`,difficulty:1,rows:[[`.`,`O4`,`.`]]},{id:`stack-pair`,difficulty:1,rows:[[`O4`,`.`,`.`],[`.`,`.`,`O4`]]},{id:`tram`,difficulty:1,rows:[[`O5`,`.`,`.`]]},{id:`hop-hop`,difficulty:2,rows:[[`O1`,`O1`,`O1`],[`.`,`O1`,`.`],[`O1`,`.`,`O1`]]},{id:`hop-duck`,difficulty:2,rows:[[`O1`,`O1`,`O1`],[`O2`,`O2`,`O2`]]},{id:`bar-mix`,difficulty:2,rows:[[`O3`,`O3`,`O3`],[`O1`,`O3`,`O2`]]},{id:`gates`,difficulty:2,rows:[[`O2`,`.`,`O2`],[`.`,`O2`,`.`]]},{id:`two-stacks`,difficulty:2,rows:[[`O4`,`O4`,`.`],[`.`,`O4`,`O4`]]},{id:`ramp-up`,difficulty:2,rows:[[`.`,`R`,`.`]]},{id:`tram-walls`,difficulty:2,rows:[[`O5`,`O1`,`O5`]]},{id:`first-mover`,difficulty:2,rows:[[`.`,`.`,`O6`]]},{id:`slalom`,difficulty:3,rows:[[`O4`,`O4`,`.`],[`O4`,`.`,`O4`],[`.`,`O4`,`O4`]]},{id:`hop-gauntlet`,difficulty:3,rows:[[`O1`,`O1`,`O1`],[`O1`,`O1`,`O1`],[`O1`,`O1`,`O1`]]},{id:`duck-hop-bar`,difficulty:3,rows:[[`O2`,`O2`,`O2`],[`O1`,`O1`,`O1`],[`O3`,`O3`,`O3`]]},{id:`ramp-or-duck`,difficulty:3,rows:[[`R`,`O2`,`O4`],[`O4`,`.`,`O1`]]},{id:`tram-squeeze`,difficulty:3,rows:[[`O5`,`O2`,`O4`],[`O1`,`O5`,`.`]]},{id:`mover-mid`,difficulty:3,rows:[[`O1`,`O6`,`.`],[`O2`,`.`,`O4`]]},{id:`stack-run`,difficulty:4,rows:[[`O4`,`O1`,`O4`],[`O4`,`O4`,`O3`],[`O2`,`O4`,`O4`],[`O4`,`O3`,`O4`]]},{id:`all-moves`,difficulty:4,rows:[[`O1`,`O4`,`O2`],[`O2`,`O3`,`O4`],[`O4`,`O1`,`O3`]]},{id:`twin-movers`,difficulty:4,rows:[[`O6`,`O3`,`O6`],[`O1`,`O4`,`O1`]]},{id:`roof-road`,difficulty:4,rows:[[`R`,`O4`,`R`],[`O2`,`O1`,`O2`]]}],np={entryClearM:40,exitClearM:20,repeatFromM:6e3,repeatEveryM:1500,headStartFirstAtM:560,levels:[{name:`Skyglass Tube`,startM:500,lengthM:120,shape:`tube`,types:[`O1`],focus:`O1`,tip:`Jump the low barrier`},{name:`Neon Bazaar Underpass`,startM:1200,lengthM:140,shape:`box`,types:[`O2`,`O1`],focus:`O2`,tip:`Slide under the gate`},{name:`Monsoon Water Duct`,startM:2e3,lengthM:150,shape:`vault`,types:[`O3`,`O1`,`O2`],focus:`O3`,tip:`Jump or slide: you choose`},{name:`Stepwell Arches`,startM:3e3,lengthM:160,shape:`arch`,types:[`O4`,`O1`,`O3`],focus:`O4`,tip:`Change lane`},{name:`Starline Warp`,startM:4500,lengthM:160,shape:`hex`,types:[`O1`,`O2`,`O3`,`O4`,`O6`],focus:`O6`,tip:`Tram coming: change lane`}]},rp=e=>Xf(r.jumpApexM,r,e),ip=.2,ap=.45;function op(e,t,n,r,i,a,o){let s=Gf.spacingM;if(e===`R`){let e=zd(`O7`),n=r+e.depthM+zd(`O5`).depthM;for(let i=r;i<n;i+=s)o(t,i,Math.min((i-r)/e.depthM,1)*e.topM+Gf.heightM,a);return}if(e===`O1`){let e=r-ip*i;for(let r=2;r>=1;r--)e-r*s>=n&&o(t,e-r*s,Gf.heightM,a);for(let n=0;n<=ap;n+=s/i)o(t,e+n*i,rp(n)+Gf.heightM,a);return}let c=e===`O2`||e===`O3`,l=c?r+s:r-s/2,u=Math.min(Gf.maxPerTrail,Math.floor((l-n)/s)+1);for(let e=u-1;e>=0;e--)o(t,l-e*s,c?Gf.slideHeightM:Gf.heightM,a)}function sp(e,t=!1){let n=e%np.levels.length,r=np.levels[n],i=e>=np.levels.length,a=i?np.repeatFromM+(e-np.levels.length)*np.repeatEveryM:r.startM;return t&&e===0&&(a=np.headStartFirstAtM),{index:e,level:n+1,repeat:i,name:r.name,tip:r.tip,shape:r.shape,types:r.types,focus:r.focus,start:a,end:a+r.lengthM}}function cp(e,t=!1){let n=0,r=sp(n,t);for(;r.end<=e;)r=sp(++n,t);return r}var lp=tp,up=Yf(r.jumpApexM,r).down,dp=Math.sqrt(2*zd(`O5`).topM/up),fp=e=>e===`.`?0:e===`R`?zd(`O7`).depthM+zd(`O5`).depthM:zd(e).depthM/Bd(e),pp=i.movingWindowM*i.movingFactor+zd(`O6`).depthM,mp=[`magnet`,`jetpack`,`sneakers`,`double`],hp=4.5,gp=e=>e.rows.flat().filter(e=>e!==`.`),_p=class{constructor(e){y(this,`speedAt`,void 0),y(this,`rand`,kd(0)),y(this,`coinRand`,kd(0)),y(this,`coinLane`,1),y(this,`trails`,0),y(this,`itemRand`,kd(0)),y(this,`nextPickupAt`,0),y(this,`giftRand`,kd(0)),y(this,`nextGiftAt`,0),y(this,`extras`,[]),y(this,`extraRand`,kd(0)),y(this,`extraNext`,[]),y(this,`cursor`,0),y(this,`laneFree`,[0,0,0]),y(this,`pending`,[]),y(this,`mirrored`,!1),y(this,`tunnelIndex`,0),y(this,`inTunnel`,!1),y(this,`current`,sp(0)),y(this,`headStart`,!1),this.speedAt=e}reset(e,t=0,n=!1){for(this.rand=kd(e),this.coinRand=kd(e^6029605),this.coinLane=1,this.trails=0,this.itemRand=kd(e^97845),this.nextPickupAt=t+this.pickupGap()/2,this.giftRand=kd(e^0x9e3779),this.nextGiftAt=t+Kf.everyM*(.4+this.giftRand()*.3),this.extraRand=kd(e^4094481),this.extraNext=this.extras.map(e=>t+e.everyM*(.3+this.extraRand()*.4)),this.headStart=n,this.cursor=t+qf.startClearM,this.laneFree=[0,0,0],this.pending=[],this.inTunnel=!1,this.tunnelIndex=0,this.current=sp(0,n);this.current.end<=t;)this.nextTunnel()}fill(e,t,n,r){for(;this.cursor<e;)this.placeRow(t,n,r)}nextTunnel(){this.current=sp(++this.tunnelIndex,this.headStart),this.inTunnel=!1}difficulty(e){let t=1;return qf.difficultyFromM.forEach((n,r)=>{e>=n&&(t=r+1)}),this.inTunnel&&this.current.repeat&&t++,Math.min(t,qf.rowGapSec.length)}pickChunk(e){let t=lp.filter(t=>t.difficulty<=e);if(this.inTunnel){let{types:e,focus:n}=this.current,r=t.filter(t=>gp(t).every(t=>e.includes(t))),i=r.filter(e=>gp(e).includes(n));t=i.length>0&&this.rand()<.75?i:r}let n=Math.max(...t.map(e=>e.difficulty)),r=t.filter(e=>e.difficulty===n),i=this.rand()<.6?r:t;return i[Math.floor(this.rand()*i.length)]}useHeadStart(){this.headStart=!0,this.tunnelIndex===0&&!this.inTunnel&&(this.current=sp(0,!0))}pickupGap(){let[e,t]=N.pickupEveryM;return e+this.itemRand()*(t-e)}randomOf(e){return e[Math.floor(this.itemRand()*e.length)]}fillGap(e,n,r,i){let a=this.speedAt(n),o=this.cursor+Gf.laneChangeSec*a,s=[0,1,2].filter(t=>{let n=e[t];return this.laneFree[t]<=this.cursor&&n!==`O4`&&n!==`O5`&&n!==`O6`});if(s.length===0)return;if(i&&!this.inTunnel&&this.cursor>=this.nextGiftAt&&n+12<this.current.start){let t=(o+n)/2,r=s.filter(r=>e[r]===`.`||(n-t)/a>=Kf.reactionSec);if(r.length>0){this.nextGiftAt=this.cursor+Kf.everyM*(.55+this.giftRand()*.2),i(`gift`,r[Math.floor(this.giftRand()*r.length)],t);return}}if(i&&!this.inTunnel&&n+12<this.current.start){let t=(o+n)/2;for(let r=0;r<this.extras.length;r++){if(this.cursor<this.extraNext[r])continue;let o=s.filter(r=>e[r]===`.`||(n-t)/a>=xf.reactionSec);if(o.length===0)break;let c=this.extras[r];this.extraNext[r]=this.cursor+c.everyM*(.7+this.extraRand()*.6),i(c.kind,o[Math.floor(this.extraRand()*o.length)],t);return}}if(i&&this.cursor>=this.nextPickupAt){let t=mp[Math.floor(this.itemRand()*mp.length)],r=this.inTunnel||n+hp*a>this.current.start;t===`jetpack`&&r&&(t=`magnet`);let c=s;if(t===`sneakers`){let r=(o+n)/2;c=s.filter(t=>e[t]===`.`||(n-r)/a>=Kf.reactionSec),(this.inTunnel||n+12>=this.current.start||c.length===0)&&(t=`magnet`,c=s)}this.nextPickupAt=this.cursor+this.pickupGap(),i(t,this.randomOf(c),(o+n)/2);return}if(i&&!this.inTunnel&&this.itemRand()<t.boost.chancePerRow){i(`boost`,this.randomOf(s),(o+n)/2);return}if(this.coinRand()>=Gf.trailChance)return;s.sort((e,t)=>Math.abs(e-this.coinLane)-Math.abs(t-this.coinLane));let c=s.length>1&&this.coinRand()<Gf.laneSwitchChance;this.coinLane=s[+!!c],op(e[this.coinLane],this.coinLane,o,n,a,++this.trails,r)}furnishTunnel(e,n){let r=[0,1,2];this.itemRand()<t.snake.chance&&n(`snake`,this.randomOf(r),e.start+np.entryClearM*.7),t.ring.levels[e.level-1]&&n(`ring`,this.randomOf(r),e.end-t.ring.beforeExitM)}placeRow(e,t,n){let r=this.speedAt(this.cursor)*qf.spacingSpeedFactor,i=this.difficulty(this.cursor);this.pending.length===0&&(this.pending=[...this.pickChunk(i).rows],this.mirrored=this.rand()<.5);let a=this.pending.shift(),o=this.mirrored?[...a].reverse():[...a],s=this.cursor+qf.rowGapSec[i-1]*r;o.forEach((e,t)=>{e!==`.`&&(s=Math.max(s,this.laneFree[t]))});let c=this.current;this.inTunnel||o.forEach((e,t)=>{e===`O6`&&s+pp>c.start&&(o[t]=`O4`)});let l=Math.max(...o.map(fp));!this.inTunnel&&s+l>c.start?(this.inTunnel=!0,n&&this.furnishTunnel(c,n),this.cursor=Math.max(this.cursor,c.start+np.entryClearM-qf.rowGapSec[0]*r),this.laneFree=this.laneFree.map(e=>Math.max(e,c.start+np.entryClearM)),this.pending=[]):this.inTunnel&&(s=Math.max(s,c.start+np.entryClearM),s+l>c.end-np.exitClearM)?(this.cursor=Math.max(this.cursor,c.end-np.exitClearM),this.laneFree=this.laneFree.map(e=>Math.max(e,c.end)),this.pending=[],this.nextTunnel()):(t&&this.fillGap(o,s,t,n),o.forEach((t,n)=>{t!==`.`&&(t===`R`?(e(`O7`,n,s),e(`O5`,n,s+zd(`O7`).depthM)):(e(t,n,s),t===`O6`&&(this.laneFree[n]=s+pp)))}),this.cursor=s+l+(o.includes(`R`)?dp*r:0))}},vp={O1:`a low barrier`,O2:`a high sign`,O3:`a bar across the lane`,O4:`a wall`,O5:`a train`,O6:`a moving tram`,O7:`a bus`},yp=3,bp=class{constructor(){y(this,`player`,new $f(r)),y(this,`obstacles`,[]),y(this,`coins`,[]),y(this,`items`,[]),y(this,`score`,new ep),y(this,`effects`,new de),y(this,`combo`,new Jf),y(this,`events`,[]),y(this,`rewards`,Nf()),y(this,`tally`,mf()),y(this,`baseMultiplier`,s.baseMultiplier),y(this,`lettersWanted`,0),y(this,`word`,`STRATOS`),y(this,`cause`,``),y(this,`revives`,0),y(this,`upgrades`,ce()),y(this,`collected`,0),y(this,`boards`,0),y(this,`boardPerk`,`none`),y(this,`hopsLeft`,1),y(this,`eventPlan`,null),y(this,`event`,null),y(this,`timeLeft`,0),y(this,`diya`,!1),y(this,`badgeFor`,``),y(this,`eventRand`,kd(0)),y(this,`afterFlight`,[]),y(this,`distance`,0),y(this,`prevDistance`,0),y(this,`steps`,0),y(this,`status`,`running`),y(this,`stumbleLeft`,0),y(this,`safe`,!1),y(this,`speed`,0),y(this,`speedScale`,1),y(this,`headStart`,!1),y(this,`flight`,null),y(this,`landing`,!1),y(this,`streak`,0),y(this,`startedTrail`,0),y(this,`threat`,null),y(this,`clearFrom`,0),y(this,`clearTo`,0),y(this,`clearedRamp`,[-1,-1,-1]),y(this,`crateRand`,kd(0)),y(this,`giftRand`,kd(0)),y(this,`lastDir`,1),y(this,`nextLetterM`,0),y(this,`wasSliding`,!1),y(this,`spare`,[]),y(this,`spareCoins`,[]),y(this,`speedAt`,()=>0),y(this,`generator`,new _p(e=>this.speedAt(e))),y(this,`emit`,(e,t,n)=>{if(n<this.clearTo&&n+zd(e).depthM>this.clearFrom){e===`O7`&&(this.clearedRamp[t]=n);return}if(e===`O5`&&this.clearedRamp[t]===n-zd(`O7`).depthM)return;let r=this.spare.pop()??{type:e,lane:t,start:n,touched:!1};r.type=e,r.lane=t,r.start=n,r.touched=!1,this.obstacles.push(r)}),y(this,`emitCoin`,(e,t,n,r)=>{let i=this.spareCoins.pop()??{lane:e,at:t,y:n,trail:r,taken:!1,passed:!1};i.lane=e,i.at=t,i.y=n,i.trail=r,i.taken=i.passed=!1,this.coins.push(i)}),y(this,`emitItem`,(e,t,n)=>{this.items.push({kind:e,lane:t,at:n,done:!1})})}reset(e,t,n=0){for(this.speedAt=t,this.speed=t(n),this.speedScale=1,this.player.reset();this.obstacles.length>0;)this.spare.push(this.obstacles.pop());for(;this.coins.length>0;)this.spareCoins.push(this.coins.pop());this.items.length=this.events.length=0,this.distance=this.prevDistance=n,this.steps=this.stumbleLeft=this.collected=0,this.streak=this.startedTrail=0,this.clearFrom=this.clearTo=0,this.clearedRamp.fill(-1),this.rewards=Nf(),Object.assign(this.tally,mf()),this.revives=0,this.wasSliding=!1,this.nextLetterM=n+o.hunt.everyM/2,this.boards=N.boardsPerRun,this.status=`running`,this.flight=null,this.landing=this.headStart=!1,this.afterFlight=[],this.threat=null,this.score.reset(),this.effects.reset(),this.combo.reset(),this.crateRand=kd(e^805502),this.giftRand=kd(e^25079),this.lastDir=1,this.event=this.eventPlan,this.timeLeft=this.event?P(this.event.runSec):0,this.diya=!1,this.eventRand=kd(e^31262),this.rewards.badgeFor=this.badgeFor,this.rewards.festivalId=this.event?.id??``,this.generator.extras=this.extraItems(),this.generator.reset(e,n),this.fill()}keepClear(){this.clear(this.distance-3,this.distance+qf.aheadM+5)}tunnelAhead(e=this.distance){return cp(e,this.headStart)}extraItems(){let e=[],t=this.event;return t&&(t.items.lassi&&e.push({kind:`lassi`,everyM:xf.lassi.everyM}),t.items.watch&&e.push({kind:`watch`,everyM:xf.watch.everyM}),t.items.diya&&e.push({kind:`diya`,everyM:xf.diya.everyM}),e.push({kind:`festival`,everyM:xf.festival.everyM})),this.badgeFor&&e.push({kind:`badge`,everyM:xf.badge.everyM}),e}get clockSec(){return this.timeLeft/P(1)}get pace(){if(this.flight?.kind===`head`)return N.headStartMps;let e=this.effects.on(`board`)&&this.boardPerk===`tailwind`?N.perks.tailwind.speedMult:1,n=this.effects.on(`slow`)?xf.lassi.slowFactor:1;return this.speed*this.speedScale*(this.effects.on(`boost`)?t.boost.speed:1)*e*n}get canChooseStartItems(){return this.status===`running`&&this.steps<P(N.startChoiceSec)}useHeadStart(){return!this.canChooseStartItems||this.headStart||this.distance>=N.headStartToM/2?!1:(this.headStart=!0,this.generator.useHeadStart(),this.fly(`head`,N.headStartToM),!0)}startItems(e){let t=()=>{e.board&&this.useBoard(),e.sneakers&&this.effects.start(`sneakers`,le(`sneakers`,this.upgrades))};this.flight?this.afterFlight.push(t):t()}useScoreBooster(){return!this.canChooseStartItems||this.effects.boosterPlus>0||this.baseMultiplier>=N.scoreBoosterTo?!1:(this.effects.boosterPlus=N.scoreBoosterTo-this.baseMultiplier,!0)}useBoard(){return this.status!==`running`||this.boards<=0||this.flight||this.effects.on(`board`)?!1:(this.boards--,this.tally.boards++,this.effects.start(`board`,N.boardSec),!0)}revive(){return this.status!==`running`&&(this.status=`running`,this.revives++,this.stumbleLeft=0,this.flight=null,this.landing=!1,this.threat=null,this.combo.reset(),this.player.bounce(),this.effects.stop(`roller`),this.effects.start(`safe`,o.revive.safeSec),this.clear(this.distance-zd(`O5`).depthM,this.distance+this.speed*(o.revive.safeSec+N.clearAheadSec)),this.prevDistance=this.distance,!0)}give(e){let t=le(e,this.upgrades);if(e!==`jetpack`){this.effects.start(e,t);return}let n=Math.min(this.distance+this.speed*t,this.tunnelAhead().start-this.speed*2);n>this.distance+this.speed&&this.flight?.kind!==`head`&&this.fly(`jet`,n)}handle(e){if(this.status!==`running`)return;if(e===`board`){this.useBoard();return}if(e===`left`?this.lastDir=-1:e===`right`&&(this.lastDir=1),e===`jump`&&this.hopsLeft>0&&this.effects.on(`board`)&&this.boardPerk===`doubleHop`&&this.player.doubleJump()){this.hopsLeft--,this.tally.jumps++;return}this.threat=this.findThreat(e)??this.threat,this.player.apex=this.apex,this.player.grounded&&(this.player.hang=this.safeHang()),this.player.setRoller(this.rolling,N.rollerLaneChangeSec,N.rollerRollSec);let t=this.player.grounded;this.player.handle(e),e===`jump`&&t&&!this.player.grounded&&!this.player.flying&&this.tally.jumps++}step(){if(this.status!==`running`)return;let e=this.player;if(this.steps++,this.stumbleLeft>0&&this.stumbleLeft--,this.effects.step(),this.event&&--this.timeLeft<=0){this.timeLeft=0,this.status=`finished`;return}this.combo.step(),this.prevDistance=this.distance,this.speed=this.speedAt(this.distance);let t=this.pace*ae;if(this.distance+=t,this.score.multiplier=this.effects.multiplier(this.baseMultiplier),this.score.advance(t),this.flight&&this.distance>=this.flight.endAt){this.flight=null,this.landing=!0,e.fly(0);let t=this.afterFlight;this.afterFlight=[];for(let e of t)e()}e.apex=this.apex,e.grounded&&(e.hang=this.safeHang(),this.hopsLeft=1),e.setRoller(this.rolling,N.rollerLaneChangeSec,N.rollerRollSec);let n=e.grounded;e.step(e.flying?0:Yd(this.obstacles,e.x,this.distance,e.y)),!e.flying&&n&&!e.grounded&&e.y>e.prevY&&this.tally.jumps++,e.sliding&&!this.wasSliding&&this.tally.slides++,this.wasSliding=e.sliding,this.landing&&e.grounded&&(this.landing=!1),this.checkHit(),this.status===`running`&&(this.checkPerfect(),this.collect(),this.touchItems()),this.recycle(),this.fill(),this.layLetter()}layLetter(){let e=this.nextLetterM;if(e>this.distance+qf.aheadM-20)return;this.nextLetterM+=o.hunt.everyM;let t=this.items.filter(e=>e.kind===`letter`&&!e.done).length;if(this.rewards.letters+t>=this.lettersWanted||e<this.distance+20)return;let n=Math.floor(this.crateRand()*3);for(let t=0;t<3;t++){let r=(n+t)%3;if(!this.obstacles.some(t=>t.lane===r&&e>t.start-4&&e<Hd(t)+4)){this.emitItem(`letter`,r,e);return}}}get nextLetter(){let e=this.word;return e[Math.min(e.length-this.lettersWanted+this.rewards.letters,e.length-1)]??`A`}safeHang(){if(this.apex<=r.jumpApexM||this.player.flying)return 0;let e=this.player;for(let t=0;t<=N.sneakersMaxHangExtraSec+1e-9;t+=.05)if(this.arcClear(t,e.x,this.apex))return t;return 0}arcClear(e,t,n){let i={jumpRiseSec:r.jumpRiseSec,jumpAirtimeSec:r.jumpAirtimeSec+e};for(let e=.05;e<=i.jumpAirtimeSec+1e-9;e+=.025){let r=this.distance+this.pace*e,a=Xf(n,i,e),o=Math.max(a,Yd(this.obstacles,t,r,a));if(Zd(this.obstacles,t,t,o,this.player.height,r))return!1}return!0}get rolling(){return this.effects.on(`roller`)&&!this.player.flying}get nextLane(){let e=this.player,t=e.lane+this.lastDir;return t>=0&&t<=2?t:e.lane-this.lastDir}get apex(){let e=this.effects.on(`sneakers`)?N.sneakersApexM:r.jumpApexM;return this.effects.on(`board`)&&this.boardPerk===`superHop`?e*N.perks.superHop.jumpMult:e}fill(){this.generator.fill(this.distance+qf.aheadM,this.emit,this.emitCoin,this.emitItem)}fly(e,n){this.flight={kind:e,from:this.distance,endAt:n},this.landing=!1,this.threat=null,this.effects.stop(`board`),this.player.fly(N.flightHeightM,N.flightRiseSec);let r=this.speedAt(n)*t.boost.speed;this.clear(n-2,n+r*(.6+N.clearAheadSec)),e===`jet`&&this.laySkyCoins(this.distance+this.speed*.7,n-this.speed*.2)}laySkyCoins(e,t){let n=this.player.lane,r=n===2?-1:1,i=0;for(let a=e;a<t;a+=yp,i++){let e=i%9;i>0&&e===6&&((n+r<0||n+r>2)&&(r=-r),n+=r),this.emitCoin(n,a,N.flightHeightM+Gf.heightM,0)}}clear(e,t){this.clearFrom=e,this.clearTo=t;for(let n of this.obstacles)if(!(n.start>=t||n.start+zd(n.type).depthM<=e)&&(n.touched=!0,n.type===`O7`)){this.clearedRamp[n.lane]=n.start;for(let e of this.obstacles)e.type===`O5`&&e.lane===n.lane&&e.start===n.start+zd(`O7`).depthM&&(e.touched=!0)}for(let e=this.obstacles.length-1;e>=0;e--)this.obstacles[e].touched&&this.spare.push(...this.obstacles.splice(e,1))}checkHit(){if(this.safe||this.flight||this.landing||this.effects.on(`safe`))return;let e=this.player,t=Zd(this.obstacles,e.prevX,e.x,e.y,e.height,this.distance);if(!t)return;let n=t.kind===`side`&&this.stumbleLeft>0;(t.kind===`front`||n)&&this.diya?(this.diya=!1,this.breakBoard(!0)):(t.kind===`front`||n)&&this.effects.on(`board`)?this.breakBoard():(this.combo.reset(),this.threat=null,this.cause=vp[t.obstacle.type]??`an obstacle`,t.kind===`front`?this.status=`crashed`:(t.obstacle.touched=!0,e.bounce(),n?this.status=`caught`:this.stumbleLeft=P(a.stumbleWindowSec)))}breakBoard(e=!1){e||this.effects.stop(`board`),this.effects.start(`safe`,N.safeAfterBreakSec),this.clear(this.distance-3,this.distance+this.pace*N.clearAheadSec),this.stumbleLeft=0,this.combo.reset(),this.threat=null,this.events.push({type:e?`diyaBreak`:`boardBreak`})}findThreat(e){let n=this.player;if(n.flying)return null;let r=this.pace*t.perfect.windowSec;for(let t of this.obstacles){if(t.touched||t.lane!==n.lane||t.type===`O7`)continue;let a=Vd(t,this.distance)-i.runnerHalfDepthM;if(!(a<=0||a>r*Bd(t.type))&&!((t.type===`O5`||t.type===`O6`)&&n.y>=zd(t.type).topM-i.stepUpM)&&(e===`jump`&&n.grounded&&(t.type===`O1`||t.type===`O3`)||e===`slide`&&(t.type===`O2`||t.type===`O3`)||e===`left`&&n.lane>0||e===`right`&&n.lane<2))return t}return null}checkPerfect(){let e=this.threat;if(!e||this.distance<=Hd(e)+i.runnerHalfDepthM||(this.threat=null,e.touched))return;this.tally.perfect++;let t=this.combo.hit();this.score.addBonus(t),this.events.push({type:`perfect`,combo:this.combo.count,bonus:t})}coinValue(e){let n=this.tunnelAhead(e);return n.level===t.doubleCoinsInLevel&&e>=n.start?2:1}collect(){let e=this.player,n=this.effects.on(`magnet`);for(let i of this.coins){if(i.taken||i.passed||i.at>this.distance+Gf.reachAlongM)continue;if(i.at<this.prevDistance-Gf.reachAlongM){i.passed=!0,!e.flying&&(i.lane===e.lane||i.trail>0&&i.trail===this.startedTrail)&&(this.streak=0);continue}let a=Math.abs(e.x-r.lanesX[i.lane])<=Gf.reachX&&i.y>=e.y-Gf.reachY&&i.y<=e.y+e.height+Gf.reachY,o=this.rolling&&(i.lane===e.lane||i.lane===this.nextLane);(a||n||o)&&(i.taken=!0,this.collected+=this.coinValue(i.at),this.startedTrail=i.trail,!this.effects.on(`shower`)&&++this.streak>=t.streak.coins&&this.shower())}}shower(){this.streak=0,this.effects.start(`shower`,t.streak.showerSec);let e=this.distance+this.speed*.6,n=e+this.speed*t.streak.showerSec;for(let t=0;t<3;t++)for(let r=e+t;r<n;r+=yp)this.obstacles.some(e=>e.lane===t&&r>e.start-1&&r<Hd(e)+1)||this.emitCoin(t,r,Gf.heightM,0);this.events.push({type:`shower`})}touchItems(){let e=this.player;for(let n of this.items)if(!(n.done||n.at>this.distance)&&(n.done=!0,!(e.flying||Math.abs(e.x-r.lanesX[n.lane])>Gf.reachX+.2))){if(n.kind===`ring`)this.clearTunnel();else if(n.kind===`gift`)this.openGift();else if(n.kind===`lassi`||n.kind===`watch`||n.kind===`diya`||n.kind===`festival`||n.kind===`badge`)this.takeExtra(n.kind);else{if(n.kind===`boost`){if(!e.grounded)continue;this.effects.start(`boost`,t.boost.sec)}else n.kind===`snake`?this.rewards.snakes++:n.kind===`letter`?this.rewards.letters++:(this.tally.powerups++,this.give(n.kind));this.events.push({type:`pickup`,kind:n.kind})}}}takeExtra(e){let t=``;if(e===`lassi`){let e=xf.lassi.effects,n=this.eventRand()*e.reduce((e,t)=>e+t.weight,0),r=e.find(e=>(n-=e.weight)<0)??e[0],i=xf.lassi.effectSec;r.id===`shower`?this.shower():this.effects.start(r.id,i),t=r.label}else e===`watch`?(this.timeLeft+=P(xf.watch.addSec),t=`+${xf.watch.addSec} seconds`):e===`diya`?(this.diya=!0,t=`Absorbs one hit`):e===`festival`?(this.rewards.festival++,t=this.event?.festivalCoin.name??`Festival Coin`):(this.rewards.badges++,t=`Runner Badge`);this.events.push({type:`event`,item:e,text:t})}openGift(){let e=Kf.odds,t=this.giftRand()*(e.roller+e.coins+e.power);if(t<e.roller)this.effects.start(`roller`,le(`roller`,this.upgrades)),this.tally.powerups++,this.events.push({type:`gift`,prize:`roller`,seconds:le(`roller`,this.upgrades)});else if(t<e.roller+e.coins)this.collected+=Kf.coins,this.events.push({type:`gift`,prize:`coins`,coins:Kf.coins});else{let e=Kf.powers[Math.floor(this.giftRand()*Kf.powers.length)];this.tally.powerups++,this.give(e),this.events.push({type:`gift`,prize:`power`,power:e})}}clearTunnel(){let e=this.tunnelAhead().level,n=t.ring.levels[e-1];if(!n)return;let r=this.crateRand()<(n.crateChance??0),i=n.coins??0,a=n.score??0;this.collected+=i,this.score.addBonus(a),this.rewards.letters+=n.letter??0,r&&this.rewards.crates++,this.events.push({type:`ring`,level:e,coins:i,score:a,letter:!!n.letter,crate:r})}recycle(){let e=this.distance-qf.behindM;for(let t=this.obstacles.length-1;t>=0;t--)Hd(this.obstacles[t])<e&&this.spare.push(...this.obstacles.splice(t,1));for(let t=this.coins.length-1;t>=0;t--)this.coins[t].at<e&&this.spareCoins.push(...this.coins.splice(t,1));for(let t=this.items.length-1;t>=0;t--)this.items[t].at<e&&this.items.splice(t,1)}},xp={loading:[`home`],home:[`tutorial`,`running`],tutorial:[`running`,`home`],running:[`paused`,`revive`,`results`],paused:[`running`,`home`],revive:[`running`,`results`],results:[`running`,`home`]},Sp=class{constructor(){y(this,`current`,`loading`),y(this,`listeners`,[])}get state(){return this.current}onChange(e){this.listeners.push(e)}go(e){if(!xp[this.current].includes(e))return!1;let t=this.current;this.current=e;for(let n of this.listeners)n(e,t);return!0}},Cp={ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,ArrowUp:`jump`,KeyW:`jump`,ArrowDown:`slide`,KeyS:`slide`,Space:`board`};function wp(e,t){window.addEventListener(`keydown`,n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;let r=Cp[n.code],i=n.code===`Escape`||n.code===`KeyP`;(r||i)&&(r===`board`&&n.target instanceof HTMLButtonElement||(n.preventDefault(),n.repeat||(r?e(r):t())))})}var Tp=class{constructor(e,t=300,n=60){y(this,`minPx`,void 0),y(this,`doubleTapMs`,void 0),y(this,`doubleTapPx`,void 0),y(this,`startX`,0),y(this,`startY`,0),y(this,`armed`,!1),y(this,`tapAt`,-1/0),y(this,`tapX`,0),y(this,`tapY`,0),this.minPx=e,this.doubleTapMs=t,this.doubleTapPx=n}down(e,t){this.startX=e,this.startY=t,this.armed=!0}move(e,t){if(!this.armed)return null;let n=e-this.startX,r=t-this.startY;return Math.max(Math.abs(n),Math.abs(r))<this.minPx?null:(this.armed=!1,Math.abs(n)>Math.abs(r)?n<0?`left`:`right`:r<0?`jump`:`slide`)}up(e=this.startX,t=this.startY,n=0){let r=this.armed;return this.armed=!1,r?n-this.tapAt<=this.doubleTapMs&&Math.hypot(e-this.tapX,t-this.tapY)<=this.doubleTapPx?(this.tapAt=-1/0,`board`):(this.tapAt=n,this.tapX=e,this.tapY=t,null):null}cancel(){this.armed=!1}};function Ep(e,t,n){let r=new Tp(t.swipeMinPx,t.doubleTapMs,t.doubleTapPx),i=null;e.addEventListener(`pointerdown`,t=>{i===null&&(i=t.pointerId,e.setPointerCapture(t.pointerId),r.down(t.clientX,t.clientY))}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==i)return;let t=r.move(e.clientX,e.clientY);t&&n(t)});let a=e=>{if(e.pointerId===i){if(e.type===`pointerup`){let t=r.move(e.clientX,e.clientY)??r.up(e.clientX,e.clientY,e.timeStamp);t&&n(t)}i=null,r.cancel()}};e.addEventListener(`pointerup`,a),e.addEventListener(`pointercancel`,a)}function Dp(e,t,n=0){let r={turn:{},lift:0,mouth:[1,1]},i=r.turn,a=(e,t,n=0)=>{i[`${e}L`]=[t,0,-n],i[`${e}R`]=[t,0,n]},o=Math.sin(t*3.9);switch(e){case`idle`:r.lift=o*.006,i.chest=[o*.015,Math.sin(t*1.3)*.05,0],i.head=[0,Math.sin(t*.9)*.18,0],a(`arm`,.02,.1),a(`fore`,.2),r.mouth=[1.15,1];break;case`run`:{let e=Math.sin(n),a=Math.cos(n);r.lift=Math.abs(a)*.045-.04,i.spine=[-.16,e*.1,0],i.head=[.1,-e*.08,0],i.thighL=[e*.85+.15,0,0],i.thighR=[-e*.85+.15,0,0],i.shinL=[-.3-Math.max(a,0)*1.25,0,0],i.shinR=[-.3-Math.max(-a,0)*1.25,0,0],i.footL=[Math.max(-e,0)*-.4,0,0],i.footR=[Math.max(e,0)*-.4,0,0],i.armL=[-e*.85,0,-.12],i.armR=[e*.85,0,.12],i.foreL=[1.25-e*.3,0,0],i.foreR=[1.25+e*.3,0,0],i.braid=[-.25-Math.abs(a)*.2,0,e*.18],i.scarf=[Math.sin(t*9)*.08,Math.sin(t*7)*.18,0];break}case`jump`:i.spine=[-.12,0,0],i.thighL=[1.25,0,0],i.shinL=[-1.6,0,0],i.thighR=[.35,0,0],i.shinR=[-1.15,0,0],i.armL=[1.9,0,-.35],i.armR=[-.5,0,.5],a(`fore`,.7),i.braid=[-.5,0,0],r.mouth=[1.1,1.8];break;case`fall`:i.thighL=[.55,0,0],i.shinL=[-.6,0,0],i.thighR=[.2,0,0],i.shinR=[-.35,0,0],a(`arm`,.35,1),a(`fore`,.45),i.braid=[-.9,0,0];break;case`slide`:r.lift=-.65,i.hips=[.25,0,0],i.spine=[.85,0,0],i.chest=[.3,0,0],i.neck=[-.5,0,0],i.head=[-.6,0,0],i.thighL=[1.35,0,0],i.shinL=[-.05,0,0],i.thighR=[1.8,0,0],i.shinR=[-1.3,0,0],i.footR=[.5,0,0],i.scarf=[-1.4,0,0],i.armL=[-.75,0,-.55],i.armR=[.3,0,.7],a(`fore`,.35),i.braid=[-1.6,0,0];break;case`stumble`:{let e=Math.sin(t*22);r.lift=-.08,i.spine=[-.55,0,e*.12],i.head=[.35,0,0],i.thighL=[.9,0,0],i.shinL=[-1,0,0],i.thighR=[-.45,0,0],i.shinR=[-.9,0,0],i.armL=[1.4+e*.9,0,-.9],i.armR=[1.4-e*.9,0,.9],r.mouth=[1,2.4];break}case`crash`:r.lift=-.66,i.spine=[.22,0,0],i.head=[-.1,Math.sin(t*5)*.25,Math.sin(t*5+1.5)*.2],i.thighL=[1.55,0,-.28],i.thighR=[1.55,0,.28],a(`shin`,-.1),a(`arm`,-.55,.45),a(`fore`,.15),r.mouth=[.8,2.2];break;case`board`:r.lift=-.13,i.root=[0,-1.15,0],i.spine=[-.2,.25,0],i.head=[.05,.8,0],i.thighL=[.5,0,-.4],i.thighR=[.5,0,.4],a(`shin`,-.85),a(`foot`,.3),i.armL=[.2,0,-1.05],i.armR=[.2,0,1.05],a(`fore`,.35),i.braid=[-.5,0,0];break;case`fly`:i.root=[-.5,0,0],i.head=[.4,0,0],i.thighL=[-.15,0,0],i.thighR=[.15,0,0],a(`shin`,-.35),a(`arm`,-.25,.35),a(`fore`,.3),i.braid=[-.7,0,0];break;case`celebrate`:{let e=Math.abs(Math.sin(t*5.2));r.lift=e*.12,i.head=[.12,0,0],a(`arm`,.25,2.5),a(`fore`,.5+e*.4),a(`shin`,-(1-e)*.35),r.mouth=[1.45,1.8];break}case`wave`:r.lift=o*.005,i.armR=[.2,0,2.35],i.foreR=[.3,0,Math.sin(t*8)*.45+.25],i.armL=[0,0,-.12],i.head=[0,0,-.1],r.mouth=[1.4,1.2];break;case`glide`:case`whistle`:case`halt`:case`clap`:case`wobble`:if(r.lift=-.07+Math.sin(t*2.6)*.012,i.spine=[-.1,0,0],i.thighL=[.35,0,-.14],i.thighR=[.05,0,.14],i.shinL=[-.5,0,0],i.shinR=[-.3,0,0],a(`arm`,.15,.4),a(`fore`,.5),e===`whistle`)i.armL=[.9,0,.2],i.foreL=[1.85,0,0],i.head=[.08,0,0],r.mouth=[.5,1.8];else if(e===`halt`)i.armR=[1.5,0,.25],i.foreR=[.55,0,0],r.mouth=[1.3,1];else if(e===`clap`){let e=Math.abs(Math.sin(t*8))*.4;i.armL=[1,0,.1+e*.5],i.armR=[1,0,-.1-e*.5],i.foreL=[.9,0,e],i.foreR=[.9,0,-e],r.mouth=[1.45,1.3]}else if(e===`wobble`){let e=Math.sin(t*11);i.spine=[.2,0,e*.3],i.armL=[.4+e,0,-1.1],i.armR=[.4-e,0,1.1],r.mouth=[.9,2]}}return r}function Op(e,t,n){for(let r of Object.keys(e.bones)){if(r===`eyes`||r===`mouth`)continue;let i=e.bones[r],[a,o,s]=t.turn[r]??[0,0,0];i.rotation.x+=(a-i.rotation.x)*n,i.rotation.y+=(o-i.rotation.y)*n,i.rotation.z+=(s-i.rotation.z)*n}let r=e.bones.hips;r.position.y+=(e.rest.hips[1]+t.lift-r.position.y)*n,e.bones.mouth.scale.set(t.mouth[0],t.mouth[1],1)}function kp(e,t){e.bones.eyes.scale.y=t%3.4>3.27?.12:1}function Ap(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Mi;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=jp(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=jp(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function jp(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new vi(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Mp=[[`root`,null,0,0,0],[`hips`,`root`,0,.86,0],[`spine`,`hips`,0,.98,0],[`chest`,`spine`,0,1.14,0],[`neck`,`chest`,0,1.36,0],[`head`,`neck`,0,1.43,0],[`eyes`,`head`,0,1.558,-.1],[`mouth`,`head`,0,1.48,-.1],[`braid`,`head`,0,1.5,.08],[`scarf`,`chest`,0,1.34,.08],[`armL`,`chest`,-.19,1.3,0],[`foreL`,`armL`,-.215,1.05,0],[`armR`,`chest`,.19,1.3,0],[`foreR`,`armR`,.215,1.05,0],[`thighL`,`hips`,-.095,.84,0],[`shinL`,`thighL`,-.095,.46,0],[`footL`,`shinL`,-.095,.1,0],[`thighR`,`hips`,.095,.84,0],[`shinR`,`thighR`,.095,.46,0],[`footR`,`shinR`,.095,.1,0]],Np=Mp.map(e=>e[0]);function Pp(e){let t=e.geometry,n=t.getAttribute(`position`),r=Np.indexOf(e.bone),i=e.blend?Np.indexOf(e.blend.to):r,a=new Uint16Array(n.count*4),o=new Float32Array(n.count*4);for(let t=0;t<n.count;t++){let s=0;e.blend&&(s=.5*Math.max(1-Math.abs(n.getY(t)-e.blend.at)/e.blend.range,0)),a[t*4]=r,a[t*4+1]=i,o[t*4]=1-s,o[t*4+1]=s}return t.setAttribute(`skinIndex`,new yi(a,4)),t.setAttribute(`skinWeight`,new K(o,4)),t}function Fp(e){let t={},n={},r={};for(let[e,i,a,o,s]of Mp){let c=new Pa;c.name=e,r[e]=[a,o,s];let l=i?r[i]:[0,0,0];n[e]=[a-l[0],o-l[1],s-l[2]],c.position.set(...n[e]),t[e]=c,i&&t[i].add(c)}let i=Ap(e.map(Pp));if(!i)throw Error(`character parts do not match`);let a=new Na(i,new Fo({vertexColors:!0,side:2}));return a.add(t.root),a.updateMatrixWorld(!0),a.bind(new Ra(Np.map(e=>t[e]))),a.frustumCulled=!1,{mesh:a,bones:t,rest:n,triangles:i.getAttribute(`position`).count/3}}var Ip=new Fo({color:0xf6f4ff}),Lp=new Fo({color:8080864,emissive:2035530}),Rp=new Fo({color:0xffc83d,emissive:5585408}),zp=new Fo({color:0xff7a1a}),Bp=new ua({color:1971264}),Vp=new so(.045,.045,.035,10).rotateZ(Math.PI/2);function Hp(){let e=new Ar,t=new q(new ao(.13,.1,.3),Ip),n=new q(new ao(.15,.06,.16),Lp);n.position.set(0,.07,.05);let r=new q(new ao(.02,.035,.2),Rp);r.position.set(.07,.01,0);let i=r.clone();i.position.x=-.07;let a=new q(new ao(.1,.025,.32),Bp);a.position.y=-.06;let o=new q(new So(.035,8,6),zp);o.position.set(0,-.045,-.17),e.add(t,n,r,i,a,o);let s=[];for(let t of[-.11,-.04,.04,.11]){let n=new q(Vp,Rp);n.position.set(0,-.095,t),s.push(n),e.add(n)}return e.userData.wheels=s,e.position.set(0,-.02,-.03),e}function Up(e,t){for(let n of e.userData.wheels)n.rotation.x+=t}var Wp=new Fo({color:0xf6f4ff}),Gp=new Fo({color:8080864,emissive:2035530}),Kp=new Fo({color:2414310,emissive:677216}),qp=new Fo({color:0xffc83d,emissive:5585408}),Jp=new ua({color:8386303}),Yp=new ua({color:1971264,side:1}),Xp=new ua({color:0xff8a1f});function Zp(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);if(n){let t=n.createRadialGradient(32,32,2,32,32,31);t.addColorStop(0,`rgba(${e},0.85)`),t.addColorStop(1,`rgba(${e},0)`),n.fillStyle=t,n.fillRect(0,0,64,64)}return new to(t)}var Qp=Zp(`90,240,255`);function $p(){let e=new Ar,t=new q(new ao(.2,.24,.38),Yp);t.position.set(0,.07,0);let n=new q(new ao(.15,.05,.34),Wp);n.position.y=-.04;let r=new q(new ao(.155,.025,.14),Jp);r.position.set(0,-.04,.02);let i=new q(new ao(.14,.09,.16),Wp);i.position.set(0,.025,-.09);let a=new q(new ao(.14,.12,.14),Gp);a.position.set(0,.05,.03);let o=new q(new ao(.15,.1,.12),Kp);o.position.set(0,.15,.08);let s=new q(new ao(.01,.025,.1),qp);s.position.set(.078,.06,.02),s.rotation.x=.5;let c=s.clone();c.rotation.x=-.5,c.position.z=.09;let l=s.clone();l.position.x=-.078;let u=c.clone();u.position.x=-.078;let d=new q(new co(.035,.16,8).rotateX(Math.PI),Xp);d.position.set(0,-.14,.12),d.name=`jet`;let f=new ra(new Ui({map:Qp,transparent:!0,depthWrite:!1}));return f.scale.set(.6,.6,1),f.position.y=-.06,e.add(t,n,r,i,a,o,s,c,l,u,d,f),e.position.set(0,-.01,-.02),e}function em(){return $p()}function tm(e,t,n,r){let i=e.getObjectByName(`jet`);if(!i)return;let a=(n?1.5:.8)*(r?1:.85+Math.sin(t*40)*.25);i.scale.set(1,a,1),i.position.y=-.1-.06*a}function nm(){let e=new Ar,t=new Ar;for(let e of[-.17,.17]){let n=$p();n.scale.setScalar(1.7),n.position.set(e,.3,0),n.rotation.y=e<0?.15:-.15,n.getObjectByName(`jet`).visible=!1,t.add(n)}let n=new ra(new Ui({map:Qp,transparent:!0,depthWrite:!1}));n.scale.set(1.7,1.7,1),n.position.y=.35;let r=new q(new yo(.05),Jp);return e.add(n,t,r),e.userData.tick=e=>{t.rotation.y=e*1.3,r.position.set(Math.cos(e*3)*.5,.35+Math.sin(e*4)*.3,Math.sin(e*3)*.5)},e}var rm=N.sneakersGiftHeightM-.3;function im(e){return e.down?`crash`:e.home?e.celebrate?`celebrate`:`idle`:e.flying?`fly`:e.sliding?`slide`:e.board||e.rolling?`board`:e.stumbling?`stumble`:e.grounded?`run`:e.rising?`jump`:`fall`}var am=class{constructor(e){y(this,`object`,new Ar),y(this,`rig`,void 0),y(this,`id`,null),y(this,`time`,0),y(this,`phase`,0),y(this,`flash`,0),y(this,`board`,new q(Zu([{y:0,rx:.24,rz:.62,n:3},{y:.06,rx:.3,rz:.7,n:3}],24),new Fo)),y(this,`stripe`,new ua),y(this,`jet`,new Ar),y(this,`flames`,[]),y(this,`stars`,new Ar),y(this,`skates`,[]),y(this,`kicks`,[]);for(let e of[-.12,.12]){let t=new q(X(Zu([{y:0,rx:.07,rz:.07},{y:.42,rx:.09,rz:.09},{y:.5,rx:.03,rz:.03}],12),3114720),new Fo({vertexColors:!0})),n=new q(Zu([{y:-.32,rx:.005,rz:.005},{y:0,rx:.06,rz:.06}],10),new ua({color:0xffb020}));t.position.set(e*1.3,.92,.34),n.position.set(e*1.3,.92,.34),t.scale.set(1.35,1.2,1.35),n.scale.set(1.8,3.2,1.8),this.flames.push(n),this.jet.add(t,n)}let t=new yo(.07),n=new ua({color:0xffd23f});for(let e=0;e<4;e++){let r=new q(t,n);r.position.set(Math.cos(e*Math.PI/2)*.28,0,Math.sin(e*Math.PI/2)*.28),this.stars.add(r)}let r=new q(new ao(.12,.02,1.1),this.stripe);r.position.y=.065,this.board.add(r),this.object.add(this.board,this.jet,this.stars),this.setRunner(e),this.setBoard(`#ffc83d`,`#ee5a36`)}setBoard(e,t){let n=this.board.material;n.color.set(e),n.emissive.set(e).multiplyScalar(.2),this.stripe.color.set(t)}get runner(){return this.id}setRunner(e){e!==this.id&&(this.rig&&(this.object.remove(this.rig.mesh),this.rig.mesh.geometry.dispose(),this.rig.mesh.skeleton.dispose()),this.id=e,this.rig=Fp(pd(e)),this.object.add(this.rig.mesh),this.skates=[Hp(),Hp()],this.rig.bones.footL.add(this.skates[0]),this.rig.bones.footR.add(this.skates[1]),this.skates.forEach(e=>e.visible=!1),this.kicks=[em(),em()],this.rig.bones.footL.add(this.kicks[0]),this.rig.bones.footR.add(this.kicks[1]),this.kicks.forEach(e=>e.visible=!1))}update(e,t){this.time+=t,this.phase+=t*Math.PI*2*(1.9+Math.max(e.speed01,0)*1.1);let n=im(e);Op(this.rig,Dp(n,this.time,this.phase),1-Math.exp(-(n===`slide`?30:18)*t)),kp(this.rig,this.time),this.object.position.set(e.x,e.y,0),this.object.rotation.z=-e.lean*.16,this.rig.mesh.rotation.y=e.home?Math.PI-.25:0;let r=e.rolling&&!e.flying;this.rig.mesh.position.y=e.board&&!e.sliding?.14:r?.09:0;let i=e.sneakers&&!r&&!e.flying&&!e.home;this.kicks.forEach(t=>{t.visible=i,i&&tm(t,this.time,!e.grounded,!1)}),this.skates.forEach(n=>{n.visible=r&&!e.home,n.visible&&Up(n,t*14*(1+Math.max(e.speed01,0)))}),this.rig.mesh.visible=!e.shielded||++this.flash%8<4,this.board.visible=e.board,this.board.position.y=.06,this.jet.visible=e.flying,e.flying&&(this.flames.forEach((e,t)=>e.scale.set(1.7+Math.sin(this.time*38+t)*.35,3+Math.sin(this.time*31+t*2)*.9,1.7+Math.cos(this.time*33+t)*.35)),this.rig.mesh.position.y+=Math.sin(this.time*5)*.07,this.object.rotation.z=-e.lean*.3),this.object.scale.setScalar(e.flying?1.3:1),this.stars.visible=e.down,this.stars.position.y=1.2,this.stars.rotation.y=this.time*4}},om=e=>parseInt(e.slice(1),16),sm=[`mumbai`,`chennai`,`kolkata`];function cm(e,t,n){let r=r=>Math.round((e>>r&255)*(1-n)+(t>>r&255)*n)<<r;return r(16)|r(8)|r(0)}function lm(e,t){let n=$d.cities.find(t=>t.id===e),r=l.styles.find(e=>e.id===t),i=t===`neon-monsoon`,a=t===`sunrise-jaali`,o=sm.includes(e)?4038596:cm(om(n.edge),om(n.deck),.45),s={key:`${e}/${t}`,city:e,style:t,sky:[om(n.sky[0]),om(n.sky[1])],fog:om(n.fog),deck:om(n.deck),lane:om(n.lane),edge:om(n.edge),rail:om(n.rail),ground:o,buildings:n.buildings.map(om),kit:n.buildingKit,localName:n.localName,train:{body:om(n.train.body),upper:om(n.train.upper),stripe:om(n.train.stripe),roof:om(n.train.roof)},light:{sky:0xffffff,ground:6972536,amount:1.6,sun:0xffffff,sunAmount:1.4},night:!1,barrier:om(r.obstacleO1)};if(!i&&!a)return s;let c=i?1776189:0xf2b27a,u=i?.55:.22;return{...s,sky:[om(r.sky[0]),om(r.sky[1])],fog:om(r.fog),deck:cm(om(r.deck),s.deck,.12),lane:om(r.laneRail),edge:om(r.edgeRail),rail:om(r.edgeRail),ground:cm(o,c,u+.15),buildings:s.buildings.map(e=>cm(e,c,u)),night:i,light:i?{sky:0xb9a8ff,ground:2761296,amount:2.5,sun:0x9fd8ff,sunAmount:1.4}:{sky:0xffe2b8,ground:9067080,amount:1.5,sun:0xffc98a,sunAmount:1.6}}}var um=()=>lm(hd[1],`candy-circuit`),dm=.02,fm=class{constructor(){y(this,`object`,new Ar),y(this,`shadow`,new q(new oo(.42,20).rotateX(-Math.PI/2),new ua({color:1971264,transparent:!0,depthWrite:!1}))),y(this,`dots`,new qa(new So(.026,6,4),new ua({color:0xffffff,transparent:!0,opacity:.85}),of.dots)),y(this,`puff`,new q(new So(.2,10,7),new ua({color:0xffffff,transparent:!0,depthWrite:!1}))),y(this,`ring`,new q(new xo(.8,1,28).rotateX(-Math.PI/2),new ua({color:0xffffff,transparent:!0,depthWrite:!1}))),y(this,`matrix`,new W),y(this,`white`,new G(0xffffff)),y(this,`gold`,new G(of.gold)),y(this,`puffLeft`,0),y(this,`ringLeft`,0),y(this,`squashLeft`,0),y(this,`x`,0),y(this,`z`,0),this.dots.frustumCulled=!1;for(let e of[this.shadow,this.dots,this.puff,this.ring])e.visible=!1;this.shadow.scale.set(1.15,1,1.5),this.object.add(this.shadow,this.dots,this.puff,this.ring)}takeOff(e,t){this.puffLeft=of.puffSec,this.x=e,this.z=t}land(e,t,n){this.ringLeft=of.ringSec,this.squashLeft=of.squashSec,this.x=e,this.z=t,this.ring.material.color.copy(n?this.gold:this.white)}update(e,t,n,i){this.puffLeft=Math.max(this.puffLeft-n,0),this.ringLeft=Math.max(this.ringLeft-n,0),this.squashLeft=Math.max(this.squashLeft-n,0);let a=e.y-t,o=!e.home&&!e.down&&(e.flying||a>.03),s=e.flying?1:Math.min(a/Math.max(e.apexM,r.jumpApexM),1);if(this.shadow.visible=o,o){let n=1-(1-of.shadowMinScale)*s;this.shadow.position.set(e.x,t+dm,0),this.shadow.scale.set(1.15*n,1,1.5*n),this.shadow.material.opacity=of.shadowOpacity*(1-.6*s)}if(this.dots.visible=o&&!e.flying&&a>.2,this.dots.visible){for(let n=0;n<of.dots;n++)this.matrix.makeTranslation(e.x,t+dm+(n+.5)/of.dots*(a-.05),0),this.dots.setMatrixAt(n,this.matrix);this.dots.instanceMatrix.needsUpdate=!0}if(this.puff.visible=this.puffLeft>0,this.puff.visible){let e=1-this.puffLeft/of.puffSec;this.puff.position.set(this.x,this.z+.12,.05),this.puff.scale.set(.8+e*1.6,.5+e*.5,.8+e*1.6),this.puff.material.opacity=.75*(1-e)}if(this.ring.visible=this.ringLeft>0,this.ring.visible){let e=1-this.ringLeft/of.ringSec;this.ring.position.set(this.x,this.z+dm+.01,0),this.ring.scale.setScalar(.3+e*1.3),this.ring.material.opacity=.85*(1-e)}let c=+(this.squashLeft>0&&!i);return{x:1+(of.squashX-1)*c,y:1-(1-of.squashY)*c}}},pm=class{constructor(e){y(this,`cfg`,void 0),y(this,`camera`,new _s(60,1,.1,200)),y(this,`x`,0),y(this,`shakeLeft`,0),y(this,`shakeTime`,0),y(this,`shakeSize`,0),y(this,`dipLeft`,0),y(this,`lift`,0),y(this,`soar`,0),this.cfg=e}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}dip(){this.dipLeft=of.dipSec}shake(e,t){this.shakeLeft=this.shakeTime=e,this.shakeSize=t}update(e,t,n,r,i=!1){let a=this.cfg;this.soar+=(+!!i-this.soar)*(1-Math.exp(-3*r)),this.lift+=(Math.max(t-1.8,0)*1.45-this.lift)*(1-Math.exp(-a.followRate*r)),this.x+=(e*a.followX-this.x)*(1-Math.exp(-a.followRate*r));let o=Nn.degToRad(a.minHorizontalFov)/2,s=Nn.radToDeg(2*Math.atan(Math.tan(o)/this.camera.aspect)),c=Math.max(Nn.lerp(a.fovSlow,a.fovFast,n),s+(a.fovFast-a.fovSlow)*n*.5)+this.soar*4;Math.abs(c-this.camera.fov)>.01&&(this.camera.fov=c,this.camera.updateProjectionMatrix());let l=this.soar;if(this.camera.position.set(this.x,a.height+this.lift+l*3.6,a.back-l*2.4),this.camera.lookAt(this.x,Nn.lerp(a.lookHeight+this.lift,.5,l),Nn.lerp(-a.lookAhead,-2.5,l)),this.dipLeft>0&&(this.dipLeft=Math.max(this.dipLeft-r,0),this.camera.position.y-=of.dipM*Math.sin(this.dipLeft/of.dipSec*Math.PI)),this.shakeLeft>0){this.shakeLeft=Math.max(this.shakeLeft-r,0);let e=this.shakeSize*(this.shakeLeft/this.shakeTime);this.camera.position.x+=Math.sin(this.shakeLeft*90)*e,this.camera.position.y+=Math.cos(this.shakeLeft*70)*e}}portrait(e,t=!1,n=!1){if(n){this.camera.fov=38,this.camera.updateProjectionMatrix(),this.camera.position.set(e-.4,1.25,5),this.camera.lookAt(e-.4,.95,0);return}let r=Nn.degToRad(34)/2,i=Math.max(42,Nn.radToDeg(2*Math.atan(Math.tan(r)/this.camera.aspect)));Math.abs(i-this.camera.fov)>.01&&(this.camera.fov=i,this.camera.updateProjectionMatrix());let a=e-(t?0:.4),o=this.camera.aspect>1.4,s=!o&&this.camera.aspect>.52;this.camera.position.set(a,1.55,s&&!t?5.6:4.4);let c=o&&!t?1.25:0;this.camera.position.x+=c,this.camera.lookAt(a+c,o?.85:t?.45:s?-.15:.1,0)}reset(){this.x=this.lift=0,this.shakeLeft=this.dipLeft=0}},mm=320,hm=9,gm=class{constructor(){y(this,`object`,new qa(new so(.3,.3,.08,14).rotateX(Math.PI/2),new Fo({color:0xffc928,emissive:6965760}),mm)),y(this,`matrix`,new W),this.object.frustumCulled=!1,this.object.count=0}update(e,t,n,i){let a=0;for(let o of e){if(o.taken||a>=mm)continue;this.matrix.makeRotationY(n*Math.PI*2+o.at*.4);let e=r.lanesX[o.lane],s=o.y,c=o.at-t;if(i&&c>0&&c<hm){let t=1-c/hm;e+=(i.x-e)*t,s+=(i.y+.8-s)*t}this.matrix.setPosition(e,s,-c),this.object.setMatrixAt(a++,this.matrix)}this.object.count=a,this.object.instanceMatrix.needsUpdate=!0}},_m=.2,vm=.3,ym=.5,bm=6,xm=22,Sm=220,Cm=26,wm=.9;function Tm(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);if(t){let e=t.createRadialGradient(32,32,2,32,32,31);e.addColorStop(0,`rgba(255,255,255,1)`),e.addColorStop(.45,`rgba(255,255,255,0.65)`),e.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=e,t.fillRect(0,0,64,64)}return new to(e)}var Em=28,Dm=.8,Om=.4,km=8,Am=new G(0xffa31a),jm=new G(0xff5fa8),Mm=new G(0xffa040),Nm=new G(7827852),Pm=class{constructor(){y(this,`object`,new Ar),y(this,`sparks`,new qa(new yo(.06),new ua({color:0xffd23f}),bm)),y(this,`dust`,[0,1].map(()=>new q(new So(.16,8,6),new ua({color:0xffffff,transparent:!0})))),y(this,`flash`,new q(new So(1,16,10),new ua({color:2945760,transparent:!0}))),y(this,`lines`,new qa(new ao(.03,.03,3),new ua({color:0xffffff,transparent:!0,opacity:.55}),xm)),y(this,`rain`,new qa(new ao(.012,.5,.012),new ua({color:0xbfe8ff,transparent:!0,opacity:.5}),Sm)),y(this,`smoke`,Array.from({length:Cm},()=>new ra(new Ui({map:Tm(),transparent:!0,depthWrite:!1})))),y(this,`smokeDrift`,Array.from({length:Cm},()=>[0,0])),y(this,`smokeAge`,Array.from({length:Cm},()=>wm)),y(this,`petals`,new qa(new bo(.14,.09),new ua({side:2}),Em)),y(this,`ring`,new q(new xo(.85,1,28),new ua({color:0xfff0a0,transparent:!0,side:2}))),y(this,`wheelSparks`,new qa(new yo(.035),new ua({color:0xffd23f}),km)),y(this,`trail`,new q(new bo(.34,4).rotateX(-Math.PI/2),new ua({color:0x9b6bff,transparent:!0,opacity:.2,depthWrite:!1}))),y(this,`petalLeft`,0),y(this,`petalAt`,[0,0]),y(this,`ringLeft`,0),y(this,`smokeNext`,0),y(this,`smokeClock`,0),y(this,`seeds`,[]),y(this,`matrix`,new W),y(this,`scaleVec`,new H),y(this,`burst`,0),y(this,`landed`,0),y(this,`broke`,0),y(this,`wasGrounded`,!0),y(this,`time`,0),y(this,`rainy`,!1),y(this,`calm`,!1),y(this,`low`,!1);let e=kd(11);for(let t=0;t<Sm;t++)this.seeds.push([e(),e(),e()]);for(let e of[this.sparks,this.lines,this.rain])e.frustumCulled=!1;this.smoke.forEach(e=>e.visible=!1),this.petals.visible=this.ring.visible=this.wheelSparks.visible=this.trail.visible=!1,[this.petals,this.wheelSparks].forEach(e=>e.frustumCulled=!1),[Am,jm].forEach((e,t)=>{for(let n=t;n<Em;n+=2)this.petals.setColorAt(n,e)}),this.object.add(this.petals,this.ring,this.wheelSparks,this.trail,this.sparks,...this.smoke,...this.dust,this.flash,this.lines,this.rain)}coin(){this.burst=_m}giftBurst(e,t){this.calm||(this.petalLeft=Dm,this.ringLeft=Om,this.petalAt=[e,t+1])}boardBreak(){this.broke=ym}update(e,t){if(this.time+=t,e.grounded&&!this.wasGrounded&&!e.home&&(this.landed=vm),this.wasGrounded=e.grounded,this.burst=Math.max(this.burst-t,0),this.landed=Math.max(this.landed-t,0),this.broke=Math.max(this.broke-t,0),this.sparks.visible=this.burst>0,this.sparks.visible){let t=1-this.burst/_m;for(let n=0;n<bm;n++){let r=n/bm*Math.PI*2;this.matrix.makeTranslation(e.x+Math.cos(r)*(.2+t*.5),e.y+.9+Math.sin(r)*(.2+t*.5),-.3),this.sparks.setMatrixAt(n,this.matrix)}this.sparks.instanceMatrix.needsUpdate=!0}if(this.dust.forEach((t,n)=>{t.visible=this.landed>0;let r=1-this.landed/vm;t.position.set(e.x+(n?1:-1)*(.15+r*.4),e.y+.1,.1),t.scale.setScalar(.5+r),t.material.opacity=.7*(1-r)}),this.smokeClock+=t,e.flying&&!this.calm&&this.smokeClock>=.03){this.smokeClock=0;let t=this.smokeNext++%Cm;this.smokeAge[t]=0,this.smoke[t].position.set(e.x+(this.smokeNext%2?.2:-.2),e.y+.6,.45),this.smokeDrift[t]=[(Math.random()-.5)*1.2,.3+Math.random()*.5]}if(this.smoke.forEach((e,n)=>{this.smokeAge[n]+=t;let r=this.smokeAge[n]/wm;if(e.visible=r<1,!e.visible)return;let[i,a]=this.smokeDrift[n];e.position.z+=t*20,e.position.x+=t*i*r,e.position.y+=t*a,e.scale.setScalar(.5+r*3.2);let o=e.material;o.color.copy(Mm).lerp(Nm,Math.min(r*6,1)),o.opacity=Math.min(r*12,1)*.95*(1-r)**1.2}),this.petalLeft=Math.max(this.petalLeft-t,0),this.ringLeft=Math.max(this.ringLeft-t,0),this.petals.visible=this.petalLeft>0,this.petals.visible){let e=1-this.petalLeft/Dm;for(let t=0;t<Em;t++){let[n,r,i]=this.seeds[t],a=n*Math.PI*2,o=(.4+r)*e*1.8;this.matrix.makeRotationZ(a+e*6*i).setPosition(this.petalAt[0]+Math.cos(a)*o,this.petalAt[1]+Math.sin(a)*o*.8-e*e*.9,.4+i*.2),this.matrix.scale(this.scaleVec.setScalar(1-e*.7)),this.petals.setMatrixAt(t,this.matrix)}this.petals.instanceMatrix.needsUpdate=!0,this.petals.instanceColor&&(this.petals.instanceColor.needsUpdate=!0)}if(this.ring.visible=this.ringLeft>0,this.ring.visible){let e=1-this.ringLeft/Om;this.ring.position.set(this.petalAt[0],this.petalAt[1],.3),this.ring.scale.setScalar(.3+e*1.6),this.ring.material.opacity=.9*(1-e)}let n=e.rolling&&!e.flying&&!e.home&&!e.down&&!this.calm;if(this.wheelSparks.visible=n&&e.grounded,this.wheelSparks.visible){for(let t=0;t<km;t++){let n=(this.time*3+t/km)%1,[r,i]=this.seeds[t+40];this.matrix.makeTranslation(e.x+(t%2?.1:-.1)+(r-.5)*.2,e.y+.06+i*.12*n,.1+n*.9),this.matrix.scale(this.scaleVec.setScalar(1-n)),this.wheelSparks.setMatrixAt(t,this.matrix)}this.wheelSparks.instanceMatrix.needsUpdate=!0}if(this.trail.visible=n&&e.grounded&&!this.low,this.trail.visible&&this.trail.position.set(e.x,e.y+.03,2.7),this.flash.visible=this.broke>0,this.flash.visible){let t=1-this.broke/ym;this.flash.position.set(e.x,e.y+.8,0),this.flash.scale.setScalar(.4+t*2.2),this.flash.material.opacity=.55*(1-t)}if(this.lines.visible=!this.calm&&!this.low&&!e.home&&!e.down&&(e.speed01>.7||e.flying||e.rolling),this.lines.visible){for(let t=0;t<xm;t++){let[n,r,i]=this.seeds[t],a=t%2?1:-1,o=(i*30+this.time*55)%30-24;this.matrix.makeTranslation(e.x*.5+a*(3.6+n*3),.4+e.y+r*5,o),this.lines.setMatrixAt(t,this.matrix)}this.lines.instanceMatrix.needsUpdate=!0}if(this.rain.visible=this.rainy&&!this.calm&&!this.low,this.rain.visible){for(let e=0;e<Sm;e++){let[t,n,r]=this.seeds[e],i=9-(n*12+this.time*14)%12;this.matrix.makeTranslation((t-.5)*22,i,5-r*40),this.rain.setMatrixAt(e,this.matrix)}this.rain.instanceMatrix.needsUpdate=!0}}},Fm=.7,Im=4;function Lm(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);if(t){t.fillStyle=`#ee4f98`,t.fillRect(0,0,64,64),t.fillStyle=`#ffffff`;for(let e=8;e<64;e+=16)for(let n=e/16%2?0:8;n<72;n+=16)t.fillRect(n-2,e-2,4,4)}return new to(e)}function Rm(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t&&(t.beginPath(),t.arc(32,32,28,0,Math.PI*2),t.fillStyle=`#ffffff`,t.fill(),t.lineWidth=5,t.strokeStyle=`#2a1457`,t.stroke(),t.fillStyle=`#2a1457`,t.font=`bold 40px sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`?`,32,35));let n=new ra(new Ui({map:new to(e),depthTest:!1}));return n.scale.set(.34,.34,1),n.renderOrder=3,n}function zm(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);if(t){let e=t.createRadialGradient(32,32,2,32,32,31);e.addColorStop(0,`rgba(255,230,150,0.8)`),e.addColorStop(1,`rgba(255,230,150,0)`),t.fillStyle=e,t.fillRect(0,0,64,64)}let n=new ra(new Ui({map:new to(e),transparent:!0,depthWrite:!1}));return n.scale.set(1.6,1.6,1),n}function Bm(){let e=new Ar,t=new Ar,n=new q(new ao(Fm,Fm*.8,Fm),new Fo({map:Lm()})),r=new q(new ao(Fm*1.12,Fm*.8*1.14,Fm*1.12),new ua({color:1971264,side:1})),i=new Fo({color:0xffc83d,emissive:5585408}),a=new q(new ao(Fm*1.02,Fm*.82,Fm*.14),i),o=new q(new ao(Fm*.14,Fm*.82,Fm*1.02),i),s=new So(.15,10,8),c=new q(s,i),l=new q(s,i);c.position.set(-.14,.33999999999999997,0),l.position.set(.14,.33999999999999997,0),c.scale.set(1,.6,.7),l.scale.set(1,.6,.7);let u=new q(new So(.07,8,6),i);u.position.y=.31999999999999995;let d=Rm();d.position.set(0,.02,Fm*.55),t.add(r,n,a,o,c,l,u),t.position.y=.35,d.position.y=.37,e.add(t,d,zm()),e.children[2].position.y=.4;let f=[],p=new ua({color:new G(0xfff0a0)});for(let t=0;t<Im;t++){let t=new q(new yo(.05),p);f.push(t),e.add(t)}return e.userData.tick=e=>{t.rotation.y=e*1.1,d.visible=Math.cos(t.rotation.y)>-.2,f.forEach((t,n)=>{let r=e*2.2+n*Math.PI/2;t.position.set(Math.cos(r)*.55,.4+Math.sin(e*3+n)*.3,Math.sin(r)*.55),t.scale.setScalar(.6+.6*Math.abs(Math.sin(e*5+n*1.7)))})},e}var Vm=Kf.heightM-.35,Hm=[`lassi`,`watch`,`diya`,`festival`,`badge`],Um=(e,t=0)=>new Fo({color:e,emissive:t});function Wm(e){let t=new Ar,n=new Ar;if(t.add(n),e===`lassi`){let e=new q(new so(.3,.2,.62,14),Um(0xfff3d6,4864544)),t=new q(new so(.3,.3,.06,14),Um(0xffb7d5,6955072));t.position.y=.32;let r=new q(new so(.03,.03,.5,6),Um(0xe8478f));r.position.set(.1,.55,0),r.rotation.z=-.25,n.add(e,t,r)}else if(e===`watch`){let e=new q(new so(.34,.34,.1,20),Um(0xfff6da,4206608));e.rotation.x=Math.PI/2;let t=new q(new Co(.36,.05,8,20),Um(0xffc83d,5914624)),r=new q(new so(.025,.025,.26,5),Um(1971264));r.position.set(0,.1,.07);let i=new q(new so(.07,.07,.1,8),Um(0xffc83d));i.position.y=.42,n.add(e,t,r,i)}else if(e===`diya`){let e=new q(new So(.34,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),Um(0xd9702a,4200960));e.rotation.x=Math.PI,e.position.y=.16;let r=new q(new co(.1,.34,8),new ua({color:0xffc83d}));r.position.y=.36,r.name=`flame`,n.add(e,r),t.userData.flame=r}else if(e===`festival`){let e=new q(new so(.38,.38,.08,20),Um(0xffc83d,5914624));e.rotation.x=Math.PI/2;let t=new q(new Co(.38,.05,8,20),Um(0xe8478f,5242912));n.add(e,t)}else{let e=new q(new so(.4,.3,.1,6),Um(8080864,1837648));e.rotation.x=Math.PI/2;let t=new q(new so(.16,.16,.14,5),Um(0xffc83d,5914624));t.rotation.x=Math.PI/2,n.add(e,t)}return t.userData.tick=e=>{n.rotation.y=e*2.2;let r=t.userData.flame;r&&r.scale.set(1,1+Math.sin(e*18)*.15,1)},t}var Gm=110,Km={magnet:[`MAGNET`,`#c2335f`],jetpack:[`JET`,`#1f6fd0`],sneakers:[`KICKS`,`#1fb6d6`],double:[`x2`,`#6b3fd4`]};function qm(e,t){let n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`);r&&(r.beginPath(),r.arc(64,64,58,0,Math.PI*2),r.fillStyle=t,r.fill(),r.lineWidth=8,r.strokeStyle=`#ffffff`,r.stroke(),r.fillStyle=`#ffffff`,r.font=`bold ${e.length>3?26:48}px sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,64,67));let i=new ra(new Ui({map:new to(n)}));return i.scale.set(1.4,1.4,1),i}function Jm(){let e=document.createElement(`canvas`);e.width=64,e.height=256;let t=e.getContext(`2d`);if(t){t.fillStyle=`rgba(40, 220, 255, 0.55)`,t.fillRect(0,0,64,256),t.strokeStyle=`#ffffff`,t.lineWidth=10;for(let e=40;e<256;e+=60)t.beginPath(),t.moveTo(10,e),t.lineTo(32,e-26),t.lineTo(54,e),t.stroke()}let n=new q(new bo(1.7,6).rotateX(-Math.PI/2),new ua({map:new to(e),transparent:!0}));return n.position.y=.04,n}function Ym(e,t=`A`){let n=new Ar;if(e===`gift`)return Bm();if(e===`sneakers`)return nm();if(Hm.includes(e))return Wm(e);if(e===`boost`)n.add(Jm());else if(e===`ring`){let e=new q(new Co(1,.12,8,28),new ua({color:0xffd23f}));e.position.y=1.2,n.add(e)}else if(e===`snake`){let e=new q(new wo(.28,.09,48,8),new Fo({color:0x9b4dff,emissive:2755168}));e.position.y=.8;let t=new q(new ao(.2,.16,.26),e.material);t.position.set(0,1.2,0),n.add(e,t)}else{let r=qm(...e===`letter`?[t,`#e8478f`]:Km[e]);r.position.y=1.2,n.add(r)}return n}var Xm=class{constructor(){y(this,`object`,new Ar),y(this,`pools`,new Map),y(this,`used`,new Map)}update(e,t,n,i=`A`){this.used.clear();for(let e of this.pools.values())for(let t of e)t.visible=!1;for(let a of e){if(a.done&&a.kind!==`boost`&&a.kind!==`ring`)continue;let e=a.at-t;if(e>Gm||e<-8)continue;let o=this.take(a.kind,a.kind===`letter`?i:void 0);o.visible=!0,o.position.set(r.lanesX[a.lane],0,-e-(a.kind===`boost`?3:0)),a.kind===`snake`?o.rotation.y=n*2:a.kind===`sneakers`?(o.position.y=rm+Math.sin(n*2.5)*.07,o.userData.tick(n)):Hm.includes(a.kind)?(o.position.y=1+Math.sin(n*2.5)*.07,o.userData.tick(n)):a.kind===`gift`?(o.position.y=Vm+Math.sin(n*2.5)*.07,o.userData.tick(n)):a.kind!==`boost`&&a.kind!==`ring`&&(o.position.y=Math.sin(n*4)*.12)}}take(e,t){let n=t?`${e}:${t}`:e,r=this.pools.get(n);r||this.pools.set(n,r=[]);let i=this.used.get(n)??0;this.used.set(n,i+1);let a=r[i];return a||(a=Ym(e,t),r.push(a),this.object.add(a)),a}},Zm=2.6,Qm=fe.chaser.hoverM,$m=class{constructor(){y(this,`object`,new Ar),y(this,`rig`,Fp(md())),y(this,`time`,0),y(this,`near`,0),y(this,`x`,0);let[e,t]=fe.chaser.boardM,n=new q(Zu([{y:-.09,rx:t*.4,rz:e*.46,n:3},{y:0,rx:t/2,rz:e/2,n:3}],24),new Fo({color:7028692})),r=new ua({color:2945760,transparent:!0,opacity:.85});for(let e of[-.26,.26]){let t=new q(new oo(.13,14).rotateX(Math.PI/2),r);t.position.set(0,-.1,e),this.object.add(t)}this.rig.mesh.scale.setScalar(fe.chaser.riderHeightM/fe.heightM),this.object.add(n,this.rig.mesh),this.object.visible=!1}update(e,t){this.time+=t;let n=e.down&&e.caught,r=!e.home&&e.runSec<Zm,i=e.home||n||e.chased||r;if(this.near+=(+!!i-this.near)*(1-Math.exp(-(i?6:1.6)*t)),this.object.visible=this.near>.04&&!e.preview,!this.object.visible)return;let a=e.home?e.celebrate?`clap`:`wave`:n?`halt`:e.chased?`whistle`:e.runSec>Zm?`wobble`:`glide`;Op(this.rig,Dp(a,this.time),1-Math.exp(-14*t)),kp(this.rig,this.time+1.7);let o=e.x>.5?-1:1,s=e.home?e.x-1.05:e.x+o*(n?1.05:1.2);this.x+=(s-this.x)*(1-Math.exp(-5*t));let c=e.home?.1:n?-.1:1.1+(1-this.near)*6,l=(e.home?.12:Qm)+Math.sin(this.time*3)*.03;this.object.position.set(this.x,l,c),this.object.rotation.set(0,e.home?Math.PI+.3:n?o*.9:0,-e.lean*.12)}},eh=64,th=e=>`#${e.toString(16).padStart(6,`0`)}`;function nh(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`);i.fillStyle=e,i.fillRect(0,0,128,128),i.strokeStyle=`rgba(30, 20, 64, 0.45)`,i.lineWidth=8,i.strokeRect(0,0,128,128);let a=(...e)=>{for(let[t,n]of[[`#1E1440`,22],[`#FFFFFF`,12]]){i.strokeStyle=t,i.lineWidth=n,i.lineJoin=i.lineCap=`round`,i.beginPath(),i.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)i.lineTo(e[t],e[t+1]);i.stroke()}};if(t===`up`&&a(24,88,64,40,104,88),t===`down`&&a(24,40,64,88,104,40),t===`both`&&(a(34,48,64,20,94,48),a(34,80,64,108,94,80)),t===`cross`&&(a(30,30,98,98),a(98,30,30,98)),t===`ramp`&&a(64,108,64,24,32,58,64,24,96,58),n)for(let e=6;e<128;e+=14)i.fillStyle=e/14%2<1?`#FF9A1F`:`#FFD23F`,i.beginPath(),i.arc(e,9+Math.sin(e/128*Math.PI)*6,7,0,Math.PI*2),i.fill();return r}function rh(e,t){let n=document.createElement(`canvas`);n.width=512,n.height=256;let r=n.getContext(`2d`),i=e.train,a=(e,t,n,i,a)=>{r.fillStyle=e,r.fillRect(t,n,i,a)},o=(e,t,n,i)=>{r.fillStyle=e,r.beginPath(),r.arc(t,n,i,0,Math.PI*2),r.fill()};a(th(i.upper),0,0,256,140),a(th(i.body),0,140,256,116),a(th(i.stripe),0,140,256,20),a(`#1c1830`,28,10,200,38),r.fillStyle=`#FFD23F`,r.font=`800 30px "Baloo 2", system-ui, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e.localName,128,31,190);for(let e of[24,134])a(th(i.stripe),e-4,56,106,78),a(`#27365c`,e,60,98,70),r.strokeStyle=`rgba(255,255,255,0.45)`,r.lineWidth=5,r.beginPath(),r.moveTo(e+14,122),r.lineTo(e+42,68),r.stroke();for(let e=10;e<256;e+=17)o(e/17%2<1?`#FF9A1F`:`#FFD23F`,e,54+Math.sin(e/256*Math.PI*3)*5,7);for(let e=0;e<8;e++)o(`#FFD23F`,128+Math.cos(e/8*Math.PI*2)*14,200+Math.sin(e/8*Math.PI*2)*14,8);o(`#E8337A`,128,200,9);for(let e of[52,204])t&&o(`rgba(255, 243, 107, 0.45)`,e,200,32),o(t?`#FFF36B`:`#c4c9d6`,e,200,t?21:17);for(let e=0;e<256;e+=22)r.fillStyle=e/22%2<1?`#ffffff`:th(i.stripe),r.beginPath(),r.moveTo(e,240),r.lineTo(e+22,240),r.lineTo(e+11,256),r.fill();a(th(i.upper),256,0,256,92),a(th(i.body),256,92,256,100),a(th(i.stripe),256,92,256,12);for(let e=266;e<500;e+=40)a(`#27365c`,e,26,28,50);for(let e=276;e<512;e+=48)o(th(i.stripe),e,148,9);a(th(i.roof),256,192,256,64);for(let e=270;e<512;e+=32)a(`rgba(30,20,64,0.25)`,e,198,6,52);return n}function ih(e){let t=new to(e);return t.colorSpace=Vt,t.anisotropy=4,t}function ah(e){let t=e.getAttribute(`uv`);for(let e=0;e<t.count;e++){let n=Math.floor(e/4),r=t.getX(e),i=t.getY(e);n>=4?t.setXY(e,r*.5,i):n<2?t.setXY(e,.5+r*.5,.25+i*.75):t.setXY(e,.5+r*.5,i*.25)}}function oh(e,t,n){let r=e/2,i=[],a=[],o=(e,t)=>{for(let n=2;n<e.length;n++)for(let r of[0,n-1,n])i.push(...e[r]),a.push(...t?t[r]:[.1,.1])};o([[-r,0,0],[r,0,0],[r,t,-n],[-r,t,-n]],[[0,0],[1,0],[1,1],[0,1]]),o([[r,0,0],[r,0,-n],[r,t,-n]]),o([[-r,0,0],[-r,t,-n],[-r,0,-n]]),o([[r,0,-n],[-r,0,-n],[-r,t,-n],[r,t,-n]]);let s=new Mi;return s.setAttribute(`position`,new K(i,3)),s.setAttribute(`uv`,new K(a,2)),s.computeVertexNormals(),s}function sh(e){let{bottomM:t,topM:n,depthM:r}=zd(e);if(e===`O7`)return oh(i.widthM,n,r);let a=new ao(i.widthM,n-t,r);return(e===`O5`||e===`O6`)&&ah(a),a.translate(0,(n+t)/2,-r/2)}function ch(e){let{bottomM:t,depthM:n}=zd(e),r=new ao(.1,t,.1),a=r.clone().translate(-i.widthM/2+.05,t/2,-n/2),o=r.translate(i.widthM/2-.05,t/2,-n/2),s=[...a.toNonIndexed().getAttribute(`position`).array,...o.toNonIndexed().getAttribute(`position`).array],c=[...a.toNonIndexed().getAttribute(`normal`).array,...o.toNonIndexed().getAttribute(`normal`).array],l=new Mi;return l.setAttribute(`position`,new K(s,3)),l.setAttribute(`normal`,new K(c,3)),l}var lh=[`O1`,`O2`,`O3`,`O4`,`O5`,`O6`,`O7`],uh=class{constructor(){y(this,`object`,new Ar),y(this,`meshes`,new Map),y(this,`posts`,new Map),y(this,`matrix`,new W);for(let e of lh){let t=new qa(sh(e),new Fo,eh);t.frustumCulled=!1,t.count=0,this.meshes.set(e,t),this.object.add(t)}for(let e of[`O2`,`O3`]){let t=new qa(ch(e),new Fo({color:5195376}),eh);t.frustumCulled=!1,t.count=0,this.posts.set(e,t),this.object.add(t)}}setTheme(e){let t={O1:()=>nh(th(e.barrier),`up`,!1),O2:()=>nh(`#E8337A`,`down`,!0),O3:()=>nh(`#16A34A`,`both`,!1),O4:()=>nh(`#D92D20`,`cross`,!1),O5:()=>rh(e,!1),O6:()=>rh(e,!0),O7:()=>nh(th(e.train.roof),`ramp`,!1)};for(let n of lh){let r=this.meshes.get(n).material;r.map?.dispose(),r.map=ih(t[n]()),r.emissive.setHex(e.night?0xffffff:0),r.emissiveMap=e.night?r.map:null,r.emissiveIntensity=.35,r.needsUpdate=!0}}update(e,t){for(let e of this.meshes.values())e.count=0;for(let e of this.posts.values())e.count=0;for(let n of e){let e=this.meshes.get(n.type);if(e.count>=eh||!Ud(n,t))continue;this.matrix.makeTranslation(r.lanesX[n.lane],0,-Vd(n,t)),e.setMatrixAt(e.count++,this.matrix);let i=this.posts.get(n.type);i&&i.setMatrixAt(i.count++,this.matrix)}for(let e of this.meshes.values())e.instanceMatrix.needsUpdate=!0;for(let e of this.posts.values())e.instanceMatrix.needsUpdate=!0}},dh=class{constructor(){y(this,`parts`,[])}add(e,t){return this.parts.push(X(e,t)),this}box(e,t,n,r,i,a,o){return this.add(new ao(r,i,a).translate(e,t+i/2,n),o)}column(e,t,n,r,i,a,o,s=10){return this.add(new so(i,r,a,s).translate(e,t+a/2,n),o)}dome(e,t,n,r,i){return this.add(new So(r,14,7,0,Math.PI*2,0,Math.PI/2).translate(e,t,n),i),this.column(e,t+r*.95,n,r*.08,.01,r*.5,0xe7b85a,6)}cone(e,t,n,r,i,a,o=8){return this.add(new co(r,i,o).translate(e,t+i/2,n),a)}arch(e,t,n,r,i,a){return this.box(e,t,n,r,i-r/2,.15,a),this.add(new so(r/2,r/2,.15,12,1,!1,Math.PI/2,Math.PI).rotateX(Math.PI/2).translate(e,t+i-r/2,n),a)}line(e,t,n){return this.add($u(e,t,t,16,5),n)}done(){let e=Ap(this.parts);if(!e)throw Error(`landmark parts do not match`);return e}};function fh(){let e=new dh,t=0xdcb87f;e.box(0,0,0,10,7,3,t).box(0,7,0,10.6,.5,3.4,ed(t,-.1)).box(0,7.5,0,4,1.6,3,t),e.arch(0,0,1.55,3.4,5.6,7229488).arch(-3.6,0,1.55,1.5,3.4,7229488).arch(3.6,0,1.55,1.5,3.4,7229488);for(let n of[-5,-2.2,2.2,5])e.column(n,0,1.4,.45,.45,8.4,t).dome(n,8.4,1.4,.6,0xc9a36b);return e.dome(0,9.1,0,1.4,0xc9a36b),e.done()}function ph(){let e=new dh;e.box(0,2,0,22,.35,1.5,0xcfd6e4);for(let t of[-5,5]){e.line([[t-1.2,-1,0],[t,13,0]],.28,0xf2f4fa).line([[t+1.2,-1,0],[t,13,0]],.28,0xf2f4fa);for(let n=1;n<=5;n++)for(let r of[-1,1])e.line([[t,12-n*.5,0],[t+r*n*1.1,2.3,0]],.04,0xffffff)}return e.done()}function mh(){let e=new dh,t=9410475;e.box(0,1.5,0,24,.4,2,t);for(let n of[-.9,.9]){e.line([[-12,2,n],[-6,12,n],[0,6,n],[6,12,n],[12,2,n]],.22,t);for(let r of[-6,6])e.box(r,-1,n,.6,13,.4,t);for(let r=-10;r<=10;r+=2)e.line([[r,2,n],[r+1,6+Math.abs(Math.abs(r)-6)*-.5+3,n]],.07,t)}return e.done()}function hh(){let e=new dh,t=0xf4efe2;e.box(0,0,0,12,3.4,4,t).box(0,3.4,0,6,2.4,3.4,t).column(0,5.8,0,2,2,1.4,t,16).dome(0,7.2,0,2.2,0xfbf8f0);for(let n of[-5.2,5.2])e.column(n,3.4,0,.9,.9,1.6,t).dome(n,5,0,1,0xfbf8f0);for(let t=-5;t<=5;t+=1.4)e.arch(t,.3,2.05,.8,2.4,0x9c9488);return e.done()}function gh(){let e=new dh,t=0xd9a066;return e.box(-2.9,0,0,2.2,8,3,t).box(2.9,0,0,2.2,8,3,t).box(0,7.4,0,8,2.6,3,t),e.box(0,10,0,8.8,.5,3.4,ed(t,-.1)).box(0,10.5,0,6,1,2.8,t).box(0,11.5,0,4.4,.5,2.4,ed(t,-.1)),e.arch(-2.9,0,1.55,1,3,0x9a6438).arch(2.9,0,1.55,1,3,0x9a6438),e.column(0,0,0,.35,.25,.8,4864560).cone(0,.8,0,.35,1,0xff8a2a),e.done()}function _h(){let e=new dh,t=0xa8473a,n=0,r=1.7;for(let i=0;i<5;i++){let a=3.6-i*.3;e.column(0,n,0,r,r*.82,a,i%2?ed(t,.06):t,16),n+=a,r*=.82,e.column(0,n-.15,0,r*1.45,r*1.45,.3,0xe3c08f,16)}return e.dome(0,n+.15,0,r*.9,0xe3c08f),e.done()}function vh(){let e=new dh,t=0xe6e1d6;e.box(0,0,0,14,1,4,0xbfb8aa).box(0,1,0,13,4,3.4,t).box(0,5,0,13.6,.5,3.8,0xbfb8aa);for(let n=-5.8;n<=5.8;n+=1.16)e.column(n,1,1.9,.2,.2,4,t,8);e.box(0,5.5,0,4.4,1.8,3,t).dome(0,7.3,0,1.9,t);for(let n of[-5.4,5.4])e.box(n,5.5,0,1.6,1,2,t).dome(n,6.5,0,.9,t);return e.done()}function yh(){let e=new dh;for(let[t,n,r]of[[-2.4,15,3],[1.4,11,2.6],[4,8,2]]){e.box(t,0,0,r,n,r,8164313);for(let i=1;i<n;i+=1.3)e.box(t,i,0,r+.08,.18,r+.08,0xdbe6ff)}return e.done()}function bh(){let e=new dh,t=0xe2c48f;e.box(0,0,0,8,6,5,t).box(0,6,0,8.6,.5,5.4,ed(t,-.1)).box(0,6.5,0,6.4,2,4,t),e.arch(0,0,2.55,3.6,5.4,8019e3);for(let t=-2.6;t<=2.6;t+=1.3)e.arch(t,6.7,2.05,.7,1.4,8019e3);for(let n of[-4.2,4.2])for(let r of[-2.6,2.6])e.column(n,0,r,.8,.65,12,t).column(n,8.4,r,1,1,.35,0xc97a4b).column(n,11,r,.95,.95,.35,0xc97a4b).dome(n,12,r,.8,0xc9a36b);return e.done()}function xh(){let e=new dh;for(let[t,n,r]of[[-4,0,3.2],[0,0,4.4],[4.6,0,2.8],[-.8,4,1.8],[3.4,2.4,1.5],[-4.4,2.8,1.3]])e.add(new So(r,7,5).translate(t,n,0),ed(0xb98a68,t%3*.02));return e.done()}function Sh(){let e=new dh,t=[0xe8895a,8373449,0xf3d36b,0xf0a6a0,7192443,0xe8895a],n=0;t.forEach((t,r)=>{let i=9-r*1.15;e.box(0,n,0,i,1.9,4-r*.4,t).box(0,n+1.9,0,i+.5,.3,4.4-r*.4,0xfff1c9);for(let t=-i/2+.8;t<=i/2-.8;t+=1.1)e.arch(t,n+.3,(4-r*.4)/2+.05,.5,1.2,8010284);n+=2.2}),e.add(new so(.8,.8,3,10,1,!1,-Math.PI/2,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2).translate(0,n,0),0xc9563c);for(let t of[-1,0,1])e.cone(t,n+.7,0,.18,.8,0xe7b85a);return e.arch(0,0,2.05,1.6,2.4,5909022),e.done()}function Ch(){let e=new dh;for(let t=0;t<6;t++)e.column(0,t*2,0,1.5-t*.12,1.38-t*.12,2,t%2?0xfdf6ea:0xd93a3a,14);return e.column(0,12,0,1.1,1.1,.3,3359068).column(0,12.3,0,.6,.6,1.2,0xfff36b).cone(0,13.5,0,.85,.9,0xd93a3a,14),e.done()}function wh(){let e=new dh,t=0xe58c80;for(let n=0;n<5;n++){let r=9-n*1.6,i=Math.round(r),a=n*1.9;for(let n=0;n<i;n++){let r=(n-(i-1)/2)*1.25;e.column(r,a,.3,.7,.7,1.9,n%2?t:ed(t,.05),8),e.arch(r,a+.35,1.02,.5,1.15,9322309),e.dome(r,a+1.9,.3,.55,0xd9747a)}e.box(0,a+1.8,-.2,i*1.25+.4,.18,1.4,0xf9e4d4)}return e.done()}function Th(){let e=new dh;e.add(new co(9,6,9).translate(0,3,0),0xc98f6e),e.box(0,4.6,0,7,1.8,3,0xf0a98c);for(let t=-3.4;t<=3.4;t+=.85)e.box(t,6.4,1.2,.4,.4,.4,0xf0a98c);for(let t of[-3.5,3.5])e.column(t,4.6,0,1,.9,2.8,0xd9747a).dome(t,7.4,0,.9,0xf9e4d4);return e.done()}var Eh={kolkata:[mh,hh],mumbai:[fh,ph],delhi:[gh,_h],bengaluru:[vh,yh],hyderabad:[bh,xh],chennai:[Sh,Ch],jaipur:[wh,Th]},Dh=e=>Eh[e].map(e=>e()),Oh=144,kh=12,Ah=-6,jh=class{constructor(e,t,n){y(this,`items`,void 0),y(this,`mesh`,void 0),y(this,`matrix`,new W),this.items=n,this.mesh=new qa(e,t,n.length),this.mesh.frustumCulled=!1;let r=new G;n.forEach((e,t)=>e.color!==void 0&&this.mesh.setColorAt(t,r.setHex(e.color))),this.update(0)}update(e){for(let t=0;t<this.items.length;t++){let n=this.items[t],r=((n.z+kh-e)%Oh+Oh)%Oh;this.matrix.makeScale(n.w,n.h,n.d).setPosition(n.x,n.y,kh-r),this.mesh.setMatrixAt(t,this.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}};function Mh(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);i&&n(i);let a=new to(r);return a.colorSpace=Vt,a}var Nh=e=>Mh(64,128,t=>{t.fillStyle=e?`#8a86a8`:`#ffffff`,t.fillRect(0,0,64,128);let n=kd(7);for(let r=10;r<120;r+=18)for(let i=6;i<60;i+=15)t.fillStyle=e?n()<.45?`#ffe9a0`:`#35305a`:n()<.2?`#c9e2f2`:`#8e97ad`,t.fillRect(i,r,9,11)}),Ph=e=>`#${e.toString(16).padStart(6,`0`)}`,Fh=e=>Mh(256,256,t=>{t.fillStyle=Ph(e.deck),t.fillRect(0,0,256,256),t.fillStyle=Ph(ed(e.deck,-.04));for(let e=0;e<256;e+=64)t.fillRect(0,e,256,3);if(e.city===`chennai`){t.strokeStyle=Ph(ed(e.lane,.08)),t.lineWidth=2;for(let e of[43,128,213])for(let n of[10,18])t.beginPath(),t.arc(e,128,n,0,Math.PI*2),t.stroke()}t.fillStyle=Ph(e.lane);for(let e of[85,171])for(let n=0;n<256;n+=128)t.fillRect(e-3,n,6,70)}),Ih=e=>Ap(e),Lh=()=>new Fo({vertexColors:!0});function Rh(e){if(e.city===`chennai`){let e=[X(new so(.1,.18,3.4,6).translate(0,1.7,0),9067050)];for(let t=0;t<6;t++)e.push(X(new co(.22,1.8,4).rotateZ(Math.PI/2+.35).translate(-.75,3.35,0).rotateY(t/6*Math.PI*2),3119704));return Ih(e)}if(e.city===`bengaluru`||e.city===`delhi`){let t=e.city===`bengaluru`?[0xa86bd9,0xe879b0,5152618]:[4165455,5810278,3111490];return Ih([X(new so(.12,.18,1.8,6).translate(0,.9,0),7227946),...t.map((e,t)=>X(new So(.8,8,6).translate((t-1)*.55,2.2+t%2*.35,0),e))])}let t=e.city===`kolkata`?0xff6b4a:e.city===`jaipur`?0xffc83d:0xfff0b0;return Ih([X(new so(.06,.09,2.6,6).translate(0,1.3,0),e.edge),X(new So(.2,8,6).translate(0,2.7,0),t)])}function zh(e,t){return Ih([X(new ao(1.1,.55,1.9).translate(0,.35,0),e),X(new ao(1,.55,1.1).translate(0,.88,.15),2569820),X(new ao(1.15,.16,1.3).translate(0,1.2,.15),t),X(new ao(1.14,.12,1.94).translate(0,.48,0),t),X(new so(.32,.32,.08,10).translate(0,.02,-.5),2945760),X(new so(.32,.32,.08,10).translate(0,.02,.55),2945760)])}var Bh={kolkata:[0xf2c200,0xffe16b],mumbai:[1842210,0xf2c200],delhi:[2005590,0xffd23f],bengaluru:[3112266,0xf4f1fa],hyderabad:[0xe9a200,0xf6e60],chennai:[0xf2c200,1842210],jaipur:[0xb23b6e,0xf9d4b4]},Vh=class{constructor(e){y(this,`theme`,void 0),y(this,`object`,new Ar),y(this,`scrollers`,[]),y(this,`deck`,void 0),y(this,`street`,[]),y(this,`flyers`,[]),y(this,`kites`,[]),this.theme=e;let t=kd(e.city.length*31+e.city.charCodeAt(0));this.deck=Fh(e),this.deck.wrapS=this.deck.wrapT=Ce,this.deck.repeat.set(1,Oh/8);let n=new q(new bo(6.6,Oh),new Fo({map:this.deck}));n.rotation.x=-Math.PI/2,n.position.z=kh-Oh/2;let r=new q(new bo(240,320),new Fo({color:e.ground}));r.rotation.x=-Math.PI/2,r.position.set(0,Ah,-120),this.object.add(n,r);for(let t of[-1,1]){let n=new q(new ao(.3,.5,Oh),new Fo({color:e.edge}));n.position.set(t*3.45,-.22,kh-Oh/2);let r=new q(new ao(.1,.08,Oh),new ua({color:e.rail}));r.position.set(t*3.45,.62,kh-Oh/2),this.object.add(n,r)}let i=[],a=[],o=[];for(let e=0;e<Oh;e+=4)for(let t of[-3.45,3.45])i.push({x:t,y:.31,z:e,w:1,h:1,d:1});for(let e=0;e<Oh;e+=24)for(let t of[-2.6,2.6])a.push({x:t,y:-3.25,z:e,w:1,h:5.5,d:1});for(let e=6;e<Oh;e+=16)for(let t of[-4.4,4.4])o.push({x:t+(t>0?.3:-.3),y:-.6,z:e+(t>0?8:0),w:1,h:1,d:1});let s=[],c=[],l=[];for(let n=0;n<Oh;n+=8)for(let r of[-1,1])for(let i of[0,1]){if(i===1&&t()<.35)continue;let a=2.6+t()*1.6,o=4.5+t()*2.5,u=(i?9:5)+t()*(i?8:5),d=r*((i?13:7)+t()*1.5),f=e.buildings[Math.floor(t()*e.buildings.length)],p=Ah+u;s.push({x:d,y:Ah+u/2,z:n,w:a,h:u,d:o,color:f}),c.push({x:d,y:p+.12,z:n,w:a+.3,h:.24,d:o+.3,color:ed(f,-.16)}),t()<.55&&l.push({x:d,y:p+.24,z:n,w:1,h:1,d:1})}let u=e.kit===`Monsoon Rooftops`?Ih([X(new so(.55,.55,.9,10).translate(0,.8,0),5529722),X(new ao(.9,.35,.9).translate(0,.17,0),3359068)]):e.kit===`Sunrise Heritage Skyline`?Ih([X(new so(.7,.7,.4,8).translate(0,.2,0),ed(e.buildings[0],.1)),X(new So(.72,10,6,0,Math.PI*2,0,Math.PI/2).translate(0,.4,0),0xf3dcb4),X(new co(.08,.5,6).translate(0,1.3,0),0xe7b85a)]):Ih([X(new ao(1.6,.8,.12).translate(0,.9,0),0xff4fd8),X(new ao(.1,.5,.1).translate(0,.25,0),3359068)]),d=new ao(1,1,1);this.scrollers.push(new jh(d,new Fo({color:e.edge}),i.map(e=>({...e,w:.14,h:.62,d:.14}))),new jh(d,new Fo({color:ed(e.edge,.1)}),a.map(e=>({...e,w:.7,d:.7}))),new jh(d,new Fo({map:Nh(e.night)}),s),new jh(d,new Fo,c),new jh(u,Lh(),l),new jh(Rh(e),Lh(),o));for(let e of this.scrollers)this.object.add(e.mesh);this.street.push(this.scrollers[this.scrollers.length-1].mesh);let f=new G(e.fog).multiplyScalar(.3);Dh(e.city).forEach((t,n)=>{let r=new q(t,new Fo({vertexColors:!0,color:e.night?0x9a90c0:0xd0d0d0,emissive:f,fog:!1})),i=n?1:-1;t.computeBoundingBox();let a=t.boundingBox.getSize(new H),o=Math.min(30/a.y,24/a.x);r.scale.setScalar(o),r.position.set(i*17,-3,-112),r.rotation.y=-i*.15,this.object.add(r)});let[p,m]=Bh[e.city],h=zh(p,m);for(let e=0;e<2;e++){let e=new q(h,Lh());this.flyers.push(e),this.street.push(e),this.object.add(e)}let g=new bo(.9,.9).rotateZ(Math.PI/4),_=[0xff4f6d,0xffc928,3127526,7197549,0xb77bff],v=e.city===`jaipur`?5:2;for(let e=0;e<v;e++){let t=new q(g,new ua({color:_[e],side:2}));this.kites.push(t),this.object.add(t)}this.update(0,0)}update(e,t,n=!1,r=!1){for(let e of this.street)e.visible=!n;if(r)for(let e of this.flyers)e.visible=!1;for(let t of this.scrollers)t.update(e);this.deck.offset.y=e/8%1,this.flyers.forEach((n,r)=>{let i=r?1:-1,a=((r*55+40-e*.35-t*(3+r))%110+110)%110;n.position.set(i*(7.6+Math.sin(t*.7+r*2)*.6),2.6+r*1.4+Math.sin(t*1.6+r)*.25,10-a),n.rotation.z=Math.sin(t*.7+r*2)*.12}),this.kites.forEach((e,n)=>{let r=n%2?1:-1;e.position.set(r*(6+n*1.7)+Math.sin(t*.8+n)*.8,10+n%3*1.8+Math.sin(t*1.3+n*2)*.4,-45-n*9),e.rotation.z=Math.sin(t*1.1+n)*.3})}get key(){return this.theme.key}},Hh=(e,t,n,r,i,a)=>Array.from({length:a+1},(o,s)=>{let c=r+(i-r)*s/a;return[e+n*Math.cos(c),t+n*Math.sin(c)]}),Uh=Math.asin(2.4/4.9),Wh={tube:Hh(0,2.4,4.9,Math.PI+Uh,-Uh,18),box:[[-4.2,0],[-4.2,6.6],[4.2,6.6],[4.2,0]],vault:[[-4.1,0],...Hh(0,3.4,4.1,Math.PI,0,12),[4.1,0]],arch:[[-4.1,0],[-4.1,3.8],[-2.4,6.2],[0,7.4],[2.4,6.2],[4.1,3.8],[4.1,0]],hex:[[-4,0],[-4.9,3.5],[-2.8,6.8],[2.8,6.8],[4.9,3.5],[4,0]]},Gh=8,Kh=.4,qh=150,Jh={tube:{wall:0x9ad8f0,rib:7028692,deck:0xede7ff,lane:7028692,lamp:0xffffff},box:{wall:1774656,rib:0xff4fd8,deck:2762336,lane:2945760,lamp:0xffb020},vault:{wall:1530467,rib:9302240,deck:3894648,lane:0xcff8f0,lamp:0xcff8f0},arch:{wall:0x9a3f2e,rib:0xffd27a,deck:0xf3ddb8,lane:9322286,lamp:0xffe9a0},hex:{wall:789034,rib:0x9b7bff,deck:2038352,lane:0xffc83d,lamp:2945760}},Yh=class{constructor(){y(this,`points`,[])}quad(e,t,n,r){this.points.push(...e,...t,...n,...e,...n,...r)}mesh(e){return new q(new Mi().setAttribute(`position`,new K(this.points,3)),new ua({color:e,side:2}))}};function Xh(e,t){let n=Wh[e],r=Jh[e],i=new Yh,a=new Yh,o=new Yh,s=new Yh,c=new Yh,l=new Yh;for(let e=1;e<n.length;e++){let[r,s]=n[e-1],[c,l]=n[e];(e%2?i:a).quad([r,s,0],[c,l,0],[c,l,-t],[r,s,-t]);let u=.985;for(let e=0;e<=t;e+=Gh)o.quad([r*u,s*u,-e],[c*u,l*u,-e],[c*u,l*u,-e-Kh],[r*u,s*u,-e-Kh])}for(let e=4;e<t;e+=Gh)for(let t of[-3.85,3.85])s.quad([t,1.6,-e],[t,2.7,-e],[t,2.7,-e-1.4],[t,1.6,-e-1.4]);c.quad([-3.3,.012,0],[3.3,.012,0],[3.3,.012,-t],[-3.3,.012,-t]);for(let e of[-3.3,-1.1,1.1,3.3])l.quad([e-.05,.02,0],[e+.05,.02,0],[e+.05,.02,-t],[e-.05,.02,-t]);let u=new Ar,d=(r.wall>>1&8355711)+(r.wall>>2&4144959);return u.add(i.mesh(r.wall),a.mesh(d),o.mesh(r.rib),s.mesh(r.lamp),c.mesh(r.deck),l.mesh(r.lane)),u}var Zh=class{constructor(){y(this,`object`,new Ar),y(this,`shells`,new Map),y(this,`shown`,null)}update(e,t){let n=cp(Math.max(e-12,0),t),r=this.shells.get(n.level);r||(r=Xh(n.shape,n.end-n.start),this.shells.set(n.level,r),this.object.add(r)),this.shown&&this.shown!==r&&(this.shown.visible=!1),this.shown=r,r.visible=n.start-e<qh,r.position.z=-(n.start-e)}},Qh=1.2,$h=class{constructor(e,t,n){y(this,`runner`,void 0),y(this,`renderer`,void 0),y(this,`scene`,new zr),y(this,`chase`,void 0),y(this,`obstacles`,new uh),y(this,`tunnels`,new Zh),y(this,`coins`,new gm),y(this,`items`,new Xm),y(this,`marshal`,new $m),y(this,`effects`,new Pm),y(this,`air`,new fm),y(this,`sharpness`,2),y(this,`low`,!1),y(this,`sun`,new bs),y(this,`ambient`,new as),y(this,`fog`,new Rr(0,45,130)),y(this,`sky`,document.createElement(`canvas`)),y(this,`skyTexture`,void 0),y(this,`worlds`,new Map),y(this,`world`,null),y(this,`theme`,null),y(this,`from`,null),y(this,`fade`,0),y(this,`fadeSec`,Qh),y(this,`hero`,null),y(this,`heroOn`,!1),y(this,`seconds`,0),y(this,`scenerySeconds`,0),y(this,`collected`,0),this.runner=n,this.renderer=new Yu({canvas:e,antialias:!0}),this.chase=new pm(t),this.sky.width=2,this.sky.height=256,this.skyTexture=new to(this.sky),this.skyTexture.colorSpace=Vt,this.scene.background=this.skyTexture,this.scene.fog=this.fog,this.sun.position.set(3,8,4),this.scene.add(this.ambient,this.sun,n.object),this.scene.add(this.obstacles.object,this.tunnels.object,this.coins.object,this.items.object,this.marshal.object,this.effects.object,this.air.object),this.setTheme(um()),this.resize(),window.addEventListener(`resize`,()=>this.resize())}setTheme(e,t=!1,n=Qh){if(this.theme?.key===e.key)return;this.from=t?this.theme:null,this.fadeSec=n,this.fade=this.from?n:0,this.theme=e;let r=this.prepare(e);this.world&&(this.world.object.visible=!1),r.object.visible=!0,this.world=r,this.obstacles.setTheme(e),this.effects.rainy=e.night,this.paintSky(1)}prepare(e){let t=this.worlds.get(e.key);return t||(t=new Vh(e),t.object.visible=!1,this.worlds.set(e.key,t),this.scene.add(t.object)),t}render(e,t,n,r){this.seconds+=r,this.effects.calm||(this.scenerySeconds+=r),this.fade>0&&(this.fade=Math.max(this.fade-r,0),this.paintSky(1-this.fade/this.fadeSec)),t.collected>this.collected&&this.effects.coin(),this.collected=t.collected,this.coins.update(e.results?[]:t.coins,e.distance,this.seconds,t.effects.on(`magnet`)?e:null),this.items.update(e.results?[]:t.items,e.distance,this.seconds,t.nextLetter);let i=t.tunnelAhead(Math.max(e.distance-5,0));this.world.update(e.distance,this.scenerySeconds,e.distance>i.start-15,this.low),this.obstacles.update(e.results?[]:t.obstacles,e.distance),this.tunnels.update(e.distance,t.headStart),this.tunnels.object.visible=!e.results,this.runner.update(e,r);let a=this.air.update(e,Yd(t.obstacles,e.x,e.distance,e.y),r,this.effects.calm);this.runner.object.scale.set(a.x,a.y,a.x),this.marshal.update(e,r),this.effects.update(e,r),e.results&&this.hero&&this.renderHero(e)||(this.heroOn&&(this.heroOn=!1,this.renderer.setScissorTest(!1),this.resize()),e.home?this.chase.portrait(e.x,e.preview):this.chase.update(e.x,e.y,n,r,e.flying),this.renderer.render(this.scene,this.chase.camera))}airTakeOff(e,t){this.air.takeOff(e,t),this.effects.calm||this.chase.dip()}airLand(e,t,n){this.air.land(e,t,n)}setHero(e){this.hero=e}renderHero(e){let t=this.hero.getBoundingClientRect(),n=Math.round(t.width),r=Math.round(t.height);if(n<8||r<8)return!1;let i=this.renderer.getPixelRatio(),a=Math.round(n*i),o=Math.round(r*i);return(this.hero.width!==a||this.hero.height!==o)&&(this.hero.width=a,this.hero.height=o),this.heroOn=!0,this.renderer.setScissorTest(!0),this.renderer.setViewport(0,0,n,r),this.renderer.setScissor(0,0,n,r),this.chase.resize(n,r),this.chase.portrait(e.x,!1,!0),this.renderer.render(this.scene,this.chase.camera),this.hero.getContext(`2d`)?.drawImage(this.renderer.domElement,0,this.renderer.domElement.height-o,a,o,0,0,a,o),!0}setQuality(e){this.low=this.effects.low=e===`low`,this.sharpness=e===`low`?1:e===`medium`?1.5:2,this.resize()}shake(e,t){this.chase.shake(e,t)}resetCamera(){this.chase.reset()}get drawCalls(){return this.renderer.info.render.calls}paintSky(e){let t=this.theme,n=this.from??t,r=(t,n)=>new G(t).lerp(new G(n),e),i=this.sky.getContext(`2d`);if(i){let e=i.createLinearGradient(0,0,0,256);e.addColorStop(0,`#${r(n.sky[0],t.sky[0]).getHexString()}`),e.addColorStop(.55,`#${r(n.sky[1],t.sky[1]).getHexString()}`),i.fillStyle=e,i.fillRect(0,0,2,256),this.skyTexture.needsUpdate=!0}this.fog.color.copy(r(n.fog,t.fog)),this.ambient.color.copy(r(n.light.sky,t.light.sky)),this.ambient.groundColor.copy(r(n.light.ground,t.light.ground)),this.ambient.intensity=n.light.amount+(t.light.amount-n.light.amount)*e,this.sun.color.copy(r(n.light.sun,t.light.sun)),this.sun.intensity=n.light.sunAmount+(t.light.sunAmount-n.light.sunAmount)*e}resize(){let e=Math.max(window.innerWidth,1),t=Math.max(window.innerHeight,1);this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,this.sharpness)),this.renderer.setSize(e,t,!1),this.chase.resize(e,t)}},eg=new Map;function tg(e,t){let n=`${e}/${t}`,r=eg.get(n);if(r)return r;try{let r=document.createElement(`canvas`);r.width=320,r.height=160;let i=new Yu({canvas:r,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});i.setSize(320,160,!1);let a=new zr,o=new q(Zu([{y:0,rx:.24,rz:.62,n:3},{y:.06,rx:.3,rz:.7,n:3}],24),new Fo({color:e,emissive:e,emissiveIntensity:.2})),s=new q(new ao(.12,.02,1.1),new ua({color:t}));s.position.y=.065,o.add(s),o.rotation.set(.1,-.9,.05),a.add(o,new xs(0xffffff,1.6));let c=new bs(0xffffff,2);c.position.set(1,3,2),a.add(c);let l=new _s(32,2,.1,10);l.position.set(0,1.25,1.9),l.lookAt(0,.02,0),i.render(a,l);let u=r.toDataURL(`image/png`);return i.dispose(),i.forceContextLoss(),eg.set(n,u),u}catch{return null}}function $(e,t=``,...n){let r=document.createElement(e);return t&&(r.className=t),r.append(...n.filter(e=>!!e)),r}function ng(e,t,n,r){let i=$(`button`,e,t);return i.type=`button`,r&&i.setAttribute(`aria-label`,r),i.addEventListener(`click`,()=>{i.blur(),n()}),i}var rg=e=>e.toLocaleString(`en-IN`);function ig(e,t){let n=$(`div`,`segments`);for(let r=0;r<t;r++)n.append($(`i`,r<e?`on`:``));return n}function ag(e,t,n=!1){let r=$(`div`,`missions`);return gf(e).forEach((e,i)=>{let a=Math.min(t[i]??0,e.target),o=$(`i`);o.style.width=`${a/e.target*100}%`,r.append($(`div`,`mission`,$(`div`,`line`,$(`span`,``,e.text),$(`b`,``,a>=e.target?`Done`:`${rg(a)} / ${rg(e.target)}`)),n&&$(`small`,`help`,e.help),$(`div`,`bar`,o)))}),r}var og={shop:`Shop`,runners:`Runners`,missions:`Missions`,awards:`Awards`,ranks:`Leaderboard`,crate:`Mystery Crate`,settings:`Settings`,credits:`Credits`,gift:`Surprise Gift`},sg=[[`magnet`,`Magnet`],[`roller`,`Roller Boots`],[`jetpack`,`Jet Pack`],[`sneakers`,`Stratos Sneakers`],[`double`,`Double Score`]],cg={chillar:`Chillar`,headStart:`Express Start`,booster:`Score Booster`,token:`revive token`,board:`board design`};function lg(e){return e.kind===`chillar`?`You won ${rg(e.amount)} Chillar`:e.kind===`board`?`You won the ${ne(e.board).name} board!`:`You won a ${cg[e.kind]}`}var ug=class{constructor(e){y(this,`hooks`,void 0),y(this,`page`,null),y(this,`root`,Z(`menu`)),y(this,`body`,Z(`menu-body`)),y(this,`ask`,Z(`ask`)),y(this,`from`,null),y(this,`tab`,`items`),y(this,`boardTab`,`all`),y(this,`looking`,`meera`),y(this,`opening`,!1),y(this,`prize`,null),this.hooks=e,Z(`menu-back`).addEventListener(`click`,()=>this.back())}open(e,t=null){this.page=e,this.from=t,this.prize=null,e===`runners`&&(this.looking=this.hooks.save.data.runner),this.ask.hidden=!0,this.root.hidden=!1,document.body.classList.add(`in-menu`),this.draw()}back(){this.ask.hidden?this.from?this.open(this.from):this.close():this.ask.hidden=!0}close(){this.page&&(this.page=null,this.root.hidden=this.ask.hidden=!0,document.body.classList.remove(`in-menu`,`see-through`),this.hooks.preview(null))}draw(){let e=this.page;Z(`menu-title`).textContent=og[e],Z(`menu-chillar`).textContent=rg(this.hooks.economy.balance()),Z(`menu-tokens`).textContent=rg(this.hooks.save.data.tokens),document.body.classList.toggle(`see-through`,e===`runners`),this.hooks.preview(e===`runners`?this.looking:null),this.body.className=`menu-body page-${e}`,this.body.replaceChildren(...this[e]())}bought(e,t,n){if(e)this.hooks.changed(),this.draw();else{let e=t-this.hooks.economy.balance();Z(`ask-text`).textContent=`You need ${rg(e)} more Chillar for ${n}.`,this.ask.hidden=!1}}settings(){let e=this.hooks.save.data.settings,t=(t,n)=>{let r=ng(``,n,()=>{this.hooks.set({[t]:!this.hooks.save.data.settings[t]}),this.draw()});return r.setAttribute(`role`,`switch`),r.setAttribute(`aria-checked`,String(e[t])),r},n=document.createElement(`input`);n.type=`range`,n.min=`0`,n.max=`100`,n.step=`5`,n.value=String(Math.round(e.musicVolume*100)),n.id=`music-volume`,n.addEventListener(`input`,()=>this.hooks.set({musicVolume:Number(n.value)/100}));let r=$(`label`,`volume`,$(`span`,``,`Music volume`),n),i=$(`div`,`qualities`,...yd.map(t=>{let n=ng(``,t[0].toUpperCase()+t.slice(1),()=>{this.hooks.set({quality:t}),this.draw()});return n.setAttribute(`aria-pressed`,String(e.quality===t)),n}));return[$(`div`,`stack`,t(`music`,`Music`),r,t(`sfx`,`Sound effects`),t(`vibration`,`Vibration`),t(`calm`,`Reduced motion`)),$(`div`,`card`,$(`b`,``,`Quality`),i,$(`span`,`note`,`Low saves battery: no rain, streaks or flying vehicles.`)),$(`div`,`card`,$(`b`,``,`Art style`),$(`span`,``,this.hooks.styleName()),ng(`ghost`,`Change style`,()=>this.hooks.pickStyle())),$(`div`,`pair`,ng(`ghost`,`Surprise Gift odds`,()=>this.open(`gift`,`settings`)),ng(`ghost`,`Credits`,()=>this.open(`credits`,`settings`)))]}gift(){let e=Kf.odds,t=e.roller+e.coins+e.power,n=e=>`${Math.round(e/t*100)}%`,r=Kf.powers.map(e=>({magnet:`Magnet`,sneakers:`Stratos Sneakers`,double:`Double Score`})[e]).join(`, `);return[$(`div`,`card`,$(`b`,``,`Surprise Gift`),$(`span`,``,`A gift floats above a lane about every ${Kf.everyM} m while you run. It is never for sale: you find it by running.`)),$(`div`,`card`,$(`b`,``,`What is inside`),$(`span`,``,`Roller Boots ${n(e.roller)}: ${N.rollerSec} seconds of rolling, with quicker lane changes and a longer slide.`),$(`span`,``,`${Kf.coins} Chillar ${n(e.coins)}.`),$(`span`,``,`Another power-up ${n(e.power)}: ${r}.`))]}credits(){let e=(e,t)=>$(`div`,`card`,$(`b`,``,e),$(`span`,``,t));return[e(`Gully Express`,`Made by Sk Sarfaraj Ali.`),e(`Art, sound and music`,`Characters, cities, trains, effects and sounds are original and made in code for this game. Music: original compositions, synthesised by tools/music. No samples or third-party recordings.`),e(`3D engine`,`Three.js, MIT licence.`),e(`Fonts`,`Baloo 2, Nunito, Chakra Petch, Inter, Teko and Mukta, SIL Open Font License.`)]}shop(){let{save:e,shop:t}=this.hooks,n=e.data,r=$(`div`,`tabs`);for(let[e,t]of[[`items`,`Items`],[`upgrades`,`Upgrades`],[`boards`,`Boards`]]){let n=ng(`tab`,t,()=>{this.tab=e,this.draw()});n.setAttribute(`aria-pressed`,String(this.tab===e)),r.append(n)}if(this.tab===`upgrades`){let e=sg.map(([e,r])=>{let i=n.upgrades[e],a=re(i);return $(`div`,`card row-card`,$(`div`,`grow`,$(`b`,``,r),$(`span`,``,`Level ${i} of ${N.upgradeMax}: lasts +${i*N.upgradeSec} s longer`),$(`span`,`next`,a===null?`Fully upgraded`:`Next level: +${(i+1)*N.upgradeSec} s for ${rg(a)}`),ig(i,N.upgradeMax)),a===null?$(`span`,`tag`,`Full`):ng(`buy`,rg(a),()=>this.bought(t.buyUpgrade(e),a,`the ${r} upgrade`),`Upgrade ${r}, ${a} Chillar`))}),i=o.upgradeSteps.map(e=>rg(e)).join(`, `);return[r,$(`p`,`note`,`Each level adds ${N.upgradeSec} s to how long the power-up lasts. Prices rise by level: ${i}.`),$(`div`,`stack`,...e)]}if(this.tab===`boards`)return[r,$(`div`,`grid two`,...te.map(e=>{let r=ne(e),i=tg(r.body,r.stripe),a=$(`div`,`board-art`);if(i){let e=$(`img`);e.src=i,e.alt=`${r.name} board`,e.width=160,e.height=80,a.append(e)}else a.style.background=r.body,a.style.boxShadow=`inset 0 0.5em 0 -0.2em ${r.stripe}`;let o=n.boards.includes(e),s=n.board===e?$(`span`,`tag`,`Selected`):ng(o?`pick`:`buy`,o?`Select`:rg(r.price),()=>this.bought(t.useBoard(e),r.price,r.name),o?`Select ${r.name}`:`Buy ${r.name}, ${r.price} Chillar`),c=N.perks[r.perk];return $(`div`,`card board-card`,a,$(`b`,``,r.name),$(`span`,`perk`,r.perk===`none`?c.text:`${c.name}: ${c.text}`),s)}))];let i=(e,n,r,i)=>{let a=o.items[e];return $(`div`,`card row-card`,$(`div`,`grow`,$(`b`,``,n),$(`span`,``,`${r}. You have ${i}.`)),ng(`buy`,rg(a),()=>this.bought(t.buyItem(e),a,`a ${n}`),`Buy ${n}, ${a} Chillar`))},a=$(`div`,`card row-card`,$(`div`,`grow`,$(`b`,``,`Mystery Crate`),$(`span`,``,n.crates?`${n.crates} waiting to be opened.`:`Odds shown before you open.`)),ng(n.crates?`buy`:`pick`,n.crates?`Open`:`See`,()=>this.open(`crate`,`shop`),`Mystery Crate`));return[r,$(`p`,`note currency`,`Chillar is the coin of Gully Express: you earn it by running, and spend it only here. Stratos Coins, in the bar above the game, are a separate shared wallet used across Stratos games; here they only pay for a second chance after a crash.`),$(`div`,`stack`,i(`headStart`,`Express Start`,`Zoom the first ${N.headStartToM} m with no obstacles`,n.headStarts),i(`booster`,`Score Booster`,`Start the run at x${N.scoreBoosterTo} score`,n.boosters),i(`sneakers`,`Stratos Sneakers`,`Start with ${N.sneakersSec} s of super jump`,n.sneakers),a)]}runners(){let{save:e,shop:t}=this.hooks,n=this.looking,r=fe.runners.find(e=>e.id===n),i=e.data.runners.includes(n),a=o.runners[n],s=$(`div`,`chips`,...td.map(t=>{let r=ng(`chip`,fe.runners.find(e=>e.id===t).name,()=>{this.looking=t,this.draw()});return r.setAttribute(`aria-pressed`,String(t===n)),e.data.runners.includes(t)||r.classList.add(`locked`),r})),c=e.data.runner===n?$(`span`,`tag`,`Selected`):ng(i?`primary`:`primary buy`,i?`Run as ${r.name}`:`Unlock · ${rg(a)}`,()=>this.bought(t.useRunner(n),a,r.name)),l=kf(n),u=[$(`div`,`card who`,$(`b`,``,r.name),$(`span`,``,`${i?``:`Locked · `}${r.role}`)),s];if(!i&&l!==null){let t=e.data.badges[n]??0,i=Af(e.data)===n;u.push($(`div`,`card`,$(`b`,``,`Runner Badges`),$(`div`,`bar`,$(`i`,``)),$(`span`,`note`,`${t} of ${l} badges. Find them on the track, or unlock with Chillar.`))),u[u.length-1].querySelector(`.bar i`).style.width=`${t/l*100}%`,u.push(i?$(`span`,`tag`,`Collecting badges for this runner`):ng(`ghost`,`Collect badges for ${r.name}`,()=>{e.update(e=>void(e.badgeFor=n)),this.draw()}))}return u.push(c),u}missions(){let e=this.hooks.save.data,t=e.missions.set,n=If(e),r=$(`div`,`letters big`,...[...Mf()].map((e,t)=>$(`span`,t<n?`found`:``,e))),i=zf(e),a=i?Lf(i):0,s=$(`div`,`days`,...Array.from({length:o.streak.cycle},(e,t)=>$(`i`,t<a?`on`:``,String(t+1))));return[$(`div`,`card`,$(`b`,``,`Mission set ${t+1}`),ag(t,e.missions.progress,!0),$(`span`,`note`,yf(t+1)>yf(t)?`Finish all three: multiplier goes from x${yf(t)} to x${yf(t+1)}.`:`Your multiplier is at its top, x${yf(t)}.`)),$(`div`,`card`,$(`b`,``,`Daily letter hunt`),r,$(`span`,`note`,`${n} of ${Mf().length} found today. Pick up letters on the track.`)),$(`div`,`card`,$(`b`,``,`Streak: ${i} ${i===1?`day`:`days`}`),s,$(`span`,`note`,`Finish the word to count a day. Day ${o.streak.crateDay} gives a Mystery Crate; one missed day is forgiven.`)),ng(`ghost`,`Awards`,()=>this.open(`awards`,`missions`))]}awards(){let e=Hf(this.hooks.save.data),t=[`Bronze`,`Silver`,`Gold`];return[$(`div`,`stack`,...pf.awards.map((n,r)=>{let i=$(`div`,`medals`,...t.map((t,n)=>$(`i`,`${t.toLowerCase()}${e[r]>n?` on`:``}`)));i.setAttribute(`role`,`img`),i.setAttribute(`aria-label`,e[r]?`${t[e[r]-1]} reached`:`Not reached yet`);let a=Vf(this.hooks.save.data,n.id),o=n.tiers[e[r]],s=o===void 0?`Complete: all three medals (${rg(a)})`:`${rg(a)} of ${rg(o)} for ${t[e[r]]}`,c=$(`i`);return c.style.width=`${o===void 0?100:Math.min(a/o*100,100)}%`,$(`div`,`card row-card${o===void 0?` done`:``}`,$(`div`,`grow`,$(`b`,``,o===void 0?`${n.name} ✓`:n.name),$(`span`,``,n.text),$(`span`,`next`,s),$(`div`,`bar`,c)),i)}))]}rivalScore(e,t){if(this.boardTab===`all`)return t;let n=this.boardTab===`today`?Pf():String(Uf(Pf())),r=7;for(let t of`${e}${n}`)r=(r*31+t.charCodeAt(0))%1e3;let i=this.boardTab===`today`?.04+r/1e3*.14:.12+r/1e3*.35;return Math.round(t*i/10)*10}ranks(){let e=this.hooks.save.data,t=this.boardTab===`all`?e.best:this.boardTab===`today`?e.daily.day===Pf()?e.daily.score:0:e.weekly.week===Uf(Pf())?e.weekly.score:0,n=$(`div`,`tabs`);for(let[e,t]of[[`all`,`All time`],[`today`,`Today`],[`week`,`This week`]]){let r=ng(`tab`,t,()=>{this.boardTab=e,this.draw()});r.setAttribute(`aria-pressed`,String(this.boardTab===e)),n.append(r)}let r=navigator.onLine?null:$(`p`,`note`,`You're offline. You can keep playing; scores stay on this device.`),i=o.rivals.map(([e,t])=>({name:`${e} (computer)`,score:this.rivalScore(e,t),you:!1}));t>0&&i.push({name:`You`,score:t,you:!0}),i.sort((e,t)=>t.score-e.score);let a=i.findIndex(e=>e.you),s=a>0?i[a-1]:null;return[n,$(`p`,`card note gap`,t===0?`No score on this board yet. Finish a run to get on it.`:s?`You are #${a+1}. ${rg(s.score-t+1)} more points to pass ${s.name.replace(` (computer)`,``)} and reach #${a}.`:`You are #1 on this board. Nobody is ahead of you.`),$(`div`,`stack`,...i.map((e,t)=>$(`div`,`card rank${e.you?` you`:``}`,$(`b`,``,String(t+1)),$(`span`,`grow`,e.name),$(`b`,``,rg(e.score))))),...[e.best>0?null:$(`div`,`card`,$(`b`,``,`No scores yet`),$(`span`,``,`Finish one run to see your rank here.`),ng(`primary`,`Start running`,()=>this.hooks.run())),r].filter(e=>!!e)]}crate(){let{save:e,shop:t}=this.hooks,n=e.data.crates,r=$(`div`,`crate${this.opening?` opening`:this.prize?` open`:``}`,$(`i`,`lid`),$(`i`,`base`)),i=$(`b`,`result`,this.opening?`Opening…`:this.prize?lg(this.prize):n?`${n} crate${n>1?`s`:``} waiting`:`Tap to open`);i.setAttribute(`role`,`status`);let a=Object.entries(o.crate.odds).map(([e,t])=>`${cg[e]} ${t}%`).join(`, `),s=ng(`primary`,n?`Open crate`:`Open crate · ${rg(o.items.crate)}`,()=>this.openCrate(t));return s.disabled=this.opening,[$(`div`,`card stage`,r,i),$(`p`,`card note`,`Odds: ${a}. Chillar prizes are ${o.crate.chillar.join(`, `)}. If you own every board, a board design becomes ${rg(o.crate.allBoardsChillar)} Chillar.`),s]}openCrate(e){if(this.opening)return;let t=e.openCrate();if(!t){this.bought(!1,o.items.crate,`a Mystery Crate`);return}this.hooks.changed(),this.hooks.crateSound();let n=document.body.classList.contains(`calm`);this.opening=!n,this.prize=t,this.draw(),n||window.setTimeout(()=>{this.opening=!1,this.page===`crate`&&this.draw()},1200)}},dg={"candy-circuit":`Bright and playful`,"neon-monsoon":`Rainy dusk, glowing edges`,"sunrise-jaali":`Warm sunrise, heritage arches`},fg=e=>e===`bharat`?`Bharat Express`:$d.cities.find(t=>t.id===e).name;function pg(e,t,n,r,i){let a=Z(e),o=new Map;for(let e of r){let n=document.createElement(`button`);n.type=`button`;let r=document.createElement(`b`);r.textContent=e.name;let a=document.createElement(`span`);if(a.textContent=e.note,n.append(r,a),e.swatch){let t=document.createElement(`span`);t.className=`swatch`,t.style.background=e.swatch,n.append(t)}n.addEventListener(`click`,()=>{n.blur(),s(e.id),i(e.id)}),Z(t).append(n),o.set(e.id,n)}let s=e=>{for(let[t,n]of o)n.setAttribute(`aria-pressed`,String(t===e))};return Q(n,()=>{a.hidden=!0}),{open(e){s(e),a.hidden=!1},close(){a.hidden=!0}}}var mg=e=>pg(`style-picker`,`style-choices`,`style-done`,_d.map(e=>{let t=l.styles.find(t=>t.id===e);return{id:e,name:t.name,note:dg[e],swatch:`linear-gradient(135deg, ${t.sky[0]}, ${t.sky[1]} 55%, ${t.edgeRail})`}}),e),hg=e=>pg(`city-picker`,`city-choices`,`city-done`,[...hd.map(e=>{let t=$d.cities.find(t=>t.id===e);return{id:e,name:t.name,note:`${t.localName} · ${t.tagline}`}}),{id:`bharat`,name:fg(`bharat`),note:`A new city after each tunnel`}],e),gg=1.8,_g=[[`board`,`Glide Board`],[`magnet`,`Magnet`],[`roller`,`Roller Boots`],[`sneakers`,`Stratos Sneakers`],[`double`,`Double Score`],[`boost`,`Boost`],[`shower`,`Coin shower`],[`slow`,`Slow trains`]],vg={magnet:`Magnet: coins come to you`,jetpack:`Jet Pack: fly and collect`,sneakers:`Super jump! Clears tall trains`,double:`Double Score!`,boost:`Boost!`,letter:`Letter found!`};function yg(e){if(e.level===t.doubleCoinsInLevel)return`Double Chillar inside`;let n=t.ring.levels[e.level-1];return n?n.coins?`Run through the ring: +${n.coins} Chillar`:n.letter?`Run through the ring: a letter`:`Ring: ${Math.round((n.crateChance??0)*100)}% chance of a Mystery Crate`:``}function bg(e,n){switch(e.type){case`pickup`:return e.kind===`snake`?`Purple snake! ${n} of ${t.snake.perCrate}`:vg[e.kind];case`perfect`:return`Perfect${e.combo>1?` x${e.combo}`:``}! +${e.bonus}`;case`shower`:return`Coin shower!`;case`gift`:return e.prize===`roller`?`Roller Boots! ${e.seconds} seconds of rolling`:e.prize===`coins`?`Surprise! ${e.coins} Chillar`:`Surprise! ${vg[e.power].split(`:`)[0]}`;case`boardBreak`:return`Your board saved you!`;case`diyaBreak`:return`Your Diya Shield saved you!`;case`event`:return`${{lassi:`Lucky Lassi`,watch:`Pocket Watch`,diya:`Diya Shield`,festival:`Festival Coin`,badge:`Runner Badge`}[e.item]}: ${e.text}`;case`ring`:return e.crate?`Tunnel clear! A Mystery Crate`:e.letter?`Tunnel clear! A letter found`:e.coins?`Tunnel clear! +${e.coins} Chillar`:`Tunnel clear! No crate this time`}}function xg(){let e=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return e.setAttribute(`viewBox`,`0 0 34 34`),e.setAttribute(`width`,`34`),e.setAttribute(`height`,`34`),e.setAttribute(`aria-hidden`,`true`),e.classList.add(`skate`),e.innerHTML=`<path d="M5 8h13v10h11a3 3 0 0 1 3 3v3H5z" fill="#fff" stroke="#1e1440" stroke-width="2" stroke-linejoin="round"/><path d="M5 8h13v5H5z" fill="#7b4de0"/><path d="M19 20l-3 4h4l-2 3" fill="none" stroke="#ffc83d" stroke-width="2"/><circle cx="9" cy="29" r="3" fill="#ffc83d" stroke="#1e1440" stroke-width="1.5"/><circle cx="16" cy="29" r="3" fill="#ffc83d" stroke="#1e1440" stroke-width="1.5"/><circle cx="23" cy="29" r="3" fill="#ffc83d" stroke="#1e1440" stroke-width="1.5"/><circle cx="29" cy="25" r="2" fill="#ff7a1a"/>`,e}function Sg(){let e=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return e.setAttribute(`viewBox`,`0 0 34 34`),e.setAttribute(`width`,`34`),e.setAttribute(`height`,`34`),e.setAttribute(`aria-hidden`,`true`),e.classList.add(`skate`),e.innerHTML=`<path d="M5 6h11l2 8h9a4 4 0 0 1 4 4v5H5z" fill="#fff" stroke="#1e1440" stroke-width="2" stroke-linejoin="round"/><path d="M5 6h11l1 4H5z" fill="#24d6e6"/><path d="M5 10h12l1 4H5z" fill="#7b4de0"/><path d="M13 18l4 3-4 3" fill="none" stroke="#ffc83d" stroke-width="2"/><rect x="5" y="24" width="26" height="3" rx="1.5" fill="#7ff6ff" stroke="#1e1440" stroke-width="1"/><path d="M8 28l2 4 2-4z" fill="#ff8a1f"/>`,e}var Cg=class{constructor(){y(this,`toast`,Z(`toast`)),y(this,`board`,Z(`board`)),y(this,`boards`,Z(`boards`)),y(this,`letters`,Z(`letters`)),y(this,`clock`,Z(`clock`)),y(this,`shownClock`,``),y(this,`chips`,void 0),y(this,`toastSteps`,0),y(this,`shownBoards`,-1),y(this,`warned`,!1),this.chips=_g.map(([e,t])=>{let n=document.createElement(`div`);n.className=`effect`;let r=document.createElement(`span`),i=document.createElement(`span`),a=document.createElement(`i`);return r.textContent=t,e===`roller`&&n.append(xg()),e===`sneakers`&&n.append(Sg()),n.append(r,i,a),n.hidden=!0,Z(`effects`).append(n),{effect:e,chip:n,time:i,bar:a,label:r,name:t}})}get saying(){return this.toastSteps>0}reset(){this.toastSteps=0,this.toast.hidden=!0}say(e,t=gg){this.toast.textContent=e,this.toastSteps=P(t)}step(){this.toastSteps>0&&this.toastSteps--}announce(e,t,n){this.say(e.type===`pickup`&&e.kind===`letter`&&n?n:bg(e,t))}setLetters(e,t){this.letters.textContent!==t&&this.letters.replaceChildren(...[...t].map(e=>{let t=document.createElement(`span`);return t.textContent=e,t})),this.letters.hidden=!1,this.letters.setAttribute(`aria-label`,`Letter hunt: ${e} of ${t.length}`),[...this.letters.children].forEach((t,n)=>{t.classList.toggle(`found`,n<e),t.classList.toggle(`next`,n===e)})}draw(e,t){let n=e.event?`${Math.floor(Math.ceil(e.clockSec)/60)}:${String(Math.ceil(e.clockSec)%60).padStart(2,`0`)}${e.diya?` · Diya Shield`:``}`:``;n!==this.shownClock&&(this.shownClock=n,this.clock.textContent=n),this.clock.hidden=!t||!e.event,this.clock.classList.toggle(`low`,!!e.event&&e.clockSec<=10),this.toast.hidden=!t||this.toastSteps===0,this.toast.classList.toggle(`out`,this.toastSteps>0&&this.toastSteps<=P(.6));for(let{effect:t,chip:n,time:r,bar:i,label:a,name:o}of this.chips){if(n.hidden=!e.effects.on(t),n.hidden){t===`roller`&&(this.warned=!1);continue}if(t===`board`){let t=N.perks[e.boardPerk],n=e.boardPerk===`none`?o:`${o}: ${t.name}`;a.textContent!==n&&(a.textContent=n)}if(t===`sneakers`&&n.classList.toggle(`fading`,e.effects.secondsLeft(`sneakers`)<=N.sneakersFadeSec),t===`roller`){let t=e.effects.secondsLeft(`roller`)<=N.rollerFadeSec;n.classList.toggle(`fading`,t),t&&!this.warned&&(this.warned=!0,this.say(`Boots fading: get ready to run!`,2))}let s=`${Math.ceil(e.effects.secondsLeft(t))} s`;r.textContent!==s&&(r.textContent=s),i.style.width=`${e.effects.fraction(t)*100}%`}e.boards!==this.shownBoards&&(this.shownBoards=e.boards,this.boards.textContent=String(e.boards));let r=e.boards===0||e.effects.on(`board`)||e.flight!==null;this.board.disabled!==r&&(this.board.disabled=r)}};function wg(e,t,n){let r=Z(`ready`),i=Z(`ready-choices`),a={express:!1,booster:!1,board:!1,sneakers:!1,event:!1},s=()=>e.data,c=[{id:`express`,name:`Express Start`,note:()=>`Zoom ${N.headStartToM} m with no obstacles, then drop in safely`,owned:()=>s().headStarts,price:o.items.headStart,buy:()=>t.buyItem(`headStart`)},{id:`booster`,name:`Score Booster`,note:()=>`Start the run at x${N.scoreBoosterTo} score`,owned:()=>s().boosters,price:o.items.booster,buy:()=>t.buyItem(`booster`)},{id:`board`,name:`Glide Board`,note:()=>{let e=N.perks[ne(s().board).perk];return`${ne(s().board).name}: ${e.name===`No perk`?e.text:`${e.name}, ${e.text}`}`},owned:()=>null,price:null,buy:()=>!0},{id:`sneakers`,name:`Stratos Sneakers`,note:()=>`Start with ${N.sneakersSec} s of super jump`,owned:()=>s().sneakers,price:o.items.sneakers,buy:()=>t.buyItem(`sneakers`)}],l=wf();if(l){let e=[l.items.lassi&&`Lucky Lassi`,l.items.watch&&`Pocket Watch`,l.items.diya&&`Diya Shield`].filter(Boolean).join(`, `),t=Of().map(e=>`${e.label} ${e.percent}%`).join(`, `);c.unshift({id:`event`,name:`Event: ${l.name}`,note:()=>`A ${l.runSec} s dash with ${e}. Lassi gives: ${t}. Ends ${Ef(l)}.`,owned:()=>null,price:null,buy:()=>!0})}let u=new Map;for(let e of c){let t=document.createElement(`button`);t.type=`button`,t.dataset.item=e.id,i.append(t),u.set(e.id,t),t.addEventListener(`click`,()=>{t.blur(),a[e.id]?a[e.id]=!1:((e.owned()??1)>0||e.buy())&&(a[e.id]=!0),d()})}let d=()=>{for(let e of c){let n=u.get(e.id),r=e.owned(),i=r===0&&e.price!==null,o=i?`Buy for ${e.price} Chillar`:r===null?e.id===`event`?`${Df(s())} ${l.festivalCoin.name}s`:`Free`:`You have ${r}`;n.replaceChildren();let c=document.createElement(`b`);c.textContent=e.name;let d=document.createElement(`span`);d.textContent=e.note();let f=document.createElement(`span`);f.className=`perk`,f.textContent=o,n.append(c,d,f),n.setAttribute(`aria-pressed`,String(a[e.id])),n.disabled=i&&t.balance()<e.price}},f=()=>document.querySelector(`.screen.home`),p=()=>{r.hidden=!0,f().style.visibility=``};return Q(`ready-back`,p),Q(`ready-go`,()=>{p(),n({...a})}),{open(){for(let e of Object.keys(a))a[e]=!1;d(),f().style.visibility=`hidden`,r.hidden=!1},close:p,get isOpen(){return!r.hidden}}}function Tg(e){let t=Math.min(Math.max(e/c.rampSec,0),1);return c.startMps+(c.maxMps-c.startMps)*t*t*(3-2*t)}var Eg=.25,Dg=[[0,c.startMps]];for(let e=Eg,t=0;e<=c.rampSec+Eg;e+=Eg)t+=Tg(e-Eg/2)*Eg,Dg.push([t,Tg(e)]);function Og(e){let t=0,n=Dg.length-1;if(e>=Dg[n][0])return c.maxMps;for(;n-t>1;){let r=t+n>>1;Dg[r][0]<=e?t=r:n=r}let[r,i]=Dg[t],[a,o]=Dg[n];return i+(o-i)*Math.max(e-r,0)/(a-r)}function kg(u,f){let m=Z(`scene`),g=new Ed(Td()),_=new am(g.data.runner),v=new $h(m,e,_);v.setHero(Z(`hero-canvas`));let y=new Sp,b=new se,x=new bp,S=x.player,C=[],w={x:0,y:0,height:r.standingHeightM,grounded:!0,rising:!1,sliding:!1,lean:0,down:!1,caught:!1,stumbling:!1,chased:!1,home:!0,results:!1,preview:!1,celebrate:!1,runSec:0,speed01:0,distance:0,board:!1,flying:!1,shielded:!1,rolling:!1,sneakers:!1,apexM:r.jumpApexM},T=!1,E=new cf(g),D=new ie(g,E),O=null,k=window.matchMedia(`(prefers-reduced-motion: reduce)`),A=new Cg,j=new ee,M=new Fd,N=new Qd,te=Z(`praise`),re=Z(`air-lines`),ae=e=>{g.data.settings.vibration&&navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(e)},oe=new jd((e,t)=>{j.play(e,t),e===`crash`?ae(80):(e===`stumble`||e===`boardBreak`)&&ae(40)}),ce=()=>k.matches||g.data.settings.calm,le=Z(`head-start`),ue=Z(`booster`),de=!1,pe=0,me=e=>pe||Og(e),he=0,ge=!0,_e=u&&Number(f.get(`start`))||0,ve=u&&Number(f.get(`slow`))||1,ye=u&&f.has(`seed`)?Number(f.get(`seed`))||0:null,be=0,xe=-1,Se=0,Ce=u?()=>{}:uf,F=e=>e.toLocaleString(`en-IN`),we=()=>({...x.tally,chillar:x.collected,metres:Math.floor(x.distance),score:x.score.value,snakes:x.rewards.snakes}),Te=()=>{ge||u||x.steps===0||(ge=!0,E.earn(x.collected,`run`),g.update(e=>void(O=Wf(e,we(),x.rewards,Re))))},Ee=()=>{Z(`best`).textContent=F(g.data.best),Z(`bank`).textContent=F(E.balance()),Z(`tokens`).textContent=F(g.data.tokens),Z(`crates`).textContent=String(g.data.crates),Z(`crates`).hidden=g.data.crates===0,Z(`play`).textContent=g.data.runs>0?`Continue`:`Tap to Run`},I=af(e=>{ze=e,Be=0,g.update(t=>void(t.route=e)),Ke(!0),I.show(e)}),De=()=>{I.show(ze),Z(`result-title`).textContent=x.status===`caught`?`Marshal Veer caught up!`:x.status===`finished`?`Time up!`:`Run over`,O=null;let e=g.data.runners.length,t=g.data.best;Te();let n=O;T=n?.newBest??!1,Z(`result-score`).textContent=F(x.score.value),Z(`result-chillar`).textContent=F(x.collected),Z(`result-distance`).textContent=`${F(Math.floor(x.distance))} m`,Z(`result-rank`).textContent=`#${1+o.rivals.filter(([,e])=>e>x.score.value).length}`;let r=x.status===`finished`?`${x.event?.name??`Event`} finished`:x.cause?`${x.status===`caught`?`Caught after clipping`:`Hit`} ${x.cause}`:`Run over`,i=g.data.best;I.note=`${r} · ${T?`new best!`:`best ${F(i)}`}`,I.show(ze);let a=x.score.value;Z(`result-compare`).textContent=`${T?`New best! ${F(a)}, up ${F(a-t)} on your old best`:`This run ${F(a)} · Best ${F(i)} (${F(i-a)} to beat it)`} · +${F(x.collected)} Chillar banked`;let{crates:s,letters:c,snakes:l}=x.rewards,u=[n?.setDone?`Mission set done: multiplier x${yf(n.setDone)}`:``,n?.streak?`Word complete: ${n.streak.crate?`a Mystery Crate`:`+${n.streak.chillar} Chillar`}`:``,...(n?.awards??[]).map(e=>`Award: ${e}`),s?`Mystery Crate +${s}`:``,c?`Letters +${c}`:``,l?`Purple snakes +${l}`:``,x.rewards.festival&&x.event?`${x.event.festivalCoin.name}s +${x.rewards.festival} (you have ${Df(g.data)}, they end ${Ef(x.event)})`:``,x.rewards.badges?`Runner Badges +${x.rewards.badges}`:``,g.data.runners.length>e?`Runner unlocked: ${fe.runners.find(e=>e.id===g.data.runners[g.data.runners.length-1]).name}`:``].filter(Boolean).join(` · `);Z(`result-won`).textContent=u,Z(`result-won`).hidden=!u;let d=Z(`result-gift`);Z(`result-gift-box`).hidden=!g.data.giftWaiting,d.disabled=!1,Z(`result-gift-text`).textContent=`Surprise gift! Tap to open`,Z(`result-gift-odds`).textContent=`Daily word done! Odds: ${Object.entries(o.crate.odds).map(([e,t])=>`${L[e]} ${t}%`).join(`, `)}`,Z(`result-missions`).replaceChildren(ag(g.data.missions.set,g.data.missions.progress));let f=gf(g.data.missions.set).map((e,t)=>Math.min((g.data.missions.progress[t]??0)/e.target,1));Z(`result-started`).textContent=`${f.filter(e=>e>0).length} of 3 started`,Z(`result-bar`).style.width=`${f.reduce((e,t)=>e+t,0)/f.length*100}%`,Z(`high-score`).textContent=F(x.score.value),Z(`high`).hidden=!T,T&&j.play(`highScore`)},L={chillar:`Chillar`,headStart:`Express Start`,booster:`Score Booster`,token:`Revive token`,board:`Board design`},Oe=()=>{A.setLetters(Math.min(If(g.data)+(ge?0:x.rewards.letters),x.word.length),x.word)},ke=()=>{let{set:e,progress:t}=g.data.missions;Z(`pause-missions`).replaceChildren(ag(e,vf(gf(e),t,we())))},R=0,Ae=!1,je=!1,Me=()=>o.revive.firstCost*2**x.revives,Ne=()=>!je&&g.data.tokens<Me()&&df()!==null,Pe=()=>!u&&x.status!==`finished`&&x.distance>=o.revive.minDistanceM&&(g.data.tokens>=Me()||Ne()),Fe=()=>{let e=Me(),t=g.data.tokens,n=Z(`revive-token`);n.hidden=t<e,n.textContent=`♥ Revive · ${e} token${e>1?`s`:``}`;let r=Z(`revive-coins`);r.hidden=!Ne(),r.textContent=`Second chance · ${df()} Stratos Coins`,Z(`revive-note`).textContent=`You have ${t} token${t===1?``:`s`}. The cost doubles each time in one run.`,R=o.revive.countdownSec,Ae=!1,Ce(`reward_offered`,{type:`revive`})},Ie=()=>{y.state===`revive`&&x.revive()&&(Ce(`reward_taken`,{type:`revive`}),j.play(`revive`),he=0,b.reset(),y.go(`running`),window.focus())},Le=e=>{Ae||(R=Math.max(R-e,0),Z(`count`).textContent=String(Math.ceil(R)),Z(`countdown`).style.setProperty(`--left`,String(R/o.revive.countdownSec)),R===0&&y.go(`results`))},Re=g.data.style,ze=g.data.route,Be=0,Ve=-1,He={track:`home`,level:1,cutoff:d},Ue=`loading`,We=()=>{let e=p(y.state,vd(ze,Be));y.state===`results`&&(Ue===`running`||Ue===`revive`)?j.runOver(e):j.setScene(e,h(He,e,Ue,y.state)),He=e,Ue=y.state},Ge=()=>{x.tally.boards>0&&x.boards++,g.update(e=>void(e.tutorialDone=!0))},Ke=(e=!1)=>{document.documentElement.dataset.style=Re;let t=lm(vd(ze,Be),Re);v.setTheme(t,e,y.state===`results`?.2:void 0);let n=e=>`#${e.toString(16).padStart(6,`0`)}`,r=document.documentElement.style;r.setProperty(`--city-top`,n(t.sky[0])),r.setProperty(`--city-bottom`,n(t.sky[1])),r.setProperty(`--city-rail`,n(t.rail)),Z(`open-city`).textContent=fg(ze),We()},qe=mg(e=>{Re=e,g.update(t=>void(t.style=e)),Ke()}),Je=hg(e=>{ze=e,g.update(t=>void(t.route=e)),Ke()});Q(`open-city`,()=>Je.open(ze)),Q(`style-done`,()=>g.update(e=>void(e.styleChosen=!0)));let Ye=()=>{if(ze!==`bharat`)return;let e=x.tunnelAhead(),t=e.index+ +(x.distance>(e.start+e.end)/2);x.distance>e.start-60&&Ve!==e.index&&(Ve=e.index,v.prepare(lm(vd(ze,e.index+1),Re))),t!==Be&&(Be=t,Ke(!0))},Xe=()=>{Te(),x.upgrades=g.data.upgrades,x.badgeFor=Af(g.data),x.boardPerk=ne(g.data.board).perk,x.baseMultiplier=yf(g.data.missions.set),x.word=Mf(),x.lettersWanted=x.word.length-If(g.data),je=!1,x.reset(ye??Date.now()&0x7fffffff,me,_e),A.reset(),oe.reset(x),N.reset(),te.classList.remove(`show`),lt.reset(),!u&&!g.data.tutorialDone?M.start():M.stop(),de=g.data.runs<3,Oe(),ge=!1,he=0,v.resetCamera(),b.reset(),C.length=0,be=0,xe=-1,Se=cp(_e).index,Be=Se,Ve=-1,Ke()},Ze=Z(`banner`),Qe=Z(`chase`),$e=[...document.querySelectorAll(`.warning`)],et=[!1,!1,!1],tt=()=>{be>0&&be--;let e=x.tunnelAhead();x.distance>=e.start&&xe!==e.index&&(xe=e.index,be=P(a.bannerSec),Z(`banner-title`).textContent=e.name,Z(`banner-tip`).textContent=[e.tip,yg(e)].filter(Boolean).join(`. `))},nt=()=>{if(x.status!==`running`)++he===P(s.crashDelaySec)&&y.go(Pe()?`revive`:`results`);else{for(let e of C)x.handle(e),M.did(e);C.length=0,M.active&&x.keepClear(),x.step(),oe.watch(x);for(let e of N.watch(x))e.type===`takeoff`?v.airTakeOff(x.player.x,x.player.prevY):e.type===`landing`?v.airLand(x.player.x,x.player.y,e.gold):e.type===`praise`&&(j.play(`nice`),te.textContent=of.praiseText,te.classList.remove(`show`),te.offsetWidth,te.classList.add(`show`));if(M.step()&&(Ge(),A.say(`Now run!`)),tt(),A.step(),de&&!M.active&&x.steps===P(30)&&!x.effects.on(`board`)&&A.say(`Double tap or Space: Glide Board saves one crash`,3.5),!u&&!M.active&&!A.saying&&x.status===`running`){let e=Rd(x,g.data.tips);e&&(A.say(Id[e],2.5),g.update(t=>void t.tips.push(e)))}Ye();for(let e of x.events){(e.type===`boardBreak`||e.type===`diyaBreak`)&&v.effects.boardBreak(),e.type===`gift`&&v.effects.giftBurst(S.x,S.y);let n=x.word,r=If(g.data)+x.rewards.letters,i=e.type===`pickup`&&e.kind===`letter`;A.announce(e,(g.data.snakes+x.rewards.snakes)%t.snake.perCrate||t.snake.perCrate,i?`${n[Math.min(r,n.length)-1]??``} found! ${Math.min(r,n.length)} of ${n.length}`:void 0),(i||e.type===`ring`&&e.letter)&&Oe()}x.events.length=0,x.status===`running`?x.distance>=sp(Se,x.headStart).end&&(x.tally.tunnels++,Ce(`level_complete`,{level:++Se})):ce()||v.shake(s.shakeSec,s.shakeM)}},rt=e=>{y.state===`running`&&C.push(e)},it=()=>y.go(y.state===`paused`?`running`:`paused`),at=()=>{Xe(),y.go(`running`)&&Ce(`level_start`)};y.onChange((e,t)=>{e!==`home`&&(pt.close(),qe.close(),Je.close(),ot.close(),Z(`high`).hidden=!0),e===`running`&&(T=!1),e===`running`&&(t===`paused`||t===`revive`)?b.reset():e===`running`&&t===`home`?(Xe(),Ce(`level_start`)):e===`home`&&(x.eventPlan=null,Xe()),C.length=0,We(),e===`running`&&t!==`paused`&&t!==`revive`&&j.play(`stationBell`),e===`home`&&Ee(),tf(e),e===`paused`&&ke(),e===`revive`&&Fe(),e===`results`&&(Ce(`game_over`,{score:x.score.value,distance:Math.floor(x.distance)}),De(),Z(T?`high-done`:`again`).focus({preventScroll:!0}))});let ot=new ug({save:g,economy:E,shop:D,preview:e=>{w.preview=e!==null,_.setRunner(e??g.data.runner)},changed:()=>{st(),Ee()},run:()=>y.go(`running`),set:e=>ft(e),pickStyle:()=>{ot.close(),qe.open(Re)},styleName:()=>l.styles.find(e=>e.id===Re).name,crateSound:()=>j.play(`crateOpen`)}),st=()=>{let e=ne(g.data.board);_.setBoard(e.body,e.stripe)},ct=0,lt=new Dd,ut=()=>{let e=g.data.settings.quality;for(let t=0;t<ct;t++)e=Od(e);return e},dt=()=>{let e=g.data.settings;j.setOptions(e.music,e.sfx,e.musicVolume),v.setQuality(ut()),document.body.dataset.quality=ut(),v.effects.calm=ce(),document.body.classList.toggle(`calm`,ce()),Z(`mute`).setAttribute(`aria-pressed`,String(e.music||e.sfx)),Z(`pause-music`).setAttribute(`aria-checked`,String(e.music)),Z(`pause-sfx`).setAttribute(`aria-checked`,String(e.sfx))},ft=e=>{g.update(t=>void Object.assign(t.settings,e)),dt()};k.addEventListener(`change`,dt),Q(`mute`,()=>{let e=!(g.data.settings.music||g.data.settings.sfx);ft({music:e,sfx:e})}),Q(`pause-music`,()=>ft({music:!g.data.settings.music})),Q(`pause-sfx`,()=>ft({sfx:!g.data.settings.sfx})),Q(`open-settings`,()=>ot.open(`settings`)),Q(`coach-skip`,()=>{M.stop(),Ge()});for(let e of[`pointerdown`,`pointerup`,`keydown`])window.addEventListener(e,()=>j.unlock(),!0);document.addEventListener(`click`,e=>{e.target instanceof Element&&e.target.closest(`button`)&&!e.target.closest(`#board, #debug`)&&j.play(`button`)}),Q(`open-shop`,()=>ot.open(`shop`)),Q(`open-runners`,()=>ot.open(`runners`)),Q(`open-missions`,()=>ot.open(`missions`)),Q(`open-ranks`,()=>ot.open(`ranks`)),Q(`result-gift`,()=>{let e=D.openDailyGift();e&&(Z(`result-gift`).disabled=!0,Z(`result-gift-text`).textContent=lg(e),j.play(`giftOpen`))}),Q(`ask-run`,()=>y.go(`running`)),Q(`ask-close`,()=>ot.back()),Q(`result-shop`,()=>{y.go(`home`)&&ot.open(`shop`)}),Q(`high-done`,()=>{Z(`high`).hidden=!0,Z(`again`).focus({preventScroll:!0})}),Q(`revive-skip`,()=>y.go(`results`)),Q(`revive-token`,()=>{let e=Me();y.state!==`revive`||g.data.tokens<e||(u||g.update(t=>void(t.tokens-=e)),Ie())}),Q(`revive-coins`,()=>{Ae=!0,ff(()=>{je=!0,Ie()},()=>Ae=!1)}),wp(rt,()=>{ot.page?ot.back():(y.state===`running`||y.state===`paused`)&&it()}),Ep(m,n,rt),Q(`board`,()=>rt(`board`)),Q(`head-start`,()=>{(u||g.data.headStarts>0)&&x.useHeadStart()&&!u&&g.update(e=>void e.headStarts--)}),Q(`booster`,()=>{(u||g.data.boosters>0)&&x.useScoreBooster()&&!u&&g.update(e=>void e.boosters--)});let pt=wg(g,D,e=>{x.eventPlan=e.event?wf():null,y.go(`running`)&&(e.express&&g.data.headStarts>0&&x.useHeadStart()&&g.update(e=>void e.headStarts--),e.booster&&g.data.boosters>0&&x.useScoreBooster()&&g.update(e=>void e.boosters--),e.sneakers&&g.data.sneakers>0&&(g.update(e=>void e.sneakers--),x.startItems({sneakers:!0})),e.board&&x.startItems({board:!0}))});Q(`play`,()=>u&&!f.has(`ready`)?y.go(`running`):pt.open()),Q(`pause`,()=>y.go(`paused`)),Q(`resume`,()=>y.go(`running`)),Q(`restart`,at),Q(`again`,at),Q(`home`,()=>y.go(`home`)),Q(`result-home`,()=>y.go(`home`));let mt=()=>y.state===`running`&&y.go(`paused`);window.addEventListener(`blur`,mt),document.addEventListener(`visibilitychange`,()=>{document.hidden&&mt(),j.setHidden(document.hidden)}),window.addEventListener(`pagehide`,Te),m.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),mt()}),document.addEventListener(`touchmove`,e=>e.preventDefault(),{passive:!1}),document.addEventListener(`contextmenu`,e=>e.preventDefault());let ht=Z(`score`),gt=Z(`multiplier`),_t=Z(`collected`),vt=Z(`readout`);if(u){Z(`debug`).hidden=!1;let e=()=>{Xe(),(y.state===`paused`||y.state===`results`)&&y.go(`running`)};Q(`speed`,()=>{let t=c.debugStepsMps;pe=t[(t.indexOf(pe)+1)%t.length]??0,Z(`speed`).textContent=pe?`${pe} m/s`:`Speed`,e()});let t=0;Q(`tunnel`,()=>{_e=sp(t).start-80,t=(t+1)%5,e()});let n=[`magnet`,`jetpack`,`sneakers`,`double`],r=0;Q(`power`,()=>{let e=n[r++%n.length];y.state===`running`&&(x.give(e),A.announce({type:`pickup`,kind:e},0))}),Q(`gift`,()=>{y.state===`running`&&x.items.push({kind:`gift`,lane:S.lane,at:x.distance+14,done:!1})}),Q(`kicks`,()=>{y.state===`running`&&x.items.push({kind:`sneakers`,lane:S.lane,at:x.distance+14,done:!1})});let i=0;Q(`extra`,()=>{if(y.state!==`running`)return;let e=[`lassi`,`watch`,`diya`,`festival`,`badge`];x.items.push({kind:e[i++%e.length],lane:S.lane,at:x.distance+14,done:!1})}),Q(`runner`,()=>{_.setRunner(td[(td.indexOf(_.runner)+1)%td.length])});let a=Z(`safe`);Q(`safe`,()=>{x.safe=!x.safe,a.setAttribute(`aria-pressed`,String(x.safe))}),Object.assign(window,{__ge:()=>({state:y.state,status:x.status,lane:S.lane,x:S.x,y:S.y,height:S.height,steps:x.steps,distance:x.distance,obstacles:x.obstacles.length,draws:v.drawCalls,coins:x.coins.length,collected:x.collected,score:x.score.value,speed:x.speed,boards:x.boards,riding:x.effects.on(`board`),flying:x.flight?.kind??null,multiplier:x.score.multiplier,quality:ct,audio:{...j.state,played:[...j.played]},lesson:M.lesson?.id??null,o1:x.obstacles.filter(e=>e.type===`O1`&&e.lane===S.lane&&e.start>x.distance).map(e=>e.start-x.distance)[0]??null,ahead:x.items.filter(e=>!e.done&&e.at>x.distance).map(e=>({kind:e.kind,away:e.at-x.distance}))})})}let yt=()=>{et.fill(!1);for(let e of x.obstacles){let t=e.start-x.distance;e.type===`O6`&&t>0&&t<=i.movingWindowM&&(et[e.lane]=!0)}for(let e=0;e<$e.length;e++)$e[e].hidden=!et[e]||y.state!==`running`},bt=Z(`coach`),xt=window.matchMedia(`(pointer: coarse)`),St=``,Ct=e=>{let t=e?M.lesson:null;bt.hidden=!t;let n=t?`${t.id}${M.praising}`:``;t&&n!==St&&(St=n,Z(`coach-icon`).textContent=M.praising?`✓`:t.icon,Z(`coach-title`).textContent=M.praising?`Nice!`:t.title,Z(`coach-hint`).textContent=M.praising?``:xt.matches?t.touch:t.keys)},wt=performance.now(),Tt=-1,Et=-1,Dt=-1,Ot=0,kt=e=>{let t=Math.min((e-wt)/1e3,.25)*(u?window.__slow??ve:1);wt=e,y.state===`running`&&!u&&lt.frame(t)&&ut()!==`low`&&(ct++,dt()),y.state===`running`&&(Ot=b.advance(t,()=>y.state===`running`&&nt()));let n=x.status===`running`?Ot:1;w.x=S.prevX+(S.x-S.prevX)*n,w.y=S.prevY+(S.y-S.prevY)*n,w.distance=x.prevDistance+(x.distance-x.prevDistance)*n,w.height=S.height,w.grounded=S.grounded,w.sliding=S.sliding,w.lean=S.lean,w.down=(x.status===`crashed`||x.status===`caught`)&&y.state!==`results`,w.rising=S.y>S.prevY,w.caught=x.status===`caught`,w.chased=x.stumbleLeft>0,w.stumbling=x.stumbleLeft>P(a.stumbleWindowSec-.4),w.results=y.state===`results`,w.home=y.state===`home`||y.state===`loading`||w.results,y.state===`revive`&&Le(t),w.celebrate=w.home&&T,w.runSec=x.steps/P(1),w.speed01=(x.speed-c.startMps)/(c.maxMps-c.startMps),w.board=x.effects.on(`board`),w.flying=x.flight!==null,w.rolling=x.rolling,w.sneakers=x.effects.on(`sneakers`),w.apexM=x.player.apex||r.jumpApexM,w.shielded=x.effects.on(`safe`),v.render(w,x,w.speed01,y.state===`paused`?0:t);let i=y.state===`running`;re.classList.toggle(`on`,i&&!x.player.grounded&&!x.player.flying&&x.flight===null&&!ce());let o=x.tunnelAhead();j.setTunnel(i&&x.distance>=o.start&&x.distance<o.end),Ct(i),Ze.hidden=!i||be===0,Qe.hidden=!i||x.stumbleLeft===0,yt(),A.draw(x,i);let s=i&&x.canChooseStartItems;if(le.hidden=!u||!s||x.headStart||!(u||g.data.headStarts>0),ue.hidden=!u||!s||x.effects.boosterPlus>0||!(u||g.data.boosters>0),Z(`head-starts`).textContent=u?`∞`:String(g.data.headStarts),Z(`boosters`).textContent=u?`∞`:String(g.data.boosters),x.score.value!==Tt&&(Tt=x.score.value,ht.textContent=String(Tt).padStart(6,`0`)),x.collected!==Et&&(Et=x.collected,_t.textContent=String(Et)),x.score.multiplier!==Dt&&(Dt=x.score.multiplier,gt.textContent=`x${Dt}`),u){let e=S.sliding?`slide`:S.grounded?`run`:`air`;vt.textContent=`${y.state}  ${e}\nlane ${S.lane}  y ${S.y.toFixed(2)}\nhitbox ${S.height} m\n${x.speed.toFixed(1)} m/s  ${Math.floor(x.distance)} m\ndraws ${v.drawCalls}`}requestAnimationFrame(kt)};st(),dt(),Xe(),y.go(`home`),Z(`loading`).remove(),!g.data.styleChosen&&!u&&qe.open(Re),requestAnimationFrame(kt)}var Ag=new URLSearchParams(location.search);kg(Ag.has(`debug`),Ag);