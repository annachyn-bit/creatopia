/* สัตว์เลี้ยงในออฟฟิศ: ไข่ เลี้ยง โต เกิดใหม่ · ติดตั้งด้วย tools/pets.py (สกิล office-pet)
   เปิด = SET.pet.on true · ปิด = { on: false, frozen: true } (น้องหยุดเวลา) · ไม่มี SET.pet = ออฟฟิศเหมือนเดิมทุกอย่าง
   ข้อมูลอยู่ใน game/state ช่อง pet จึงตรงกันทุกเครื่อง · เวลาคิดจากนาฬิกาจริง (p.t = คิดถึงตอนไหนแล้ว) */
"use strict";
window.PET = (() => {
const HR = 3600e3, DAY = 24 * HR; let api = null, skew = 0;
const now = () => Date.now() + skew, still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const ic = n => `<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const has = () => !!(api && api.get().pet && Object.keys(SETS).length), on = () => has() && api.get().pet.on === true;
const demo = null;
const S = new Proxy({}, { get: (_, k) => (demo || api.get().pet || {})[k], set: (_, k, v) => { (demo || api.get().pet)[k] = v; return true; } });   // the office swaps its whole state on every sync, so always go through it
const CSS = `:host{--pink:#f279b2;--blue:#6fb2f5;--yel:#f5b833;--moon:#a583ee}
*{box-sizing:border-box;margin:0}
[hidden]{display:none!important}
button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button:focus-visible,input:focus-visible{outline:3px solid var(--on);outline-offset:2px}
svg.i{width:1em;height:1em;vertical-align:-.14em;flex:none}
.pill{display:inline-flex;align-items:center;gap:5px;height:36px;padding:0 12px 0 9px;border-radius:20px;background:var(--room);border:2px solid var(--line);font-weight:600;font-size:16px;color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap}
.pill svg{font-size:20px}
.spr{display:block;background-repeat:no-repeat;height:var(--h);width:calc(var(--h)*var(--r));background-size:calc(var(--n)*100%) 100%;background-position:calc(var(--f)*100%/(var(--n) - 1)) 0}
.spr{position:relative}.spr::after{content:"";position:absolute;inset:0;background:var(--lid) calc(var(--f)*100%/(var(--n) - 1)) 0/calc(var(--n)*100%) 100% no-repeat;opacity:0;animation:pt-blink 5.2s var(--bl,0s) step-end infinite}@keyframes pt-blink{0%,38.6%,45.2%,86.6%{opacity:0}36%,42.6%,84%{opacity:1}}
.say{position:absolute;bottom:calc(100% + 2px);left:50%;transform:translateX(-50%);background:var(--room);border:2px solid var(--line);border-radius:14px;padding:3px 11px;font:400 15px Itim,Mitr;white-space:nowrap;color:var(--ink);z-index:4}
.say::after{content:"";position:absolute;left:50%;top:100%;border:7px solid transparent;border-top-color:var(--line);margin-left:-7px}

.pop{position:relative;width:min(540px,calc(100vw - 12px));height:min(920px,calc(100dvh - 12px - var(--safe-t,0px) - var(--safe-b,0px)));font:400 15px/1.45 Mitr,"Noto Sans Thai",sans-serif;color:var(--ink);text-align:left;border-radius:26px;overflow:hidden;background:var(--page);border:3px solid var(--line);box-shadow:0 6px 0 var(--sh);display:flex;flex-direction:column;isolation:isolate}
.pop>*{position:relative;z-index:1}
.pop::after{content:"";position:absolute;inset:4px;border:2px dashed var(--line);border-radius:19px;pointer-events:none;z-index:10}
.card{background:var(--room);border:2px solid var(--line);box-shadow:0 3px 0 var(--sh);border-radius:18px}

.rnd{width:42px;height:42px;flex:none;border-radius:50%;background:linear-gradient(var(--achi),var(--ac));box-shadow:0 6px 16px #0003,inset 0 1px 2px #ffffff40;color:#fff;display:grid;place-items:center;font-size:18px}
.head{display:flex;gap:8px;align-items:center;padding:13px 13px 8px}
.head::before{content:"";position:absolute;inset:0 0 -30px;background:linear-gradient(var(--page) 45%,#0000);z-index:-1;pointer-events:none}
.face{width:68px;height:68px;border-radius:50%;flex:none;overflow:hidden;border:3px solid var(--line);background:var(--room);position:relative;z-index:1}
.face .spr{position:absolute;left:50%;top:4px;transform:translateX(-50%)}
.f-baby .spr{top:-1px}.f-young .spr{top:-5px}.f-grown .spr{top:-3px}
.who{flex:1;min-width:0;color:#fff;background:linear-gradient(var(--achi),var(--ac));border-radius:24px;margin-left:-38px;padding:4px 14px 6px 40px;text-shadow:0 1px 2px var(--acsh);box-shadow:0 6px 16px #0003,inset 0 1px 2px #ffffff40}
.who .nm{display:flex;align-items:center;gap:4px;font:400 22px/1.2 Itim,Mitr;max-width:100%;text-align:left;padding:1px 0}
.who .nm span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.who .nm svg{font-size:17px}
.who small{display:block;font-size:12px;color:#fff;margin-top:1px;white-space:nowrap}
.who form{display:flex;gap:6px}
input[name=n]{background:var(--room2)!important;color:var(--ink)!important;text-shadow:none}
.who input{min-width:0;flex:1;height:40px;border-radius:12px;border:2px solid var(--line);padding:0 10px;font:400 18px Itim,Mitr}
.who form button{text-shadow:none;background:var(--room);border-radius:12px;padding:0 12px;color:var(--ink);font-weight:500}
.lv.kind{color:#fff;min-height:32px;padding:0}
.lv{display:flex;align-items:center;gap:8px;font-size:12.5px;white-space:nowrap}
.lv i{font-style:normal;font-weight:600;font-size:14px;text-shadow:none;background:var(--room);color:var(--ink);border-radius:12px;padding:1px 10px}
.bar{display:block;flex:1;height:12px;border-radius:9px;background:var(--room2);border:1.5px solid var(--line);overflow:hidden;min-width:0}
.bar u{display:block;height:100%;border-radius:6px;background:var(--c,var(--moon));transition:width .5s}
.head .bar{background:#0000003d;border-color:#ffffffb3}
.head .bar u{background:linear-gradient(#ffe9ae,#f0b23f)}
.stats{margin:0 10px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:7px 2px}
.stats div{padding:0 6px;border-left:1.5px solid var(--line)}
.stats div:first-child{border:0}
.stats p{display:flex;align-items:center;gap:4px;font-weight:500;font-size:13.5px;white-space:nowrap}
.stats p svg{font-size:18px}
.stats .v{display:flex;align-items:center;gap:4px;margin-top:3px}
.stats em{font-style:normal;font-size:12px;font-weight:500;font-variant-numeric:tabular-nums}
.stats .low em{color:var(--low);font-weight:600}
.scene{flex:1;min-height:120px;z-index:0!important;container-type:size}
.scene .bg{position:absolute;left:50%;width:max(118cqw,150cqh);top:76cqh;transform:translate(-50%,-70%);-webkit-mask:linear-gradient(#000 82%,#0000);mask:linear-gradient(#000 82%,#0000);pointer-events:none}
.scene .bed{position:absolute;left:50%;bottom:9cqh;transform:translateX(-50%);padding:0}
.scene .bed img{display:block;height:min(74cqh,68cqw)}
.scene .pet{position:absolute;left:50%;padding:0;transform:translateX(-50%);z-index:2}
.pet .spr,.egg .spr{transform-origin:50% 100%;filter:var(--rim,none)}
.scene .say{bottom:min(var(--b),calc(100cqh - var(--h,42px)));left:calc(50% + var(--x,0px));font-size:17px;line-height:1.25;padding:5px 14px;z-index:5;width:max-content;max-width:74%;white-space:normal;text-align:center}
.say[hidden]{display:none}
.egg{position:absolute;left:50%;bottom:7cqh;transform:translateX(-50%);padding:0;z-index:2}
.glow{position:absolute;left:50%;top:50%;width:min(90cqw,120cqh);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(#fffbe0 0,#ffeb9fdd 34%,#ffd86a66 50%,#ffd86a00 70%);z-index:1;pointer-events:none}
.gold .spr{filter:var(--gf,sepia(1) saturate(3.2) hue-rotate(-8deg) brightness(var(--gb,1.06)))}
.legend .spr{filter:drop-shadow(0 0 7px #ffe07a) drop-shadow(0 0 16px #ffc93c)}
.acts{display:grid;grid-template-columns:repeat(3,1fr);gap:11px;padding:10px 10px 6px}
.act{position:relative;padding:9px 4px 8px;text-align:center;min-width:0}
.act img{display:block;height:clamp(44px,9vh,84px);margin:0 auto 3px;object-fit:contain}
.act b{display:block;font-weight:600;font-size:15.5px;white-space:nowrap}
.act span{display:flex;gap:4px;align-items:center;justify-content:center;border-radius:14px;margin:4px 7px 2px;background:var(--ac);color:var(--act);box-shadow:0 3px 0 var(--acsh);padding:1px 4px;font-weight:600;font-size:15px}
.act.no img{filter:grayscale(.75) opacity(.6)}
.act.no b{color:var(--soft)}.act.no span{background:var(--room2);color:var(--soft);box-shadow:none}
.act:active,.btn:active{transform:translateY(2px)}
.foot{display:grid;grid-template-columns:1fr auto;gap:10px;padding:6px 10px 11px;align-items:stretch}
.ticks{display:flex;align-items:center;gap:8px;padding:5px 11px;min-width:0}
.ticks img{height:38px}
.ticks p{font-size:12.5px;font-weight:500;line-height:1.3}
.ticks small{display:grid;grid-template-columns:repeat(2,auto);justify-content:start;gap:0 12px;font-size:12px;color:var(--soft)}
.ticks small .y{color:var(--on);font-weight:600}
.btn{min-height:46px;border-radius:20px;padding:6px 18px;font-weight:600;color:var(--act);background:linear-gradient(var(--achi),var(--ac));box-shadow:0 3px 0 var(--acsh);font-size:16px}
.btn.lt{background:var(--room);color:var(--ink);border:2px solid var(--line);box-shadow:0 3px 0 var(--sh)}
.btn.au{background:linear-gradient(#ffe9a3,#f0ae2f);color:#5b3105;box-shadow:0 3px 0 #a9702f}
.btn:disabled{background:var(--room2);color:var(--soft);box-shadow:none;border:2px solid var(--line);cursor:default}
.wide{margin:0 10px 2px}
.found{position:absolute;left:10px;bottom:8px;z-index:5;padding:6px 14px;font-weight:600;display:flex;align-items:center;gap:6px;min-height:44px}
.found svg{font-size:24px}
.warm{margin:9px 10px 2px;padding:10px 14px}
.warm p{display:flex;justify-content:space-between;font-weight:600}
.seg{display:grid;grid-template-columns:repeat(15,1fr);gap:3px;margin-top:6px}
.seg i{height:16px;border-radius:5px;background:var(--room2);border:1.5px solid var(--line)}
.seg i.y{background:linear-gradient(#ffe38a,var(--yel));border-color:#a9702f}
.row{display:grid;grid-template-columns:repeat(4,1fr);margin:8px 10px 0;padding:6px 4px;text-align:center;font-size:12px}
.row div{opacity:.6}.row .y{opacity:1;font-weight:600}
.row .spr{margin:0 auto}
.two{display:flex;gap:10px;padding:10px 10px 13px}
.two .btn{flex:1}

.vol{position:absolute;right:10px;bottom:8px;z-index:6;display:flex;flex-direction:column;align-items:center;border-radius:22px;border:2px solid transparent}.vol.y{background:var(--room);border-color:var(--line);padding-top:10px}
.vbar{position:relative;width:40px;height:min(150px,42cqh);touch-action:none;cursor:pointer}
.spk{width:40px;height:40px;border-radius:50%;background:var(--room);border:2px solid var(--line);font-size:18px;line-height:1;padding:0;flex:none}.vol.y .spk{background:none;border-color:transparent}
#vol{-webkit-appearance:none;appearance:none;position:absolute;left:50%;top:50%;width:min(150px,42cqh);height:40px;margin:0;transform:translate(-50%,-50%) rotate(-90deg);pointer-events:none;background:none;touch-action:none;cursor:pointer}#vol:focus{outline:none}#vol:focus-visible{outline:2px dashed var(--on);outline-offset:-6px;border-radius:12px}
#vol::-webkit-slider-runnable-track{height:10px;border-radius:9px;border:2px solid var(--line);background:linear-gradient(90deg,var(--ac) var(--v),var(--room2) var(--v))}#vol::-moz-range-track{height:8px;border-radius:9px;border:2px solid var(--line);background:linear-gradient(90deg,var(--ac) var(--v),var(--room2) var(--v))}
#vol::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;margin-top:-9px;border-radius:50%;background:linear-gradient(var(--achi),var(--ac));border:2.5px solid #fff;box-shadow:0 1px 4px #0006}#vol::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:var(--ac);border:2.5px solid #fff}

/* แผ่นเลือก */
.sheet{position:absolute!important;inset:0;z-index:20!important;background:#0000006b;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:14px;overflow:hidden auto}
.sheet>.card{background:var(--page);width:min(440px,100%);padding:20px 16px 16px;text-align:center;position:relative}
.sheet h2{font:400 25px/1.25 Itim,Mitr}
.sheet h3{font-size:15px;font-weight:600;text-align:left;margin:12px 0 6px}
.sheet p{color:var(--soft)}
.pick{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.pick.many{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.pick.many button{min-height:94px;padding:5px 1px}.pick.many .spr{height:54px}.pick.many small{font-size:11px;letter-spacing:-.01em}
.pick button{border:2.5px solid var(--line);background:var(--room);border-radius:16px;padding:7px 3px;font-size:13px;line-height:1.25;min-height:104px}
.pick button[aria-pressed=true]{border-color:var(--on);background:var(--room2);box-shadow:0 0 0 2px var(--on)}
.pick img{max-width:100%}.pick img,.pick .spr{height:62px;margin:0 auto 4px;display:block;object-fit:contain}
.pick button:disabled{opacity:.6;cursor:default}
.pick small{display:block;color:var(--soft);font-size:12px}
.sheet .two{padding:10px 0 4px;margin-top:4px;position:sticky;bottom:0;background:var(--page);z-index:2}

/* สมุด */
.book{scrollbar-width:thin;scrollbar-color:var(--line) transparent;overflow:auto;flex:1;padding:4px 12px 16px;overscroll-behavior:contain}
.book .card{padding:12px 14px;margin-bottom:14px}
.book h3{font:400 20px Itim,Mitr;color:var(--ink);margin:4px 2px 8px}
.now{display:flex;gap:12px;align-items:center}
.road{list-style:none;padding:0;display:grid;gap:7px}
.road li{display:flex;gap:9px;align-items:center;color:var(--soft)}
.road li b{min-width:52px;font-weight:600}
.road li.y{color:var(--ink)}
.road li svg{font-size:20px;margin-left:auto}
.book h3 small{font-size:14px;opacity:.8;margin-left:4px}
.slots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:16px}
.slot{display:grid;justify-items:center;align-content:center;gap:5px;min-height:132px;padding:10px 4px 8px;border-radius:18px;border:2px solid var(--line);background:var(--room);box-shadow:0 3px 0 var(--sh);color:var(--ink);min-width:0;overflow:hidden}
.slot i{display:block;font-style:normal}.slot b{font:400 17px/1.25 Itim,Mitr;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-height:21px}
.slot.on{border-color:#ffc93c;box-shadow:0 0 0 2px #ffc93c}
.slot.none{background:var(--room2);box-shadow:none;filter:grayscale(.75)}
.slot.none i{height:78px;display:grid;place-items:center;font:600 46px/1 Mitr;color:var(--soft);opacity:.6}

#toast{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);z-index:40;display:grid;gap:6px;justify-items:center;pointer-events:none;width:92%}
#toast div{background:var(--room);color:var(--ink);border:2px solid var(--line);border-radius:18px;padding:7px 16px;font-size:15px;text-align:center;animation:tin .25s}
.fx{position:absolute;z-index:6;pointer-events:none;font-size:30px;animation:up 1.5s ease-out forwards}
@keyframes tin{from{opacity:0;translate:0 -10px}}
@keyframes up{0%{opacity:0;transform:translateY(12px) scale(.6)}20%{opacity:1}100%{opacity:0;transform:translateY(-84px) scale(1.1)}}
@keyframes breathe{50%{transform:scale(1.015,.982)}}
@keyframes sleep{50%{transform:scale(1.02,.96)}}
@keyframes hop{0%,100%{transform:none}30%{transform:translateY(-9%) scale(.98,1.03)}60%{transform:scale(1.03,.96)}}
@keyframes flip{0%{transform:none}50%{transform:translateY(-26%) rotate(-180deg)}100%{transform:rotate(-360deg)}}
@keyframes rock{0%,86%,100%{transform:none}89%{transform:rotate(-4deg)}92%{transform:rotate(4deg)}95%{transform:rotate(-3deg)}98%{transform:rotate(2deg)}}
@keyframes shake{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
@keyframes flash{0%{opacity:0}40%{opacity:1}100%{opacity:0}}
@keyframes pulse{50%{opacity:.55;scale:1.08}}
.a-idle{animation:breathe 2.6s ease-in-out infinite}.a-sleep{animation:sleep 3.6s ease-in-out infinite}
.a-hop{animation:hop .55s ease-in-out infinite}.a-flip{animation:flip .8s ease-in-out}
.a-rock{animation:rock 3.2s infinite}.a-rock2{animation:rock 1.7s infinite}.a-shake{animation:shake .16s linear infinite}
.glow{animation:pulse 1.8s ease-in-out infinite}
.flash{position:absolute!important;inset:0;background:#fffbe6;z-index:15!important;pointer-events:none;animation:flash 1.1s forwards}
@media (max-width:400px){.head{gap:6px;padding:12px 11px 8px}.face{width:62px;height:62px}.who{margin-left:-34px;padding:4px 8px 6px 34px}.pill{padding:0 9px 0 6px;font-size:15px}.rnd{width:38px;height:38px}.stats div{padding:0 4px}.stats p{font-size:12.5px;gap:3px}.stats p svg{font-size:15px}}
@media (min-height:760px) and (min-width:700px){.act img{height:84px}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01s!important;animation-iteration-count:1!important;transition:none!important}}`;
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="bolt" viewBox="0 0 24 24"><path d="M14 2 4 14h6l-2 8L20 9h-7z" fill="#ffc93c" style="stroke:var(--st)" stroke-width="1.8" stroke-linejoin="round"/></symbol>
<symbol id="candy" viewBox="0 0 24 24"><path d="m7 9-5-3 1 6-1 6 5-3zM17 9l5-3-1 6 1 6-5-3z" fill="#ffb3d6" style="stroke:var(--st)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12" r="6" fill="#f279b2" style="stroke:var(--st)" stroke-width="1.6"/><path d="M8.5 14c2-1 5-4 6-6" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/></symbol>
<symbol id="food" viewBox="0 0 24 24"><g fill="#f279b2" style="stroke:var(--st)" stroke-width="1.5" stroke-linejoin="round"><path d="M4 2v7c0 2 1 3 2 3v10h3V12c1 0 2-1 2-3V2H9v6H8.500V2h-2v6H6V2z"/><ellipse cx="17" cy="7" rx="3.6" ry="5"/><path d="M15.600 12h2.800V22h-2.800z"/></g></symbol>
<symbol id="bath" viewBox="0 0 24 24"><g style="stroke:var(--st)" stroke-width="1.6"><circle cx="8" cy="8" r="3.500" fill="#e2f3ff"/><circle cx="14.500" cy="6.500" r="3" fill="#cfe8ff"/><path d="M2 12h20c0 5-2 8-5 8H7c-3 0-5-3-5-8z" fill="#6fb2f5" stroke-linejoin="round"/></g></symbol>
<symbol id="fun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.500" fill="#ffd35c" style="stroke:var(--st)" stroke-width="1.6"/><path d="M7.500 13.500c1.500 4 7.500 4 9 0z" fill="#fff" style="stroke:var(--st)" stroke-width="1.500" stroke-linejoin="round"/><circle cx="8.700" cy="9.300" r="1.300" style="fill:var(--st)"/><circle cx="15.300" cy="9.300" r="1.300" style="fill:var(--st)"/></symbol>
<symbol id="moon" viewBox="0 0 24 24"><path d="M15 2.500A10 10 0 1 0 21.500 15 8.500 8.500 0 0 1 15 2.500z" fill="#c7aaff" style="stroke:var(--st)" stroke-width="1.7" stroke-linejoin="round"/></symbol>
<symbol id="x" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19" stroke="currentColor" stroke-width="3.600" stroke-linecap="round"/></symbol>
<symbol id="pen" viewBox="0 0 24 24"><path d="m3 21 1.500-6L16 3.500l4.500 4.500L9 19.500z" fill="#fff" style="stroke:var(--st)" stroke-width="1.700" stroke-linejoin="round"/></symbol>
<symbol id="ok" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" style="fill:var(--ac)"/><path d="m7 12.500 3.500 3.500L17 8.500" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="lock" viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" style="stroke:var(--soft)" stroke-width="2.600"/><rect x="4.500" y="10.500" width="15" height="11" rx="3" fill="#ffffff55" style="stroke:var(--soft)" stroke-width="1.600"/></symbol>
<symbol id="heart" viewBox="0 0 24 24"><path d="M12 21C3 14 2 10 2 7.500A5 5 0 0 1 12 6a5 5 0 0 1 10 1.500C22 10 21 14 12 21z" fill="#ff7db8" stroke="#a02c68" stroke-width="1.600"/></symbol>
<symbol id="star" viewBox="0 0 24 24"><path d="M12 1c1 7 3 10 10 11-7 1-9 4-10 11-1-7-3-10-10-11C9 11 11 8 12 1z" fill="#ffe27a" stroke="#b97d16" stroke-width="1.300"/></symbol>
<symbol id="bub" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#dff1ffcc" stroke="#7fb6ea" stroke-width="1.800"/><path d="M7.500 10a5 5 0 0 1 3-3" stroke="#fff" stroke-width="2.400" fill="none" stroke-linecap="round"/></symbol>
</defs></svg>`;

/* ---------- กติกา ---------- */
const HATCH = 15, COST = { food: 1, play: 2, bath: 3 }, TIRE = { food: 10, play: 25, bath: 15 }, DECAY = { food: 40, clean: 25, fun: 35 };
const LV = (() => { const a = [0, 0, 5, 12, 20, 30], pts = [[5, 30], [10, 120], [15, 230], [20, 350], [30, 700]];
  for (let k = 1; k < pts.length; k++) { const [l0, c0] = pts[k - 1], [l1, c1] = pts[k]; for (let l = l0 + 1; l <= l1; l++) a[l] = Math.round(c0 + (c1 - c0) * (l - l0) / (l1 - l0)); } return a; })();
const level = c => { let l = 1; while (l < 30 && c >= LV[l + 1]) l++; return l; };
const stage = l => l >= 15 ? "grown" : l >= 5 ? "young" : "baby";
const STAGE_TH = { baby: "เบบี๋", young: "วัยซน", grown: "ตัวโต" }, stTh = s => s === "grown" && kid() ? "โตเต็มที่" : STAGE_TH[s];
const weekly = l => l >= 30 ? 5 : l >= 20 ? 4 : l >= 15 ? 3 : l >= 10 ? 2 : l >= 3 ? 1 : 0;
const ROAD = () => [[3, "เริ่มหาแคนดี้มาให้"], [5, "โตเป็นวัยซน"], [10, "ตีลังกาได้ (แตะน้องดู)"], [15, `${kid() ? "โตเต็มที่" : "ตัวโต"} ใส่${SET1().wear}`], [20, `ได้ที่นอน${Object.values(BED())[2][0]}`], [30, kid() ? "เป็นตำนาน เริ่มเลี้ยงใหม่ได้" : "ตัวตำนาน เกิดใหม่ได้"]];
// every kind of pet: its own pictures (dir), the things and the room it uses (things), three beds (the third one is won at Lv.20) and how it arrives: from an egg or in a basket
// art = width / height of one frame · head = how much of its frame each pose fills · lean = how far its head is off the middle (all measured by tools/build_pet_set.py)
// bed = [how high it sits in it, how far off the middle, how high the picture is] · themes = the office themes it belongs to · gb = how much brighter the golden egg of a dark set is made
const DOGBED = { basket: ["ตะกร้า", 33, 0, 72], donut: ["เบาะนุ่ม", 29, 0, 68], sofa: ["โซฟาหนัง", 31, 0, 68] };
const XMASBED = { basket: ["ตะกร้าหวาย", 22, 0, 56], cloud: ["เบาะหิมะ", 22, 0, 56], sleigh: ["เลื่อนซานต้า", 23, 0, 56] };
const FIRE = "drop-shadow(0 0 1px #ffb15c) drop-shadow(0 0 9px rgba(255,150,60,.6))";   // firelight around the dragons of the dark palace, so red on red and black on black stay clear
const KINGBED = { nest: ["รังไม้", 25, 0, 74], throne: ["บัลลังก์", 28, 0, 76], hoard: ["กองสมบัติ", 27, 0, 70] };
const CATBED = { basket: ["ตะกร้า", 33, 0, 72], mushroom: ["เห็ดชมพู", 30, 0, 72], flower: ["ดอกไม้", 31, 0, 64] };
// window colours: the same ones the other windows of that theme use (page, card, second card, lines, text, buttons)
const TONE = {
  dragon: { page: "#1b1030", room: "#54396f", room2: "#35224f", line: "#a87f45", ink: "#fff6ea", soft: "#d9cfe6", ac: "#7b45b8", achi: "#9a62d8", acsh: "#4a2478", act: "#fff8ff", sh: "#0b080f", on: "#ecc5ff", low: "#ffa3cb", st: "#2b1445" },
  king: { page: "#1a0d0c", room: "#68342c", room2: "#43201b", line: "#a94d40", ink: "#fff3e6", soft: "#ecc8b6", ac: "#d6352b", achi: "#e2493d", acsh: "#7c1a13", act: "#fff4ea", sh: "#0d0504", on: "#ff8f74", low: "#ffb59e", st: "#2a0f0c" },
  dog: { page: "#0f141e", room: "#34435e", room2: "#212c42", line: "#a47b43", ink: "#fff6e6", soft: "#cfd3dd", ac: "#a56c22", achi: "#c28734", acsh: "#5a390f", act: "#fff8ea", sh: "#080a0d", on: "#ffcf87", low: "#ffae7a", st: "#1a2233" },
  cat: { page: "#fff7fa", room: "#ffffff", room2: "#ffe6ef", line: "#f3bfd3", ink: "#6e2a4a", soft: "#a0577a", ac: "#ef7fab", achi: "#f58ab6", acsh: "#c43e78", act: "#5a1f3c", sh: "#f8d3e0", on: "#cf3f80", low: "#c0185f", st: "#7d3558" },
};
TONE.xmas = { ...TONE.cat, page: "#fff8f5", room: "#fffdfb", room2: "#fdebee", line: "#ecc9c6", ink: "#633d33", soft: "#8a6056", ac: "#ec8fa6", achi: "#f7b4c3", acsh: "#c96a83", act: "#54262b", sh: "#f3d6d5" };
const LIVE = { page: "panel", room: "room", room2: "room-2", line: "line", ink: "ink", soft: "muted", ac: "accent", achi: "accent-hi", acsh: "accent-2", act: "accent-ink", sh: "card-sh" };
// the pet of this office takes the colours straight from the page, so a day/night switch or a retouched theme is followed too
const tone = k => { const t = { ...(TONE[SETS[k].things] || TONE[SETS[k].tone] || TONE.dragon) }; if (fits(k)) { const c = getComputedStyle(document.documentElement); for (const n in LIVE) t[n] = c.getPropertyValue("--" + LIVE[n]).trim() || t[n]; } return t; };
const SETS = {
  dragon: { t: "เผือกหอม", dir: "dragon", things: "dragon", wear: "ผ้าคลุม", from: "ไข่", themes: ["magicdragon"], steps: ["ไข่นิ่งๆ", "เริ่มร้าว", "แสงลอด", "แอบมอง"],
    beds: { nest: ["รังไม้", 25, 0, 74], moon: ["พระจันทร์", 27, 3, 74], chest: ["หีบสมบัติ", 34, -2, 74] },
    art: { baby: 387 / 386, young: 361 / 386, grown: 387 / 386, egg: 348 / 306, walk_baby: 243 / 246, walk_young: 258 / 246, walk_grown: 239 / 246 },
    head: { baby: [.95, .95, .98, 1, .97, .95, .74, .61], young: [.91, .91, .95, 1, .88, .85, .63, .55], grown: [.94, .94, 1, .98, .97, .9, .74, .55] }, lean: { baby: [0, .03, 0, 0, 0, 0, 0, -.1], young: [.04, .04, 0, 0, -.06, .05, 0, 0], grown: [0, .08, 0, 0, .03, 0, .09, .06] } },
  shiba: { t: "โกโก้ปั่น", dir: "shiba", themes: ["boyoffice"], things: "dog", size: .94, from: "ตะกร้า", voice: "dog", wear: "ผ้าพันคอ", steps: ["หลับปุ๋ย", "หูโผล่", "จมูกโผล่", "แอบมอง"], beds: DOGBED,
    art: { baby: 329 / 386, young: 343 / 386, grown: 374 / 386, egg: 350 / 306, walk_baby: 223 / 246, walk_young: 202 / 246, walk_grown: 216 / 246 },
    head: { baby: [.88, .88, .93, 1, .91, .92, .63, .64], young: [.91, .91, .96, 1, .89, .79, .61, .56], grown: [.96, .96, 1, 1, .94, .8, .63, .6] }, lean: { baby: [0, 0, -.02, -.01, -.04, 0, -.1, -.09], young: [.03, .03, -.01, -.03, -.04, .05, .11, .07], grown: [.03, .02, .02, -.05, .01, .05, .09, .04] } },
  white: { t: "นมข้น", dir: "white", themes: [], things: "dog", size: .94, from: "ตะกร้า", voice: "white", wear: "ปลอกคอ", steps: ["หลับปุ๋ย", "หูโผล่", "จมูกโผล่", "แอบมอง"], beds: DOGBED,
    art: { baby: 357 / 386, young: 362 / 386, grown: 355 / 386, egg: 394 / 306, walk_baby: 229 / 246, walk_young: 221 / 246, walk_grown: 239 / 246 },
    head: { baby: [.92, .92, .96, .99, 1, .8, .73, .72], young: [.92, .92, .96, 1, .92, .74, .59, .56], grown: [.96, .96, .99, 1, .94, .74, .63, .56] }, lean: { baby: [.05, .05, -.01, -.01, -.01, .07, -.12, -.02], young: [-.09, -.09, -.05, -.06, -.06, -.07, .02, 0], grown: [-.09, -.1, -.04, -.02, 0, -.1, .08, .02] } },
  black: { t: "เฉาก๊วย", dir: "black", themes: ["pink"], things: "cat", size: .94, from: "ตะกร้า", voice: "black", wear: "โบว์ดาว", steps: ["หลับปุ๋ย", "หูโผล่", "จมูกโผล่", "แอบมอง"], beds: CATBED,
    art: { baby: 344 / 386, young: 341 / 386, grown: 339 / 386, egg: 371 / 306, walk_baby: 245 / 246, walk_young: 238 / 246, walk_grown: 215 / 246 },
    head: { baby: [.9, .89, .97, 1, .99, .85, .63, .62], young: [.94, .94, .99, 1, .95, .81, .6, .59], grown: [.92, .92, .98, 1, .94, .8, .6, .56] }, lean: { baby: [-.02, -.02, 0, -.06, -.09, -.01, .09, .03], young: [-.04, -.04, -.06, -.04, -.1, -.04, .02, 0], grown: [-.05, -.05, -.03, -.04, -.11, -.06, .07, .04] } },
  snow: { t: "มาร์ชเมลโล", dir: "snow", themes: [], things: "cat", size: .94, from: "ตะกร้า", voice: "snow", wear: "โบว์กระดิ่ง", steps: ["หลับปุ๋ย", "หูโผล่", "จมูกโผล่", "แอบมอง"], beds: CATBED,
    art: { baby: 361 / 386, young: 356 / 386, grown: 360 / 386, egg: 377 / 306, walk_baby: 244 / 246, walk_young: 236 / 246, walk_grown: 216 / 246 },
    head: { baby: [.91, .91, .97, 1, .98, .85, .65, .64], young: [.95, .95, .98, 1, .95, .81, .61, .57], grown: [.91, .92, .97, 1, .93, .8, .59, .57] }, lean: { baby: [-.05, -.05, -.06, -.03, -.09, -.03, .06, .02], young: [-.07, -.07, -.07, -.04, -.07, -.05, .03, .01], grown: [-.08, -.08, -.09, -.05, -.09, -.07, .02, 0] } },
  reddragon: { t: "พริกเผา", dir: "reddragon", themes: ["rachamangkon"], things: "king", from: "ไข่", voice: "fire", wear: "ผ้าคลุม", gb: 1.75, rim: FIRE, steps: ["ไข่นิ่งๆ", "เริ่มร้าว", "แสงลอด", "แอบมอง"], beds: KINGBED,
    art: { baby: 360 / 386, young: 361 / 386, grown: 326 / 386, egg: 297 / 306, walk_baby: 254 / 246, walk_young: 273 / 246, walk_grown: 243 / 246 },
    head: { baby: [.95, .95, 1, .96, .96, .93, .7, .66], young: [.95, .95, .98, 1, .9, .84, .63, .57], grown: [.96, .96, .99, 1, 1, .89, .62, .52] }, lean: { baby: [-.02, -.03, -.05, -.01, -.05, -.05, -.13, -.14], young: [.02, .02, .02, -.02, -.02, .02, .05, 0], grown: [.02, .02, .01, -.01, .01, .01, .01, .03] } },
  blackdragon: { t: "งาดำ", dir: "blackdragon", themes: [], things: "king", from: "ไข่", voice: "night", wear: "ผ้าคลุม", gb: 2.3, rim: FIRE, steps: ["ไข่นิ่งๆ", "เริ่มร้าว", "แสงลอด", "แอบมอง"], beds: KINGBED,
    art: { baby: 356 / 386, young: 359 / 386, grown: 355 / 386, egg: 280 / 306, walk_baby: 254 / 246, walk_young: 275 / 246, walk_grown: 245 / 246 },
    head: { baby: [.95, .95, 1, .96, .97, .92, .68, .65], young: [.93, .93, .96, 1, .88, .87, .62, .53], grown: [.94, .94, .97, 1, .92, .9, .63, .57] }, lean: { baby: [-.01, -.01, -.03, -.01, -.04, -.05, -.13, -.14], young: [.06, .06, .02, -.01, -.06, .04, .07, .04], grown: [.03, .03, .02, -.02, .01, .01, .01, .02] } },
  // children, not animals (kid): Santa brings them in a basket and looks after them when nobody feeds them · tall = how much higher they stand while walking than they sit
  xmasgirl: { t: "เบบี๋บรอนนี่", dir: "xmasgirl", themes: ["pinkxmas"], things: "xmas", kid: 1, size: .94, tall: { young: 1.2, grown: 1.22 }, from: "ตะกร้า", voice: "kid", wear: "กระโปรงโบว์ขาว", steps: ["หลับปุ๋ย", "ผมโผล่", "มือโผล่", "แอบมอง"], beds: XMASBED,
    art: { baby: 383 / 386, young: 370 / 386, grown: 423 / 386, egg: 343 / 306, walk_baby: 264 / 246, walk_young: 154 / 246, walk_grown: 159 / 246 },
    head: { baby: [.91, .91, .98, 1, .94, .92, .72, .72], young: [.91, .91, .95, 1, .92, .9, .67, .66], grown: [.92, .93, .92, 1, .92, .94, .62, .61] }, lean: { baby: [.04, .04, -.01, 0, .03, .04, .14, .13], young: [.03, .04, .03, .02, .01, .04, .16, .15], grown: [.01, 0, .01, 0, -.02, .01, .21, .22] } },
  xmasboy: { t: "เบบี๋บราวนี่", dir: "xmasboy", themes: [], things: "xmas", kid: 1, size: .94, tall: { young: 1.2, grown: 1.22 }, from: "ตะกร้า", voice: "kid", wear: "ผ้าพันคอฟ้า", steps: ["หลับปุ๋ย", "ผมโผล่", "มือโผล่", "แอบมอง"], beds: XMASBED,
    art: { baby: 375 / 386, young: 361 / 386, grown: 401 / 386, egg: 335 / 306, walk_baby: 261 / 246, walk_young: 159 / 246, walk_grown: 145 / 246 },
    head: { baby: [.91, .91, .95, 1, .93, .92, .73, .73], young: [.91, .9, .92, 1, .89, .89, .63, .61], grown: [.94, .93, .94, 1, .95, .94, .63, .62] }, lean: { baby: [0, 0, -.03, -.03, -.02, 0, .1, .1], young: [.01, .01, 0, 0, -.03, .02, .14, .14], grown: [-.01, -.01, -.01, -.01, -.04, -.01, .17, .18] } },
};
const IN = window.PET_SETS || { kinds: [] };   // the sets this office has downloaded (pet/pets.js, written by tools/pets.py) · no file = nothing installed, the office stays as it was
if (IN) { for (const [k, v] of Object.entries(IN.more || {})) if (!SETS[k] && v && v.art && v.beds) SETS[k] = v; for (const k of Object.keys(SETS)) if (!(IN.kinds || []).includes(k)) delete SETS[k]; }
for (const [k, v] of Object.entries(window.MY_PETS || {})) if (!SETS[k] && v && v.art && v.beds) SETS[k] = { ...v, own: 1 };   // pets the owner made (pet/my-pets.js, written by tools/pet.py); an update of this file leaves them alone
const HERE = () => Object.keys(SETS).filter(k => (SETS[k].themes || []).includes(api.theme || "pink")).sort((a, b) => (SETS[b].own || 0) - (SETS[a].own || 0));   // the pets of this office, the owner's own first
const home1 = () => { const h = HERE()[0]; return h && SETS[h].own ? h : IN && SETS[IN.first] ? IN.first : h || Object.keys(SETS)[0]; }, K = () => SETS[S.kind] ? S.kind : home1(), SET1 = () => SETS[K()], kid = (k = K()) => !!(SETS[k] || {}).kid;   // home1: the pet that belongs to this office
const BED = (k = K()) => SETS[k].beds, bedOf = (b, k = K()) => BED(k)[b] ? b : Object.keys(BED(k))[1];   // a bed of another set becomes this set's second one
const pic = (n, k = K()) => `pet/${SETS[k].things}/${n}.webp`, egg1 = () => SET1().from;   // ไข่ หรือ ตะกร้า (ธีมใส่แบบอื่นได้ เช่น กล่องของขวัญ)
const POSE = { sit: 0, happy: 1, food: 2, bath: 3, play: 4, hungry: 5, sleep: 6, weak: 7 };
const blinkAt = a => -((performance.now() / 1000 + a.length) % 5.2).toFixed(2);   // a redrawn picture goes on in the same blink rhythm
const spr = (art, n, f, h, cls = "", k = K()) => `<span class="spr ${cls}" style="--n:${n};--f:${f};--r:${SETS[k].art[art]};--h:${h};--gb:${SETS[k].gb || 1.06}${kid(k) ? ";--gf:sepia(.35) saturate(1.35) drop-shadow(0 0 2px #e6a51f) drop-shadow(0 0 8px #f2b632)" : ""};${SETS[k].rim ? `--rim:${SETS[k].rim};` : ""}background-image:url(pet/${SETS[k].dir}/${art}.webp);--lid:url(${new URL(`pet/${SETS[k].dir}/lid_${art}.webp?v=1`, document.baseURI)});--bl:${blinkAt(art)}s"></span>`;
const clamp = v => Math.max(0, Math.min(100, v)), isNew = () => ({ food: false, bath: false, play: false, pat: false, gift: false });
const lvl = () => S.pet ? level(S.pet.care) : 0, asleep = () => S.pet && now() < S.pet.sleepTo, unfed = () => Math.floor((now() - S.pet.ate) / DAY);
const eggF = () => S.energy >= 13 ? 3 : S.energy >= 9 ? 2 : S.energy >= 4 ? 1 : 0;
const mood = () => { const p = S.pet; if (asleep()) return "sleep"; const u = unfed(); return u >= 4 ? "weak" : u >= 2 || p.food < 20 ? "hungry" : "sit"; };
// what the pet says: a list per situation, shuffled once, one line after another every 7 seconds (add lines freely; keep them short)
const TALK = {
  sit: ["วันนี้ทำไรกันดี~", "มาแล้วเหรอ!", "คิดถึงจัง~", "อุ้มหน่อยๆ", "มองอะไรอ่ะ~", "ทำงานเก่งจัง!", "ดื่มน้ำหรือยัง", "หนูน่ารักมั้ย", "ฮึบๆ สู้ๆ นะ", "ลูบหัวหน่อยสิ", "รักนะ จุ๊บๆ", "อยู่ตรงนี้นะ ไม่ไปไหน", "ยิ้มหน่อยเร็ว~", "พักสายตาหน่อยน้า", "ทำงานเสร็จแล้วมาเล่นกัน", "ขอนั่งดูเฉยๆ นะ"],
  morning: ["อรุณสวัสดิ์~", "ตื่นแล้วๆ!", "วันนี้สู้ๆ นะ"], noon: ["กินข้าวยัง?", "เที่ยงแล้วน้า~"], evening: ["เย็นแล้ว พักบ้างน้า", "วันนี้เก่งมากเลย!"], night: ["ดึกแล้วนะ~", "ยังไม่นอนเหรอ", "อยู่เป็นเพื่อนนะ"],
  work: ["สู้ๆ นะ{o} {n}เป็นกำลังใจให้อยู่นะ", "เมื่อไหร่จะทำงานเสร็จ รอเล่นด้วยอยู่นะ", "{n}มาช่วยตามงานแล้ว! เหลืออีก {c} งาน", "ทำงานไปเลย เดี๋ยว{n}นั่งเฝ้าให้", "งานเสร็จแล้วมีพลังงานมาเลี้ยง{n}ด้วยนะ", "เหลือ {c} งาน ค่อยๆ ทำไปด้วยกันนะ"], done: ["งานหมดแล้ว! มาเล่นกัน~", "วันนี้{o}เก่งมาก กอดๆ"],
  miss: ["{o}~ คิดถึงมากๆ เลยนะ", "เดี๋ยวนี้ไม่มาหาเลยนะ", "มาเล่นด้วยหน่อยสิ~", "{o}อยู่ไหนน้า… {n}รออยู่"], sad: ["ไม่รักกันแล้วเหรอ…", "ไม่สนใจ{n}แล้วเหรอ", "{n}รอ{o}ทุกวันเลยนะ", "ลืม{n}แล้วใช่มั้ย…"], back: ["{o}มาแล้ว! คิดถึงจัง~", "นึกว่าลืม{n}แล้วซะอีก", "มาหาแล้วๆ ดีใจที่สุดเลย!"],
  baby: ["แอ๊ะ!", "แอ้ๆ~", "หนูตัวนิดเดียวเอง"], young: ["วิ่งแข่งกันมั้ย!", "หนูโตขึ้นแล้วนะ", "ซนนิดเดียวเอง~"], grown: ["เดี๋ยวเฝ้าออฟฟิศให้", "โตแล้ว แต่ยังอ้อนได้นะ"], legend: ["ตำนานอยู่ตรงนี้แล้ว!", "เรามาไกลเหมือนกันนะ"],
  hungry: ["หิวแล้วววว!", "งอแงแล้วนะ! หิว~", "{o}~ {n}หิวแล้วน้า", "หิวจังเลย~", "ท้องร้องจ๊อกๆ", "ขอข้าวหน่อยน้า", "ได้กลิ่นขนมมั้ย"], weak: ["ไม่มีแรงแล้ว…", "หิวจนตาลาย…", "ขอข้าวหน่อย…"], clean: ["ตัวเหม็นมากเลย!", "ดมดูสิ… เหม็นอ่ะ", "{o} พา{n}ไปอาบน้ำหน่อย~", "ตัวเหนียวแล้ว~", "อยากอาบน้ำจัง", "คันๆ ตรงนี้อ่ะ"], fun: ["เหงาอ่ะ… เล่นด้วยหน่อย", "สนใจ{n}หน่อยสิ!", "ทางนี้ๆ! มาเล่นกัน", "{o}~ เล่นกันมั้ย", "เบื่อแล้วอ่ะ", "ของเล่นอยู่ไหนน้า"], tired: ["ง่วงไม่ไหวแล้ว…", "ขอนอนแป๊บนะ", "เริ่มง่วงแล้ว", "หาวววว~", "ตาจะปิดแล้ว"], free: ["ขอข้าวมื้อแรก~", "มื้อแรกกินไรดี!"], dream: ["งืมๆ… ขนม…", "คร่อก… ฟี้…", "อย่าแย่งหนูน้า… zZ"],
  food: ["งั่มๆๆ", "กรุบๆ กรอบๆ!", "อร่อยจัง!", "ขออีกได้มั้ย~", "แก้มตุ่ยเลย"], bath: ["ฟองเยอะจัง!", "จั๊กจี้ๆ~", "ตัวหอมแล้ว!"], play: ["เย้ๆ!", "อีกรอบๆ!", "หนูเก่งมั้ย!"], pat: ["ชอบจัง~", "ลูบอีกๆ", "อิอิ~", "ฟินเลย~"], tease: ["งอนแล้วนะ!", "หยุดแกล้งน้า~", "ฮึ่ม! ไม่คุยด้วยแล้ว", "แง้~ จั๊กจี้!"],
  egg0: ["…", "รอ{o}อยู่ในนี้นะ", "ข้างในอุ่นจัง", "ทำงานเสร็จ แล้วมาหานะ"], egg1: ["สู้ๆ นะ{o} หนูรออยู่", "ขยับแล้วนะ", "ได้ยินมั้ย~", "นอนก่อนนะ zZ"], egg2: ["ทำงานอีกนิด จะได้เจอกันแล้ว", "กุกกัก กุกกัก", "ใครอยู่ข้างนอกน่ะ", "ใกล้ได้เจอกันแล้ว"], egg3: ["จ๊ะเอ๋~", "เห็นแสงแล้ว!", "อีกนิดเดียว!"], ready: ["แตะหนูสิ!", "จะออกไปแล้วนะ!", "พร้อมแล้วๆ!"], kept: ["ขอนอนก่อนนะ", "zZ…"], roll: ["กลิ้งงง~", "อุ๊ย!", "เวียนหัวแล้ว~", "จั๊กจี้เปลือก~"], poke: ["จั๊กจี้ๆ~", "อุ๊ย!", "ใครมาจิ้มอ่ะ~", "ผ้าห่มนุ่มจัง~"],
  // the same moments for a child: a list named with K at the end takes the place of the usual one
  babyK: ["แอ๊ะ!", "แอ้ๆ~", "อุแว้~", "คลานเก่งแล้วนะ!"], hungryK: ["หิวนมแล้วววว!", "แง~ หิวแล้วน้า", "{o}~ {n}หิวแล้วน้า", "ขอขนมดาวหน่อย", "ท้องร้องจ๊อกๆ", "ขอนมหน่อยน้า"], weakK: ["ไม่มีแรงแล้ว…", "คิดถึงซานต้าจัง…", "ขอนมหน่อย…"], freeK: ["ขอนมมื้อแรก~", "มื้อแรกกินไรดี!"], dreamK: ["งืมๆ… ขนมดาว…", "คร่อก… ฟี้…", "ซานต้า… zZ"], foodK: ["งั่มๆๆ", "ขนมดาวอร่อยจัง!", "กรุบๆ กรอบๆ!", "ขออีกได้มั้ย~", "แก้มตุ่ยเลย"], egg0K: ["…", "ซานต้ามาส่งแล้วนะ", "รอ{o}อยู่ในนี้นะ", "ผ้าห่มอุ่นจัง"],
};
for (const a of Object.values(TALK)) for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
const lines = k => (SET1().words || {})[k] || kid() && TALK[k + "K"] || TALK[k];
const left = () => api.left ? api.left() : 0;   // jobs still open today, the same number as on the quest button
const tell = t => t.replaceAll("{o}", api.owner || "เจ้าของ").replaceAll("{n}", S.pet ? S.pet.name : "หนู").replaceAll("{c}", left());
const away = () => S.pet && S.pet.seen ? (now() - S.pet.seen) / DAY : 0, lonely = () => away() >= 3 ? "sad" : away() >= 1 ? "miss" : "";   // days since the owner last fed, bathed, played or stroked (the pet eating by itself does not count)
const turn = () => Math.floor(Date.now() / 7000), line = (...ks) => { const a = ks.flatMap(lines); return tell(a[turn() * (ks.length > 1 ? [5, 7, 11].find(x => a.length % x) || 1 : 1) % a.length]); };
const words = () => { const p = S.pet, m = mood(), h = new Date(now()).getHours(); return m === "sleep" ? turn() % 2 ? line("dream") : `หลับอยู่ อีก ${Math.ceil((p.sleepTo - now()) / HR)} ชม.` : m === "weak" ? line(m) : need() ? line(need(), ...(lonely() && need() !== "tired" ? [lonely()] : [])) : p.free ? line("free") : line("sit", h < 5 || h >= 21 ? "night" : h < 11 ? "morning" : h < 14 ? "noon" : h >= 17 ? "evening" : "sit", lvl() >= 30 ? "legend" : stage(lvl()), ...(left() ? ["work", "work"] : ["done"])); };
const eggWords = () => { const n = S.energy; return line(S.kept ? "kept" : n >= HATCH ? "ready" : n >= 13 ? "egg3" : n >= 4 ? "egg2" : n ? "egg1" : "egg0"); };
let said = "", saidTo = 0; const heard = {};   // an answer to what was just done, shown for a moment in place of the usual line
const bubble = () => Date.now() < saidTo ? said : acting ? "" : S.pet ? words() : eggWords();
function speak(k) { const a = lines(k); heard[k] = ((heard[k] ?? -1) + 1) % a.length; said = tell(a[heard[k]]); saidTo = Date.now() + 2300; hear(); }
const fit = () => { const e = root && q(".say"); if (e) e.style.setProperty("--h", e.offsetHeight + 8 + "px"); };
function hear() { const e = root && q(".say"), t = e && bubble(); if (!e || e.textContent === t) return; e.textContent = t; e.hidden = !t; fit(); if (!still) e.animate([{ opacity: 0, scale: .85 }, { opacity: 1, scale: 1 }], { duration: 180, easing: "ease-out" }); }

/* ---------- เวลา ---------- */
function bury(kind, at = now()) { const p = S.pet, l = lvl(); S.album = [{ set: K(), name: p.name, lv: l, stage: stage(l), days: Math.max(1, Math.floor((at - p.born) / DAY)), kind, care: p.care, at }, ...(S.album || [])]; S.pet = null; S.chosen = false; S.asked = false; S.kept = false; S.golden = kind === "legend"; }
// walk the clock from the last counted moment to now; returns true when something worth saving happened
const real = fn => { return fn(); };
function sync(force) {
  if (demo && !force) return false;
  if (!on() || !api.ready()) return false; let ev = fill(), p = S.pet; const t1 = now(); if (!p) return ev;
  if (S.frozen) { const gap = t1 - p.t; if (new Date(p.t).toDateString() !== new Date(t1).toDateString()) p.today = isNew(); p.t = t1; p.ate += gap; p.born += gap; if (p.seen) p.seen += gap; if (p.sleepTo) p.sleepTo += gap; S.frozen = false; return true; }
  while (S.pet && p.t < t1) {
    const d = new Date(p.t), mid = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime(), nx = Math.min(t1, mid, ...[p.sleepTo, p.ate + 7 * DAY].filter(x => x > p.t)), h = (nx - p.t) / HR;
    p.food = clamp(p.food - DECAY.food / 24 * h); p.clean = clamp(p.clean - DECAY.clean / 24 * h); p.fun = clamp(p.fun - DECAY.fun / 24 * h); p.t = nx;
    if (p.sleepTo && nx >= p.sleepTo) { p.sleepTo = 0; p.stam = 100; ev = true; }
    if (nx === mid) { ev = true;
      if (!p.today.food && S.energy > 0) { S.energy--; p.food = clamp(p.food + 40); p.ate = nx; p.today.food = true; }
      if (p.today.food) p.find += weekly(lvl()) / 7;
      p.today = isNew(); if (!p.sleepTo) p.stam = 100; }
    if (nx - p.ate >= 7 * DAY) { S.note = p.name; bury("gone", nx); ev = true; }
  }
  return ev;
}
// a pet that was only just switched on has nothing but { on: true }
function fill() { let ev = false; for (const [k, v] of Object.entries({ kind: home1(), energy: 0, chosen: false, kept: false, golden: false, bed: bedOf(""), best: 0, pet: null, album: [], note: "" })) if (S[k] === undefined) { S[k] = v; ev = true; }
  const p = S.pet, n = now(); if (p) { for (const [k, v] of Object.entries({ name: "โมจิ", care: 0, food: 60, clean: 60, fun: 60, stam: 100, sleepTo: 0, ate: n, born: n, t: n, today: isNew(), find: 0, up: 0 })) if (p[k] === undefined || p[k] === null || typeof v === "number" && !Number.isFinite(p[k])) { p[k] = v; ev = true; } } return ev; }

/* ---------- การเลี้ยง ---------- */
const canFind = () => S.pet && Math.floor(S.pet.find + 1e-6);
function why(k) {
  const p = S.pet; if (asleep()) return `${p.name} หลับอยู่ ปล่อยให้พักก่อนนะ`;
  if (k === "food" && Math.round(p.food) >= 100) return `${p.name} อิ่มแปล้แล้ว`;
  if (k === "bath" && Math.round(p.clean) >= 100) return `${p.name} สะอาดเอี่ยมแล้ว`;
  if (k === "food" && p.free) return "";
  const d = COST[k] - S.energy; return d > 0 ? `พลังงานไม่พอ ทำงานเสร็จอีก ${d} งานนะ` : "";
}
function care(k) {
  const w = why(k); if (w) { toast(w); return false; }
  const p = S.pet, l0 = lvl();
  if (k === "food" && p.free) p.free = false; else S.energy -= COST[k];
  if (k === "food") { p.food = clamp(p.food + 40); p.ate = now(); } if (k === "bath") p.clean = clamp(p.clean + 75); if (k === "play") p.fun = clamp(p.fun + 35);
  p.stam = clamp(p.stam - TIRE[k]); p.today[k] = true; p.care++; p.seen = now();
  if (p.stam <= 0) p.sleepTo = now() + 6 * HR;
  const l1 = lvl(); S.best = Math.max(S.best, l1); if (l1 > l0) p.up = l1; return true;
}
const full4 = t => t.food && t.bath && t.play && t.pat;

/* ---------- ป๊อปอัพ ---------- */
let dlg = null, root = null, view = null, acting = null, busy = false, editing = false, sel = { bed: "moon" }, sheet = null, quiet = false, sig = "";
const q = s => root.querySelector(s);
const toast = t => { if (!dlg || !dlg.open) return api.toast(t); const b = q("#toast"), d = document.createElement("div"); d.textContent = t; b.append(d); while (b.children.length > 1) b.firstChild.remove(); setTimeout(() => d.remove(), 2600); };
const lost = () => { if (demo || api.ready()) return false; A.close(); api.toast("ออฟฟิศมีรุ่นใหม่ รีเฟรชก่อนนะ แล้วค่อยมาเลี้ยงน้องต่อ"); return true; };   // an outdated page cannot save, so it must not pretend to feed the pet
function build() {
  dlg = document.createElement("dialog"); dlg.id = "petDlg"; dlg.setAttribute("aria-label", "สัตว์เลี้ยง"); const host = document.createElement("div"); dlg.append(host); document.body.append(dlg);
  root = host.attachShadow({ mode: "open" }); root.innerHTML = `<style>${CSS}</style>${DEFS}<div id="box"></div><div id="toast" role="status" aria-live="polite"></div>`;
  root.addEventListener("click", async e => { const b = e.target.closest("button"); if (b && b.dataset.a === "pat" && S.pet && !asleep()) { const n = now(); taps = taps.filter(x => n - x < 2500).concat(n); if (taps.length > 3) { taps = []; snd("tease"); speak("tease"); if (!busy) return; } } if (!b || busy || b.disabled) return; const d = b.dataset; if (lost()) return;
    if (d.bed) { sel.bed = d.bed; if (S.pet) S.bed = d.bed; return draw(); }
    if (d.kind) { sel.kind = d.kind; return pop(); }
    if (d.care) { sync(); if (!S.pet) return show(); if (care(d.care)) { snd(d.care); speak(d.care); const z = S.pet.sleepTo; await play(d.care, 2300, 5, { food: "heart", bath: "bub", play: "star" }[d.care]); if (z) toast(`${S.pet.name} ง่วงแล้ว ขอนอน 6 ชั่วโมงนะ`); } return; }
    if (d.slot) { const a = shelf()[+d.slot]; return a && toast(`${a.name} Lv.${a.lv} · อยู่ด้วยกัน ${a.days} วัน · ${{ now: "เลี้ยงอยู่ตอนนี้", legend: kid(a.set) ? "เป็นตำนานแล้ว" : "ตัวตำนาน" }[a.kind] || kid(a.set) && "กลับไปอยู่กับซานต้าแล้ว" || `กลับ${SETS[a.set] && SETS[a.set].from !== "ไข่" ? "เข้า" + SETS[a.set].from : "เป็นไข่"}แล้ว`}`); }
    if (d.a && A[d.a]) A[d.a](); });
  root.addEventListener("pointerdown", e => {   // the upright loudness bar: up = louder, all the way down = off
    const b = e.target.closest(".vbar"); if (!b) return; e.preventDefault(); const i = b.firstChild, set = v => { const c = b.getBoundingClientRect(); i.value = Math.round(Math.min(1, Math.max(0, (c.bottom - 12 - v.clientY) / (c.height - 24))) * 100); setVol(+i.value); clearTimeout(volT); };
    const end = () => { b.removeEventListener("pointermove", set); b.removeEventListener("pointerup", end); b.removeEventListener("pointercancel", end); volHide(); i.dispatchEvent(new Event("change", { bubbles: true })); };
    try { b.setPointerCapture(e.pointerId); } catch (_) {} i.focus({ preventScroll: true }); set(e); b.addEventListener("pointermove", set); b.addEventListener("pointerup", end); b.addEventListener("pointercancel", end); });
  root.addEventListener("input", e => { if (e.target.id === "vol") setVol(+e.target.value); }); root.addEventListener("change", e => { if (e.target.id === "vol" && vol) snd(S.pet ? asleep() ? "snore" : "hello" : "egg"); });
  root.addEventListener("submit", e => { e.preventDefault(); const f = e.target; if (!S.pet || lost()) return; const n = f.n.value.trim(); if (n) S.pet.name = n; editing = false; if (f.dataset.f === "first") sheet = null; draw(); });
  dlg.addEventListener("cancel", e => { e.preventDefault(); if (busy) return; if (sheet && sheet !== "name") A["sheet-x"](); else if (editing) { editing = false; pop(); } else A.close(); });
  // a tap anywhere outside the loudness bar puts it away (the level is already kept) and does nothing else, except the X, which still closes the window
  let volTap = false; dlg.addEventListener("pointerdown", e => { volTap = false; if (!volOpen || e.composedPath().some(n => n.classList && n.classList.contains("vol"))) return; volTap = true; clearTimeout(volT); volOpen = false; const v = q(".vol"); if (v) { v.classList.remove("y"); const i = v.querySelector(".vbar"); if (i) i.remove(); v.lastElementChild.setAttribute("aria-expanded", "false"); } }, true);
  dlg.addEventListener("click", e => { if (!volTap) return; volTap = false; if (!e.composedPath().some(n => n.dataset && n.dataset.a === "close")) e.stopImmediatePropagation(); }, true);
  dlg.addEventListener("click", e => { if (e.target === dlg && !busy) A.close(); });
  // the same drag as the office's other windows: pull down from anywhere (a list first scrolls to its top), let go far or fast enough and it slides away
  let y0 = 0, t0 = 0, dy = 0, able = false, drag = false; const mv = v => { host.style.transform = v; };
  const scroller = path => path.find(n => n.nodeType === 1 && root.contains(n) && /(auto|scroll)/.test(getComputedStyle(n).overflowY) && n.scrollHeight > n.clientHeight + 1);
  dlg.addEventListener("touchstart", e => { able = drag = false; const path = e.composedPath(), t = path[0]; if (busy || e.touches.length !== 1 || dlg.classList.contains("pt-out") || t.closest("input,.vol,.head .rnd,.head .nm")) return; const sc = scroller(path); able = !sc || sc.scrollTop <= 0; y0 = e.touches[0].clientY; t0 = Date.now(); dy = 0; }, { passive: true });
  dlg.addEventListener("touchmove", e => { if (!able) return; dy = e.touches[0].clientY - y0; if (!drag) { if (dy > 8) { drag = true; host.style.transition = "none"; } else { if (dy < -4) able = false; return; } } e.preventDefault(); mv(`translateY(${Math.max(0, dy)}px)`); }, { passive: false });
  const drop = () => { if (!drag) return void (able = false); able = drag = false; if (!busy && (dy > 140 || dy > 40 && dy / Math.max(1, Date.now() - t0) > .6)) return A.close(); host.style.transition = "transform .22s ease-out"; mv(""); };
  dlg.addEventListener("touchend", drop); dlg.addEventListener("touchcancel", () => { dy = 0; drop(); });
  pre();
}
const got = {}; function pre() { const k = K(), a = SETS[k]; if (got[k]) return; got[k] = 1; for (const u of [...["baby", "young", "grown", "egg"].map(n => `pet/${a.dir}/${n}.webp`), ...["room", "bowl_full", "tub", "ball", "gift", "bed_" + bedOf(S.bed)].map(n => pic(n))]) new Image().src = u; }
const spkI = () => !vol ? "🔇" : vol < .35 ? "🔈" : vol < .7 ? "🔉" : "🔊";
const spk = () => `<div class="vol ${volOpen ? "y" : ""}">${volOpen ? `<span class="vbar"><input type="range" id="vol" min="0" max="100" value="${Math.round(vol * 100)}" style="--v:${Math.round(vol * 100)}%" aria-label="ความดังเสียงน้อง ลดสุดคือปิด"></span>` : ""}<button class="spk" data-a="vol" aria-label="ปรับเสียง" aria-expanded="${volOpen}">${spkI()}</button></div>`;
const volHide = () => { clearTimeout(volT); volT = setTimeout(() => { volOpen = false; if (view && !busy && !editing && sheet !== "name") pop(); }, 6000); };
function setVol(v) { vol = v / 100; mute = !vol; try { localStorage.setItem("pet.vol", String(vol)); localStorage.setItem("pet.mute", mute ? "1" : "0"); } catch (_) {} if (master) master.gain.setTargetAtTime(loud(), AC.currentTime, .02); if (mute) hush(); else voices(); const e = q("#vol"), b = q(".spk"); if (e) e.style.setProperty("--v", v + "%"); if (b) b.textContent = spkI(); volHide(); }
const loud = () => Math.pow(vol / .8, 1.7);   // .8 = as loud as before
function open(v) { if (!on()) return; if (!api.ready()) return api.toast("กำลังโหลดข้อมูลน้อง… แป๊บนึงนะ"); if (!dlg) build(); sync(); view = v || "care"; sel.bed = bedOf(S.bed); sel.kind = S.chosen || S.asked ? K() : home1(); show(); if (!dlg.open) dlg.showModal(); document.body.classList.add("dlg-open"); if (!mute) voices(); snoring(); if (view === "care" && S.pet) { snd(asleep() ? "snore" : mood() === "sit" ? "hello" : "whine"); if (lonely() && mood() === "sit") speak("back"); } }
function pop() {
  if (!dlg) return; if (!view || !on()) { if (dlg.open) dlg.close(); q("#box").innerHTML = ""; if (view) view = null; if (!document.querySelector("#dlg[open]")) document.body.classList.remove("dlg-open"); return; }
  const sc = q(".book"), top = sc ? sc.scrollTop : 0;
  dlg.firstChild.style.cssText = Object.entries(tone(kd())).map(([k, v]) => `--${k}:${v}`).join(";");
  q("#box").innerHTML = `<section class="pop">${view === "book" ? bookH() : S.pet ? careH() : eggH()}${sheetH()}</section>`; if (q(".book")) q(".book").scrollTop = top; fit();
}
const snap = () => JSON.stringify([demo || api.get().pet, !!demo, S.pet && mood(), api.officeOpen()], (k, v) => k === "t" ? undefined : typeof v === "number" ? Math.round(v) : v);
// show = redraw only · draw = redraw and save, for things the owner did. The clock itself is never saved on its own: a device that wakes from sleep would put its old candy, energy and pet over newer ones
function show() { pop(); scene(); sig = snap(); api.hud(); }
function draw() { if (!demo) api.save(true); show(); }
const eBadge = () => `<span class="pill" aria-label="พลังงานไว้เลี้ยงน้อง ${S.energy}">${ic("bolt")}${S.energy}</span>`, xBtn = `<button class="rnd" data-a="close" aria-label="ปิด">${ic("x")}</button>`;
function careH() {
  const p = S.pet, l = lvl(), st = stage(l), m = acting || mood(), nx = l < 30 ? LV[l + 1] : 0, pc = nx ? (p.care - LV[l]) / (nx - LV[l]) * 100 : 100;
  const front = ["food", "bath", "play"].includes(m), H = { baby: 58, young: 62, grown: 66 }[st] * (SET1().size || 1), hh = `min(${H}cqh,${H * .9}cqw)`;
  const cls = m === "sleep" ? "a-sleep" : m === "happy" || m === "play" ? "a-hop" : m === "flip" ? "a-flip" : "a-idle", f = m === "flip" ? POSE.happy : POSE[m];
  const bd = bedOf(S.bed), low = front ? 2 : BED()[bd][1], side = front ? 0 : BED()[bd][2], { head: HEAD, lean: LEAN } = SET1();
  const stat = (i, t, v, c) => `<div class="${v < 25 ? "low" : ""}"><p>${ic(i)}${t}</p><span class="v"><span class="bar" style="--c:${c}"><u style="width:${v}%"></u></span><em>${Math.round(v)}%</em></span></div>`;
  const act = (k, img, t) => `<button class="card act ${why(k) ? "no" : ""}" data-care="${k}"><img src="${pic(img)}" alt=""><b>${t}</b><span>${k === "food" && p.free ? "มื้อแรกฟรี" : ic("bolt") + COST[k]}</span></button>`;
  const T = p.today, tk = (k, t) => `<span class="${T[k] ? "y" : ""}">${T[k] ? "✓" : "○"} ${t}</span>`, all = full4(T), fd = canFind();
  return `<div class="head"><div class="face f-${st}">${spr(st, 8, POSE.sit, "94px")}</div><div class="who">${editing ? `<form data-f="name"><input name="n" maxlength="14" value="${esc(p.name)}" aria-label="ชื่อน้อง"><button>ตกลง</button></form>` : `<button class="nm" data-a="rename" aria-label="เปลี่ยนชื่อ ${esc(p.name)}"><span>${esc(p.name)}</span>${ic("pen")}</button>`}<div class="lv"><i>Lv.${l}</i><span class="bar"><u style="width:${pc}%"></u></span></div><small>${nx ? `อีก ${nx - p.care} ครั้ง ถึง Lv.${l + 1}` : kid() ? "เป็นตำนานแล้ว" : "ตัวตำนาน"}</small></div>${eBadge()}${xBtn}</div>
  <div class="card stats">${stat("food", "อิ่ม", p.food, "var(--pink)")}${stat("bath", "สะอาด", p.clean, "var(--blue)")}${stat("fun", "สนุก", p.fun, "var(--yel)")}${stat("moon", "พลังงาน", p.stam, "var(--moon)")}</div>
  <div class="scene"><img class="bg" src="${pic("room")}" alt=""><button class="bed" data-a="beds" aria-label="เปลี่ยนที่นอน"><img src="${pic("bed_" + bd)}" alt="" style="height:min(${BED()[bd][3]}cqh,${Math.round(BED()[bd][3] * .92)}cqw)"></button>
   <button class="pet ${l >= 30 ? "legend" : ""}" data-a="pat" aria-label="ลูบหัว ${esc(p.name)}" style="bottom:${low}cqh;margin-left:${side}cqh">${spr(st, 8, f, hh, cls)}</button>
   <span class="say" style="--b:calc(${low}cqh + ${hh}*${HEAD[st][f]} + 9px);--x:calc(${side}cqh + ${hh}*${LEAN[st][f]})" ${bubble() ? "" : "hidden"}>${esc(bubble())}</span>${fd ? `<button class="card found" data-a="find">${ic("candy")}น้องหาได้ ${fd}</button>` : ""}${spk()}</div>
  <div class="acts">${act("food", "bowl_full", "ให้อาหาร")}${act("bath", "tub", "อาบน้ำ")}${act("play", "ball", "เล่นกับน้อง")}</div>
  ${l >= 30 ? `<button class="btn au wide" data-a="rebirth">น้องเป็นตำนานแล้ว กดเพื่อ${kid() ? "เลี้ยงใหม่ตั้งแต่เบบี๋" : "เกิดใหม่"}</button>` : ""}
  <div class="foot"><div class="card ticks"><img src="${pic("gift")}" alt=""><div><p>${T.gift ? "วันนี้ดูแลครบแล้ว" : `ครบ 4 อย่าง ได้ ${ic("bolt")}2`}</p><small>${tk("food", "อาหาร")}${tk("bath", "อาบน้ำ")}${tk("play", "เล่น")}${tk("pat", "ลูบหัว")}</small></div></div><button class="btn" data-a="gift" ${all && !T.gift ? "" : "disabled"}>${T.gift ? "รับแล้ว" : "รับรางวัล"}</button></div>`;
}
function eggH() {
  const n = Math.min(HATCH, S.energy), ready = n >= HATCH && !S.kept && S.chosen, f = eggF(), an = acting === "hatch" ? "a-shake" : S.kept || !S.chosen ? "" : ready || f >= 2 ? "a-rock2" : f || n ? "a-rock" : "";
  return `<div class="head"><div class="face ${S.golden ? "gold" : ""}">${spr("egg", 5, 0, "66px")}</div><div class="who"><div class="nm"><span${egg1().length > 7 ? ' style="font-size:.8em"' : ""}>${egg1()}${S.golden ? "ทอง" : "ปริศนา"}</span></div><button class="lv kind" data-a="kinds" aria-label="เปลี่ยนน้อง"><i>Lv.0</i>${SET1().t}${ic("pen")}</button></div>${eBadge()}${xBtn}</div>
  <div class="card warm"><p><span>${egg1() === "ไข่" ? "พลังงานฟักไข่" : "พลังงานรอเจอน้อง"}</span><span>${n}/${HATCH}</span></p><div class="seg">${Array.from({ length: HATCH }, (_, i) => `<i class="${i < n ? "y" : ""}"></i>`).join("")}</div></div>
  <div class="scene"><img class="bg" src="${pic("room")}" alt="">${ready ? `<span class="glow"></span>` : ""}<button class="egg ${S.golden ? "gold" : ""}" data-a="egg" aria-label="แตะ${egg1()}">${spr("egg", 5, acting === "shell" ? 4 : f, "min(84cqh,72cqw)", an)}</button><span class="say" style="--b:calc(7cqh + min(84cqh,72cqw) + 9px)" ${bubble() ? "" : "hidden"}>${esc(bubble())}</span>${spk()}</div>
  <div class="card row">${SET1().steps.map((t, i) => `<div class="${i === f ? "y" : ""} ${S.golden ? "gold" : ""}">${spr("egg", 5, i, "46px")}${t}</div>`).join("")}</div>
  <div class="two">${S.kept ? `<button class="btn" data-a="unkeep">${egg1() === "ไข่" ? "เริ่มฟักไข่ใบนี้" : `เริ่มเปิด${egg1()}นี้`}</button>` : ready ? `<button class="btn lt" data-a="keep">เก็บไว้ก่อน</button><button class="btn au" data-a="hatch">${egg1() === "ไข่" ? "แตะเพื่อฟัก" : SET1().open || "เปิดผ้าห่ม"}</button>` : `<button class="btn lt" data-a="keep">เก็บไว้ก่อน</button><button class="btn" disabled>อีก ${HATCH - n} งานได้${egg1() === "ไข่" ? "ฟัก" : "เจอน้อง"}</button>`}</div>`;
}
const kd = () => view === "care" && !S.pet && SETS[sel.kind] ? sel.kind : K();   // the kind being chosen right now
const fits = k => +HERE().some(h => SETS[h].things === SETS[k].things);   // both cats belong to the pink office, both dogs to the brown one
const kindPick = () => `<div class="pick ${Object.keys(SETS).length > 6 ? "many" : ""}">${Object.keys(SETS).sort((a, b) => fits(b) - fits(a) || (SETS[b].own || 0) - (SETS[a].own || 0)).map(k => `<button data-kind="${k}" aria-pressed="${kd() === k}">${spr("baby", 8, 0, "56px", "", k)}${SETS[k].t}${fits(k) ? "<small>เข้ากับห้องนี้</small>" : ""}</button>`).join("")}</div>`;
const bedPick = () => `<div class="pick">${Object.entries(BED(kd())).map(([k, [t]], i) => { const lock = i === 2 && S.best < 20; return `<button data-bed="${k}" aria-pressed="${bedOf(sel.bed, kd()) === k}" ${lock ? "disabled" : ""}><img src="${pic("bed_" + k, kd())}" alt="">${t}${lock ? "<small>ได้ตอน Lv.20</small>" : ""}</button>`; }).join("")}</div>`;
function sheetH() {
  let b = ""; const p = S.pet;
  if (view === "care" && !p && !S.chosen) { const g = SETS[kd()].from === "ไข่"; b = `<h2>${S.note ? kid() ? `${esc(S.note)} กลับไปอยู่กับซานต้าแล้ว` : `${esc(S.note)} กลับ${egg1() === "ไข่" ? "เป็นไข่" : "เข้า" + egg1()}แล้ว` : g ? (S.golden ? "ได้ไข่ทองใบใหม่!" : "ได้ไข่ใบแรกแล้ว!") : S.golden ? `ได้${SETS[kd()].from}ทองใบใหม่!` : kid(kd()) ? `ซานต้าส่ง${SETS[kd()].from}มาให้!` : `มี${SETS[kd()].from}มาส่ง!`}</h2><p>${S.note ? kid() ? "ไม่ได้กินอะไร 7 วันเลย ซานต้าเลยรับไปดูแลต่อ<br>รูปน้องอยู่ในสมุดนะ มาเริ่มกันใหม่" : "ไม่ได้กินข้าว 7 วันเลย รูปน้องอยู่ในสมุดนะ<br>มาเริ่มกันใหม่" : "เลือกน้องกับที่นอนได้เลย"}</p><h3>น้องชุดไหนดี</h3>${kindPick()}<h3>ที่นอน</h3>${bedPick()}<div class="two"><button class="btn lt" data-a="egg-keep">เก็บไว้ก่อน</button><button class="btn" data-a="egg-go">${g ? "ฟักเลย" : "รับน้องเลย"}</button></div>`; }
  else if (sheet === "kinds" && !p) b = `<h2>เปลี่ยนน้อง</h2><p>เปลี่ยนได้จนกว่าน้องจะออกมา พลังงานที่สะสมไว้ยังอยู่ครบ</p>${kindPick()}<h3>ที่นอน</h3>${bedPick()}<div class="two"><button class="btn lt" data-a="sheet-x">ไม่เปลี่ยน</button><button class="btn" data-a="kind-go">${kid(kd()) ? "เอาคนนี้" : "เอาตัวนี้"}</button></div>`;
  else if (sheet === "beds") b = `<h2>เปลี่ยนที่นอน</h2><p>อยากย้ายที่ แตะที่นอนในห้องค้างไว้ แล้วลากไปวางได้เลย</p>${bedPick()}<div class="two"><button class="btn" data-a="sheet-x">เรียบร้อย</button></div>`;
  else if (sheet === "name" && p) b = `<h2>${egg1() === "ไข่" ? "น้องฟักแล้ว!" : "น้องออกมาแล้ว!"}</h2><div style="display:grid;place-items:center">${spr("baby", 8, 1, "150px", "a-hop")}</div><p>ตั้งชื่อให้น้องหน่อย</p><form data-f="first" style="display:grid;gap:12px;margin-top:10px"><input name="n" maxlength="14" value="โมจิ" aria-label="ชื่อน้อง" style="height:48px;border-radius:14px;border:2px solid var(--line);text-align:center;font:400 21px Itim,Mitr;color:var(--ink);width:100%"><button class="btn">ชื่อนี้แหละ</button></form>`;
  else if (sheet === "rebirth" && p) b = `<h2>${kid() ? `เลี้ยง ${esc(p.name)} ใหม่ตั้งแต่เบบี๋ไหม` : `ให้ ${esc(p.name)} เกิดใหม่ไหม`}</h2><p>${kid() ? `ซานต้าจะส่ง${egg1()}ทองใบใหม่มาให้` : `น้องจะกลาย${egg1() === "ไข่" ? "เป็นไข่ทอง" : `เป็นเบบี๋ใน${egg1()}ทอง`}`} เริ่ม Lv.0 ใหม่ ส่วนรูปกับชื่ออยู่ในสมุดตลอดไป</p><div class="two"><button class="btn lt" data-a="sheet-x">ขออยู่ด้วยกันก่อน</button><button class="btn au" data-a="rebirth-go">${kid() ? "เลี้ยงใหม่" : "เกิดใหม่"}</button></div>`;
  else if (p && p.up && !acting) { const r = ROAD().find(x => x[0] === p.up); b = `<h2>เลเวลอัพ! Lv.${p.up}</h2><div style="display:grid;place-items:center">${spr(stage(p.up), 8, 1, "170px", "a-hop")}</div><p>${r ? r[1] : "เก่งขึ้นอีกนิดแล้ว"}</p><div class="two"><button class="btn" data-a="up-x">เย้!</button></div>`; }
  return b ? `<div class="sheet"><div class="card">${b}</div></div>` : "";
}
// every pet ever raised, oldest first, then the one living here now
const shelf = () => [...S.album.slice().reverse(), ...(S.pet ? [{ set: K(), name: S.pet.name, lv: lvl(), stage: stage(lvl()), days: Math.max(1, Math.floor((now() - S.pet.born) / DAY)), kind: "now" }] : [])];
function bookH() {
  const p = S.pet, l = lvl(), got = shelf();
  return `<div class="head"><img src="${(window.AP || String)("art/ui/btn_help.webp")}" alt="" style="height:56px;position:relative;z-index:1"><div class="who"><div class="nm"><span>${kid() ? "สมุดสะสมน้อง" : "สมุดสะสมสัตว์เลี้ยง"}</span></div></div>${xBtn}</div><div class="book">
  <h3>ตอนนี้</h3><button class="card now" data-a="tocare" style="width:100%;text-align:left">${p ? spr(stage(l), 8, POSE[mood()], "92px") : `<span class="${S.golden ? "gold" : ""}">${spr("egg", 5, eggF(), "84px")}</span>`}<span><b style="font:400 21px Itim,Mitr">${p ? esc(p.name) : egg1() + (S.golden ? "ทอง" : "ปริศนา")}</b><br>${p ? `Lv.${l} ${stTh(stage(l))}<br>เลี้ยงมา ${p.care} ครั้ง<br>อยู่ด้วยกัน ${Math.max(1, Math.floor((now() - p.born) / DAY))} วัน` : `Lv.0 · พลังงาน ${Math.min(HATCH, S.energy)}/${HATCH}`}</span></button>
  <h3>น้องที่สะสมไว้ ${got.length ? `<small>${got.length} ${kid() ? "คน" : "ตัว"}</small>` : ""}</h3><div class="slots">${Array.from({ length: Math.max(9, Math.ceil((got.length + 1) / 3) * 3) }, (_, k) => { const a = got[k]; return a ? `<button class="slot ${a.kind === "now" ? "on" : ""}" data-slot="${k}" aria-label="${esc(a.name)} Lv.${a.lv}"><i class="${a.kind === "legend" ? "legend" : ""}">${spr(a.stage, 8, 1, "78px", "", SETS[a.set] ? a.set : K())}</i><b>${esc(a.name)}</b></button>` : `<div class="slot none" aria-label="ช่องว่าง"><i>?</i></div>`; }).join("")}</div>
  <h3>โตแล้วทำอะไรได้</h3><div class="card"><ul class="road">${ROAD().map(([n, t]) => `<li class="${l >= n ? "y" : ""}"><b>Lv.${n}</b>${t}${ic(l >= n ? "ok" : "lock")}</li>`).join("")}</ul></div></div>`;
}

/* ---------- เสียง: สร้างในหน้าเว็บ ไม่มีไฟล์ · ดังเฉพาะตอนหน้าน้องเปิดอยู่ ---------- */
let AC = null, out = null, mute = false; let vol = .8, volOpen = false, volT = 0, master = null; try { const v = localStorage.getItem("pet.vol"); vol = v !== null ? Math.min(1, Math.max(0, +v || 0)) : localStorage.getItem("pet.mute") === "1" ? 0 : .8; mute = !vol; } catch (_) {}   // loudness 0 to 1, kept on this device; all the way down = off
// three voices for the same words: k = how much higher, len = how much longer, h = overtones (few = soft and round)
// real animals (pet/voice.js, recordings free for any use) · rate = playing speed: higher and quicker for a small one · rough = a flutter in the throat, for the dragon
const VOICES = {
  dragon: { t: "มังกรน้อย", rate: .74, rough: .45, happy: ["m0", "m5", "m4"], ask: ["m1", "m2"], sad: ["m3", "m6"], short: ["m0"], sleep: ["s1", "purr"] },
  cat: { t: "ลูกแมว", rate: 1.04, happy: ["m0", "m5", "m4"], ask: ["m1", "m2"], sad: ["m3", "m6"], short: ["m0"], sleep: ["purr"] },
  dog: { t: "ลูกหมา", rate: 1.06, happy: ["b1", "b0", "b2"], ask: ["y0", "y2"], sad: ["w0", "y2"], short: ["b0", "b1"], sleep: ["s0", "s1"] } };
VOICES.kid = { t: "เบบี๋", synth: 1 };   // made here, no recording: a small voice through two mouth shapes
VOICES.white = { ...VOICES.dog, rate: 1.2 }; VOICES.black = VOICES.cat; VOICES.snow = { ...VOICES.cat, rate: 1.18 }; VOICES.fire = { ...VOICES.dragon, rate: .7 }; VOICES.night = { ...VOICES.dragon, rate: .62, rough: .55 };
const VO = () => VOICES[SET1().voice || K()] || VOICES.dragon, AGE = () => ({ baby: 1.14, young: 1, grown: .87 })[stage(lvl())];
let BUF = null, bufs = null; const busyTo = new WeakMap(), said1 = {};
// the recordings load once, when the window first opens; without them the pet hums (SND.hum)
const voices = () => bufs = bufs || new Promise(ok => { const x = document.createElement("script"); x.src = "pet/voice.js?v=1"; x.onload = x.onerror = () => ok(window.PET_VOICE); document.head.append(x); });
const decode = async c => { const v = await voices(); if (!v || BUF) return; try { const a = Uint8Array.from(atob(v.mp3), q => q.charCodeAt(0)); BUF = await new Promise((y, n) => { const p = c.decodeAudioData(a.buffer, y, n); if (p && p.catch) p.catch(n); }); } catch (_) {} };
const SND = {
  // one sound = pieces placed on the clock t of context c, played into o
  tone(c, o, t, f0, f1, d, g, type = "sine") { const x = c.createOscillator(), v = c.createGain(); x.type = type; x.frequency.setValueAtTime(f0, t); x.frequency.exponentialRampToValueAtTime(f1, t + d); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .006); v.gain.exponentialRampToValueAtTime(.0008, t + d); x.connect(v).connect(o); x.start(t); x.stop(t + d + .02); },
  hiss(c, o, t, f, qf, d, g, type = "bandpass") { const n = Math.ceil(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; const x = c.createBufferSource(), k = c.createBiquadFilter(), v = c.createGain(); x.buffer = b; k.type = type; k.frequency.value = f; k.Q.value = qf; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + Math.min(.01, d / 4)); v.gain.exponentialRampToValueAtTime(.0008, t + d); x.connect(k).connect(v).connect(o); x.start(t); },
  // one clip of the pet's own animal · kind: happy, ask, sad, short, sleep · rate on top of its age · returns how long it lasts
  coo(c, o, t, kind, rate = 1, g = 1) {
    if (kind === "sleep") { SND.hiss(c, o, t, 900, .8, .8, g * .1); SND.hiss(c, o, t + 1.1, 600, .8, 1, g * .13); return 2.2; }
    const f = 410 * AGE() * rate, P = { happy: [[0, .13, 1.1, 1.3, "a"], [.17, .12, 1.25, 1.1, "a"], [.33, .12, 1.3, 1.1, "a"], [.49, .2, 1.35, .95, "a"]], ask: [[0, .3, .95, 1.4, "e"]], sad: [[0, .5, 1.15, .8, "a"], [.58, .42, 1.05, .72, "a"]], short: [[0, .14, 1.1, 1.25, "e"]] }[kind] || [[0, .2, 1, 1.2, "a"]];
    for (const [at, d, a, b, w] of P) { const x = c.createOscillator(), v = c.createGain(), vb = c.createOscillator(), vg = c.createGain(), s = t + at; x.type = "sawtooth"; x.frequency.setValueAtTime(f * a, s); x.frequency.linearRampToValueAtTime(f * b, s + d); vb.frequency.value = 6.5; vg.gain.value = kind === "sad" ? f * .035 : f * .012; vb.connect(vg).connect(x.frequency);
      v.gain.setValueAtTime(0, s); v.gain.linearRampToValueAtTime(g * .5, s + .025); v.gain.setValueAtTime(g * .5, s + d * .6); v.gain.linearRampToValueAtTime(0, s + d);
      for (const [fr, q, k] of w === "a" ? [[1050, 5, 1], [1750, 7, .6], [3400, 6, .12]] : [[700, 5, 1], [2500, 8, .5], [3500, 6, .1]]) { const m = c.createBiquadFilter(), u = c.createGain(); m.type = "bandpass"; m.frequency.setValueAtTime(fr * .75, s); m.frequency.linearRampToValueAtTime(fr, s + d * .4); m.Q.value = q; u.gain.value = k; x.connect(m).connect(u).connect(v); }
      v.connect(o); x.start(s); vb.start(s); x.stop(s + d + .02); vb.stop(s + d + .02); if (kind === "happy") SND.hiss(c, o, s - .02 < t ? t : s - .02, 1800, .8, .05, g * .06); }
    return P[P.length - 1][0] + P[P.length - 1][1]; },
  say(c, o, t, kind, rate = 1, g = 1, max = 9) { const V = VO(), l = V[kind]; if (V.synth) return SND.coo(c, o, t, kind, rate, g); if (!BUF) return SND.hum(c, o, t, 500 * rate, .2, g * .4, kind === "sad" ? .7 : 1.3);
    let i = Math.floor(Math.random() * l.length); if (i === said1[kind]) i = (i + 1) % l.length; said1[kind] = i; const n = l[i], [a, len] = PET_VOICE.at[n], sl = kind === "sleep", sp = sl ? (n === "purr" ? .95 : 1.12) * (V.rough ? .9 : 1) : V.rate * AGE() * rate, d = Math.min(len / sp, max), v = c.createGain();
    const x = c.createBufferSource(); x.buffer = BUF; x.playbackRate.value = sp; if (!sl) { x.playbackRate.setValueAtTime(sp * .97, t); x.playbackRate.linearRampToValueAtTime(sp * 1.03, t + d * .4); x.playbackRate.linearRampToValueAtTime(sp, t + d); }
    v.gain.setValueAtTime(g, t); v.gain.setValueAtTime(g, t + d * .8); v.gain.linearRampToValueAtTime(0, t + d); let e = x;
    if (V.rough && !sl) { const w = c.createGain(), q = c.createOscillator(), k = c.createGain(); w.gain.value = 1 - V.rough / 2; q.frequency.value = 34 * AGE(); k.gain.value = V.rough / 2; q.connect(k).connect(w.gain); q.start(t); q.stop(t + d); x.connect(w); e = w; }
    e.connect(v).connect(o); x.start(t, a, len); x.stop(t + d + .02); return d; },
  // short calls inside the other sounds: a new one waits until the last has ended, so they never pile up
  cry(c, o, t, p, d = .15, g = .5, up = 1.3) { if (!BUF && !VO().synth) return SND.hum(c, o, t, p, d, g, up); if (t < (busyTo.get(o) || 0)) return; const rate = Math.min(1.2, Math.max(.8, p / PITCH())); busyTo.set(o, t + .1 + SND.say(c, o, t, up < .9 ? "sad" : d < .1 ? "short" : "happy", rate, Math.min(1.1, g * 1.9))); },
  hum(c, o, t, p, d, g, up) { const x = c.createOscillator(), v = c.createGain(), k = c.createBiquadFilter(); p *= 1.45; x.type = "triangle"; x.frequency.setValueAtTime(p, t); x.frequency.linearRampToValueAtTime(p * up, t + d * .45); x.frequency.linearRampToValueAtTime(p * (1 + (up - 1) * .4), t + d * 1.2); k.type = "lowpass"; k.frequency.value = 3000; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g * .7, t + .03); v.gain.linearRampToValueAtTime(0, t + d * 1.2); x.connect(k).connect(v).connect(o); x.start(t); x.stop(t + d * 1.2 + .02); },
  // something crisp breaking: one sharp snap, then a shower of tiny cracks thinning out. f = how crisp (high) or already chewed (low)
  crunch(c, o, t, d = .16, g = .5, f = 4200, n = 22) { const R = c.sampleRate, b = c.createBuffer(1, Math.ceil(R * (d + .02)), R), a = b.getChannelData(0);
    for (let i = 0; i < n; i++) { const at = i ? d * Math.pow(Math.random(), 1.5) : 0, amp = i ? (1 - at / d) * (.3 + Math.random() * .7) : 1, dec = R * (i ? .0012 + Math.random() * .003 : .007); for (let k = 0, p = Math.floor(at * R); k < dec * 5 && p + k < a.length; k++) a[p + k] += (Math.random() * 2 - 1) * amp * Math.exp(-k / dec); }
    const x = c.createBufferSource(), hp = c.createBiquadFilter(), pk = c.createBiquadFilter(), lp = c.createBiquadFilter(), v = c.createGain(); x.buffer = b; hp.type = "highpass"; hp.frequency.value = f * .22; pk.type = "peaking"; pk.frequency.value = f; pk.Q.value = .8; pk.gain.value = 9; lp.type = "lowpass"; lp.frequency.value = Math.min(11000, f * 2.4); v.gain.value = g * .42; x.connect(hp).connect(pk).connect(lp).connect(v).connect(o); x.start(t); SND.tone(c, o, t, 230, 120, .05, g * .35); },
  pop(c, o, t, f = 520, g = .3) { SND.tone(c, o, t, f, f * 2.3, .055, g); },
  ding(c, o, t, f, g = .16) { SND.tone(c, o, t, f, f, .5, g); SND.tone(c, o, t, f * 4, f * 4, .12, g * .2); },
  knock(c, o, t, g = .5, f = 210) { SND.tone(c, o, t, f, f * .6, .07, g); SND.hiss(c, o, t, 950, 2.5, .03, g * .7); },
};
const PITCH = () => ({ baby: 540, young: 470, grown: 400 })[stage(lvl())];
const SOUND = {
  cry: [   // stroked: one happy call · two short ones and a happy one · a question and an answer
    (c, o, t) => { SND.say(c, o, t, "happy"); },
    (c, o, t) => { const a = SND.say(c, o, t, "short", 1.12, .85, .34); const b = SND.say(c, o, t + a + .07, "short", 1.2, .85, .34); SND.say(c, o, t + a + b + .16, "happy", 1.05); },
    (c, o, t) => { const a = SND.say(c, o, t, "ask", .96, .8); SND.say(c, o, t + a + .14, "happy", 1.08); }],
  tease: [ // tapped again and again: a complaint · quick scolding · a protest, then a long whine
    (c, o, t) => { SND.say(c, o, t, "sad", 1.1); },
    (c, o, t) => { let x = t; for (let i = 0; i < 4; i++) x += .05 + SND.say(c, o, x, "short", 1.05 + i * .06, .9, .26); SND.say(c, o, x + .06, "ask", 1.1); },
    (c, o, t) => { const a = SND.say(c, o, t, "ask", 1.14); SND.say(c, o, t + a + .08, "sad", .95); }],
  hello(c, o, t) { SND.say(c, o, t + .22, "happy", 1.03, .95); },
  whine(c, o, t) { const a = SND.say(c, o, t, "sad", .92, .9); SND.say(c, o, t + a + .25, "sad", .88, .65); },
  snore: [ // sleeping breath · the same with a little nose whistle · and a mumble in a dream
    (c, o, t) => { SND.say(c, o, t, "sleep"); },
    (c, o, t) => { const a = SND.say(c, o, t, "sleep", 1, .9); SND.tone(c, o, t + Math.min(a, 2) + .1, 900, 1350, .4, .045); },
    (c, o, t) => { const a = SND.say(c, o, t, "sleep", 1, .9); SND.say(c, o, t + a + .15, "ask", .84, .22); }],
  // someone turning over under a blanket; later a small muffled answer
  rustle(c, o, t) { for (let i = 0; i < 6; i++) SND.hiss(c, o, t + i * .11 + Math.random() * .03, 1500 + (i % 2) * 900, .6, .13, .62 - Math.abs(i - 2) * .08); for (let i = 0; i < 3; i++) SND.hiss(c, o, t + .1 + i * .2, 420, .8, .16, .5); if (eggF() > 0) { const k = c.createBiquadFilter(); k.type = "lowpass"; k.frequency.value = eggF() > 2 ? 3800 : 1500; k.connect(o); SND.say(c, k, t + .62, eggF() > 1 ? "ask" : "sad", 1.1, eggF() > 2 ? .9 : 1); } },
  // rolls away and back over a wooden floor; from the second crack on, someone inside answers
  egg(c, o, t) { if (egg1() !== "ไข่") return SOUND.rustle(c, o, t); let x = 0; for (let i = 0; i < 9; i++) { SND.knock(c, o, t + x, .5 - Math.abs(i - 4) * .055, 190 + (i % 2) * 45); x += .055 + Math.abs(i - 4) * .014; } SND.hiss(c, o, t, 230, 1, x + .1, .35, "lowpass"); if (eggF() > 0) { const k = c.createBiquadFilter(); k.type = "lowpass"; k.frequency.value = eggF() > 2 ? 2200 : 900; k.connect(o); SND.cry(c, k, t + x + .12, 560, .14, .5); if (eggF() > 1) SND.cry(c, k, t + x + .32, 620, .15, .5); } },
  food: [  // one big crisp bite, then chewing · gnawing quickly like a chip, then a swallow and a tiny burp · bite, chew, bite, chew, giggle
    (c, o, t) => { SND.crunch(c, o, t, .26, .7, 4600, 34); for (let i = 0; i < 5; i++) SND.crunch(c, o, t + .42 + i * .21, .13, .5 - i * .05, 3600 - i * 420, 18); SND.cry(c, o, t + 1.6, PITCH(), .2, .5, 1.4); SND.cry(c, o, t + 1.86, PITCH() * 1.12, .22, .45, 1.3); },
    (c, o, t) => { for (let i = 0; i < 9; i++) SND.crunch(c, o, t + i * .115, .075, .5 + (i % 3 ? 0 : .12), 5000 - i * 150, 11); SND.tone(c, o, t + 1.26, 420, 190, .1, .3); SND.pop(c, o, t + 1.36, 260, .24); SND.cry(c, o, t + 1.6, PITCH() * .5, .2, .42, .85); SND.cry(c, o, t + 1.98, PITCH() * 1.1, .16, .42, 1.4); },
    (c, o, t) => { for (let j = 0; j < 2; j++) { const x = t + j * .78; SND.crunch(c, o, x, .2, .66, 4800 - j * 300, 28); for (let i = 0; i < 3; i++) SND.crunch(c, o, x + .3 + i * .15, .1, .42 - i * .05, 3200 - i * 400, 14); SND.cry(c, o, x + .3, PITCH() * .78, .3, .16, .9); } for (let i = 0; i < 4; i++) SND.cry(c, o, t + 1.68 + i * .12, PITCH() * (1.12 + (i % 2) * .1), .085, .42, 1.15); }],
  bath: [  // bubbles · splashing and a giggle · a rinse, then shaking the water off
    (c, o, t) => { for (let i = 0; i < 17; i++) SND.pop(c, o, t + i * .1 + Math.random() * .05, 380 + Math.random() * 520, .22); SND.cry(c, o, t + .8, PITCH() * 1.1, .14, .3, 1.4); SND.cry(c, o, t + 1.8, PITCH(), .3, .45, 1.45); },
    (c, o, t) => { for (let i = 0; i < 4; i++) { const x = t + i * .36; SND.tone(c, o, x, 260, 120, .1, .22); SND.hiss(c, o, x + .02, 1500, .5, .24, .16); for (let j = 0; j < 3; j++) SND.pop(c, o, x + .1 + j * .07, 600 + Math.random() * 500, .16); } for (let i = 0; i < 5; i++) SND.cry(c, o, t + 1.5 + i * .12, PITCH() * (1.12 + (i % 2) * .1), .085, .42, 1.15); },
    (c, o, t) => { SND.hiss(c, o, t, 2300, .4, .9, .09); for (let i = 0; i < 8; i++) SND.pop(c, o, t + .1 + i * .11, 700 + Math.random() * 600, .15); for (let i = 0; i < 11; i++) SND.hiss(c, o, t + 1 + i * .055, i % 2 ? 900 : 1500, 1, .05, .2 - i * .012); SND.cry(c, o, t + 1.7, PITCH() * 1.1, .2, .48, 1.4); SND.ding(c, o, t + 1.9, 1568); SND.ding(c, o, t + 2, 2093); }],
  play: [  // bouncing · chasing about · the crystal ball sparkles
    (c, o, t) => { for (let i = 0; i < 4; i++) { SND.tone(c, o, t + i * .42, 260, 620, .2, .3, "triangle"); SND.cry(c, o, t + i * .42 + .17, PITCH() * (1 + i * .05), .13, .42); } },
    (c, o, t) => { for (let i = 0; i < 14; i++) SND.knock(c, o, t + i * .085, .24, 300 + (i % 2) * 90); SND.cry(c, o, t + .35, PITCH() * 1.1, .12, .4); SND.cry(c, o, t + .8, PITCH() * 1.2, .12, .4); SND.tone(c, o, t + 1.24, 300, 900, .22, .3, "triangle"); SND.cry(c, o, t + 1.44, PITCH() * 1.1, .26, .5, 1.5); },
    (c, o, t) => { [659, 880, 784, 1047, 988, 1319].forEach((f, i) => { SND.tone(c, o, t + i * .16, f, f, .45, .17); SND.tone(c, o, t + i * .16, f * 3, f * 3, .15, .03); }); SND.cry(c, o, t + .5, PITCH(), .16, .32, 1.5); for (let i = 0; i < 4; i++) SND.cry(c, o, t + 1.15 + i * .12, PITCH() * (1.1 + (i % 2) * .1), .085, .38, 1.15); }],
  star(c, o, t) { [784, 988, 1175, 1568].forEach((f, i) => { SND.tone(c, o, t + i * .09, f, f, .4, .2); SND.tone(c, o, t + i * .09, f * 2, f * 2, .22, .06); }); },
  hatch(c, o, t) { if (egg1() !== "ไข่") { for (let i = 0; i < 12; i++) SND.hiss(c, o, t + i * .12, 1300 + (i % 3) * 700, .6, .13, .5 + i * .05); SND.hiss(c, o, t + 1.55, 1100, .4, .45, 1.2); SND.pop(c, o, t + 1.85, 420, .6); SOUND.star(c, o, t + 2.05); const a = SND.say(c, o, t + 2.6, "happy", 1.1, 1); return void SND.say(c, o, t + 2.7 + a, "happy", 1.16, 1); } for (let i = 0; i < 14; i++) SND.knock(c, o, t + i * .1, .25 + i * .02, 200 + (i % 2) * 60); for (const [d, g] of [[1.5, .8], [1.58, .5], [1.85, .9], [1.9, .6]]) { SND.hiss(c, o, t + d, 2600, .7, .09, g); SND.knock(c, o, t + d, g * .7, 300); } SOUND.star(c, o, t + 2.05); SND.cry(c, o, t + 2.75, 540, .17); SND.cry(c, o, t + 2.98, 600, .2); },
};
const LOUD = { cry: .9, tease: .9, hello: .8, whine: 1.1, snore: [1, 1, 1], egg: 1.1, food: [.9, .95, .8], bath: [1.05, 1.1, 1], play: [1, .6, 1.05], star: 1.3, hatch: .6 };   // brings every sound to about the same loudness
const last = {}, pick = k => { const a = SOUND[k]; if (!Array.isArray(a)) return a; let i = Math.floor(Math.random() * a.length); if (i === last[k]) i = (i + 1) % a.length; last[k] = i; return a[i]; };   // never the same one twice in a row
let room = null, taps = [], zz = 0;   // room: a little echo, so nothing sounds dry
let talk = 0;   // zz: the snore goes on by itself while the window shows a sleeping pet
function snoring() { clearInterval(talk); talk = setInterval(() => { if (!view) clearInterval(talk); else if (!document.hidden) hear(); }, 500); clearInterval(zz); zz = setInterval(() => { if (!view) return clearInterval(zz); if (view === "care" && S.pet && !busy && !document.hidden && AC && asleep()) snd("snore"); }, 4600); }
let tried = false;
// the browser only lets sound start from a tap, which every call here comes from
function snd(k) { if (mute || !dlg || !view) return; try {
  if (!AC) { const X = window.AudioContext || window.webkitAudioContext; if (!X) return; AC = new X(); master = AC.createGain(); master.gain.value = loud(); master.connect(AC.destination); } if (AC.state !== "running") AC.resume();
  if (!BUF && !tried) return void decode(AC).then(() => { tried = true; snd(k); });
  hush(); const f = pick(k), g = AC.createGain(), l = AC.createDynamicsCompressor(); if (!room) { const n = Math.ceil(AC.sampleRate * .28), b = AC.createBuffer(2, n, AC.sampleRate); for (let ch = 0; ch < 2; ch++) { const a = b.getChannelData(ch); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); } room = AC.createConvolver(); room.buffer = b; const w = AC.createGain(); w.gain.value = .22; room.connect(w).connect(master); } g.connect(room); g.gain.value = [].concat(LOUD[k])[last[k] || 0] || LOUD[k]; g.connect(l).connect(master); out = g; f(AC, g, AC.currentTime + .03); } catch (_) {} }
function hush() { if (out) { const o = out; out = null; try { o.gain.setTargetAtTime(0, AC.currentTime, .02); setTimeout(() => o.disconnect(), 150); } catch (_) {} } }


/* ---------- เอฟเฟกต์ ---------- */
function fx(n, icon, host) { const h = host || q(".scene"); if (!h || quiet) return; for (let i = 0; i < n; i++) { const e = document.createElement("span"); e.className = "fx"; e.innerHTML = ic(icon); e.style.left = 26 + Math.random() * 46 + "%"; e.style.top = 24 + Math.random() * 34 + "%"; e.style.animationDelay = i * .13 + "s"; h.append(e); setTimeout(() => e.remove(), 1700 + i * 130); } }
const wait = ms => new Promise(r => setTimeout(r, still ? Math.min(ms, 500) : ms));
async function play(pose, ms, n, icon) { busy = true; acting = pose; draw(); fx(n, icon); await wait(ms); acting = null; busy = false; draw(); }
function flash() { const e = document.createElement("div"); e.className = "flash"; const p = q(".pop"); if (p) { p.append(e); setTimeout(() => e.remove(), 1100); } }

const pickKind = () => { S.kind = kd(); S.bed = bedOf(sel.bed); pre(); };
const A = {
  close() { if (dlg.classList.contains("pt-out")) return; dlg.classList.add("pt-out"); volOpen = false; clearTimeout(volT); hush(); const h = dlg.firstChild; h.style.transition = h.style.transform = ""; setTimeout(() => { dlg.classList.remove("pt-out"); view = null; sheet = null; editing = false; show(); }, still ? 0 : 260); },
  vol() { volOpen = !volOpen; pop(); clearTimeout(volT); if (volOpen) { volHide(); const e = q("#vol"); if (e) e.focus({ preventScroll: true }); } },
  tocare() { view = "care"; show(); },
  rename() { editing = true; pop(); const i = q(".who input"); i.focus(); i.select(); },
  beds() { sheet = "beds"; sel.bed = S.bed; pop(); },
  "sheet-x"() { sheet = null; sel.kind = K(); sel.bed = bedOf(S.bed); show(); },
  "up-x"() { S.pet.up = 0; draw(); },
  async pat() { if (asleep()) { snd("snore"); return toast(`${S.pet.name} หลับอยู่ ชู่ว…`); } snd(mood() === "sit" ? "cry" : "whine"); if (mood() === "weak") return toast(`${S.pet.name} ไม่มีแรงเลย ให้อาหารก่อนนะ`); speak(lonely() ? "back" : "pat"); S.pet.seen = now(); S.pet.today.pat = true; await play(lvl() >= 10 && Math.random() < .5 ? "flip" : "happy", 1100, 4, "heart"); },
  find() { const n = canFind(); if (!n) return; S.pet.find -= n; if (!demo) api.get().candy = (api.get().candy || 0) + n; toast(`${S.pet.name} หาแคนดี้มาให้ ${n} เม็ด`); fx(4, "candy"); snd("star"); setTimeout(draw, still ? 0 : 500); },
  gift() { S.pet.today.gift = true; S.energy += 2; draw(); fx(5, "star"); snd("star"); toast("ดูแลครบ 4 อย่าง ได้พลังงาน 2"); },
  egg() { if (!S.chosen) return; if (S.kept) return toast(`${egg1()}พักอยู่ กดเริ่มได้เลย`); if (S.energy >= HATCH) return A.hatch(); snd("egg"); speak(egg1() === "ไข่" ? "roll" : "poke"); const e = q(".egg .spr"); e.classList.remove("a-rock", "a-rock2"); e.classList.add("a-shake"); setTimeout(() => { if (!busy) pop(); }, 600); },
  keep() { S.kept = true; draw(); toast(`เก็บ${egg1()}ไว้แล้ว พลังงานยังสะสมต่อ`); },
  unkeep() { S.kept = false; draw(); },
  kinds() { if (S.pet || busy) return; sheet = "kinds"; sel.kind = K(); sel.bed = bedOf(S.bed); pop(); },
  "kind-go"() { pickKind(); sheet = null; draw(); snd("egg"); },
  "egg-go"() { pickKind(); S.chosen = true; S.kept = false; S.note = ""; draw(); },
  "egg-keep"() { pickKind(); S.chosen = true; S.kept = true; S.note = ""; draw(); },
  async hatch() {
    if (S.energy < HATCH) return; busy = true; acting = "hatch"; draw(); snd("hatch"); await wait(1500); flash(); await wait(350); acting = "shell"; pop(); flash(); fx(7, "star"); await wait(900);
    if (S.pet || S.energy < HATCH) { acting = null; busy = false; return show(); }   // another device was quicker
    S.energy -= HATCH; S.golden = false; S.pet = { name: "โมจิ", care: 0, food: 40, clean: 90, fun: 60, stam: 100, sleepTo: 0, ate: now(), born: now(), seen: now(), t: now(), today: isNew(), find: 0, free: true, up: 0 };
    acting = null; busy = false; sheet = "name"; draw();
  },
  rebirth() { sheet = "rebirth"; pop(); },
  async "rebirth-go"() { sheet = null; busy = true; acting = "happy"; pop(); fx(8, "star"); snd("star"); await wait(1300); flash(); await wait(420); if (S.pet && lvl() >= 30) bury("legend"); acting = null; busy = false; sel.bed = S.bed; sel.kind = K(); draw(); }
};

/* ---------- น้องในห้อง ---------- */
const W = { el: null, bed: null, pos: null, t: 0, run: 0, key: "" }, MINE = () => (S.homes || {})[api.theme || "pink"] || S.home && S.home.th === api.theme && S.home.at, SPOT = h => { const s = api.spot && api.spot([h[0], h[1] + 34]); return s && Math.hypot(s[0] - h[0], s[1] - 34 - h[1]) > 50 ? [s[0], s[1] - 34] : h; }, HOME = () => SPOT(MINE() || api.home || [api.RUG[0], api.RUG[1] + 40]), z = v => Math.round(v * api.AS);
const SIZE = { baby: 84, young: 100, grown: 116 };
const put = (e, x, y) => { e.style.left = z(x) + "px"; e.style.top = z(y) + "px"; e.style.zIndex = String(Math.round(y)); };
const say = t => t ? `<span class="pt-say">${esc(t)}</span>` : "";
const face = (html, t) => { const k = html + t; if (W.key === k) return; W.key = k; W.el.innerHTML = html + say(t); };
function clear() { clearTimeout(W.t); W.run++; if (W.el) W.el.remove(); if (W.bed) W.bed.remove(); if (W.hit) W.hit.remove(); W.el = W.bed = W.hit = null; W.key = ""; }
// one pet in the room: the office cats leave while it is here and come back when the function is off
// hold the egg or the bed (with the pet asleep in it), then drag it to a new place on the floor · a mouse drags at once
// it lands on the nearest free floor, never on a desk or a wall, and the place is remembered for this office theme
const hitAt = h => { put(W.hit, h[0], h[1] + 30); W.hit.style.zIndex = 3200; W.hit.style.width = z(S.pet ? 138 : 122) + "px"; W.hit.style.height = z(112) + "px"; };
function grab(el) {
  const view = document.getElementById("view"), box = document.getElementById("artWalk"); let tm = 0, down = null, now2 = null, off, raf = 0, at, moved;
  const set = () => S.pet ? [W.bed, W.el].slice(0, W.pos ? 1 : 2) : [W.el];
  const room = p => { const b = box.getBoundingClientRect(), k = b.width / box.offsetWidth * api.AS; return [(p[0] - b.left) / k, (p[1] - b.top) / k]; };
  const loop = () => { const b = view.getBoundingClientRect(), e = 46, sp = (v, a, z) => v < a + e ? -7 : v > z - e ? 7 : 0;
    if (moved) { view.scrollLeft += sp(now2[0], b.left, b.right); view.scrollTop += sp(now2[1], b.top + 40, b.bottom - 60); }
    const p = room(now2); at = [Math.min(1600, Math.max(70, p[0] + off[0])), Math.min(870, Math.max(300, p[1] + off[1]))];
    for (const x of set()) { put(x, at[0], at[1] + (x === W.bed ? 30 : S.pet ? 4 : 26)); x.style.zIndex = x === W.bed ? 9998 : 9999; } hitAt(at); raf = requestAnimationFrame(loop); };
  const lift = () => { tm = 0; if (!down || !W.el) return; const h = HOME(), p = room(down); off = [h[0] - p[0], h[1] - p[1]]; W.drag = true; moved = false; now2 = now2 || down; for (const x of set()) x.classList.add("pt-lift"); try { navigator.vibrate && navigator.vibrate(12); } catch (_) {} loop(); };
  const drop = keep => { cancelAnimationFrame(raf); W.drag = false; W.skip = Date.now() + 400; const to = keep && moved && api.spot([at[0], at[1] + 34]), els = set();
    for (const x of els) { x.classList.remove("pt-lift"); x.classList.add("pt-land"); setTimeout(() => x.classList.remove("pt-land"), 260); }
    if (to) { S.homes = { ...(S.home ? { [S.home.th || "pink"]: S.home.at } : {}), ...(S.homes || {}), [api.theme || "pink"]: [Math.round(to[0]), Math.round(to[1] - 34)] }; if (!demo) api.save(); toast(S.pet ? "ย้ายที่นอนให้แล้ว ง่วงเมื่อไหร่น้องจะกลับมานอนตรงนี้" : "ย้ายที่ให้แล้ว"); } scene(); };
  const stop = keep => { clearTimeout(tm); tm = 0; down = null; if (W.drag) drop(keep); now2 = null; }, far = (p, d) => Math.hypot(p[0] - down[0], p[1] - down[1]) > d, tp = e => [e.touches[0].clientX, e.touches[0].clientY];
  el.addEventListener("touchstart", e => { if (e.touches.length > 1) return stop(false); down = tp(e); now2 = null; clearTimeout(tm); tm = setTimeout(lift, 380); }, { passive: true });
  el.addEventListener("touchmove", e => { if (!down) return; const p = tp(e); if (W.drag) { e.preventDefault(); now2 = p; if (far(p, 6)) moved = true; } else if (far(p, 10)) { clearTimeout(tm); tm = 0; } }, { passive: false });
  el.addEventListener("touchend", e => { if (W.drag && e.cancelable) e.preventDefault(); stop(true); }); el.addEventListener("touchcancel", () => stop(false)); el.addEventListener("contextmenu", e => e.preventDefault());
  el.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button) return; e.stopPropagation(); e.preventDefault(); down = [e.clientX, e.clientY]; now2 = null;
    const mv = v => { now2 = [v.clientX, v.clientY]; if (!W.drag && down && far(now2, 6)) lift(); if (W.drag) moved = true; }, up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); stop(true); };
    addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up); });
}
function scene() {
  if (!api.art() || W.drag) return; if (!on()) { if (W.el) { clear(); api.cats(true); } return; } api.cats(false);
  const box = document.getElementById("artWalk"), mk = (cls, label) => { const b = document.createElement("button"); b.type = "button"; b.className = "pt-w " + cls; b.setAttribute("aria-label", label); b.addEventListener("click", () => { if (!W.drag && Date.now() > (W.skip || 0)) open("care"); }); box.append(b); return b; };
  if (!W.el || !W.el.isConnected) { clear(); W.bed = mk("pt-bed", "ที่นอนน้อง"); W.el = mk("pt-pet", "น้องในออฟฟิศ"); W.pos = null;
    W.hit = mk("pt-hit", ""); W.hit.tabIndex = -1; W.hit.setAttribute("aria-hidden", "true"); box.parentElement.append(W.hit); grab(W.hit); }   // the desks' tap areas lie over the whole room, so the egg / bed gets one of its own on top
  const h = HOME(), p = S.pet; hitAt(h); W.bed.hidden = !p; W.el.classList.toggle("pt-gold", !p && !!S.golden); W.el.classList.toggle("pt-legend", !!p && lvl() >= 30);
  if (!p) { clearTimeout(W.t); W.run++; W.t = 0; W.pos = h; put(W.el, h[0], h[1] + 26); return face(spr("egg", 5, eggF(), z(112) + "px", !S.chosen || S.kept ? "" : S.energy >= 9 ? "pt-rock2" : "pt-rock"), !S.chosen ? `แตะ${egg1()}ดูสิ` : S.kept ? "" : S.energy >= HATCH ? egg1() === "ไข่" ? "พร้อมฟักแล้ว!" : "พร้อมออกมาแล้ว!" : turn() % 2 ? eggWords() : ""); }
  put(W.bed, h[0], h[1] + 30); if (W.bed.dataset.b !== pic("bed_" + bedOf(S.bed))) { W.bed.dataset.b = pic("bed_" + bedOf(S.bed)); W.bed.innerHTML = `<img src="${W.bed.dataset.b}" alt="" style="width:${z(138)}px">`; }
  const m = mood(); if (m !== "sit" && m !== "hungry" || !api.officeOpen() || still) { const nap = m === "sleep" || !api.officeOpen(); W.need = null; clearTimeout(W.t); W.run++; W.t = 0; W.pos = null; put(W.el, h[0], h[1] + 4); W.el.style.zIndex = String(Math.round(h[1] + 31));
    return face(spr(stage(lvl()), 8, POSE[nap ? "sleep" : m], z(SIZE[stage(lvl())]) + "px", nap ? "pt-nap" : "pt-breathe") + (nap ? `<i class="pt-zz">z<b>z</b><u>Z</u></i>` : ""), nap ? "" : m === "sit" && !need() ? "" : words()); }
  if (!W.pos) W.pos = START(h); if (!W.t || W.need !== need()) { W.run++; sit(2500); }
}
// what it is missing right now, most urgent first, and how it begs for it: hopping, scratching or nodding off
const need = () => { const p = S.pet, m = mood(); return m === "hungry" ? m : m !== "sit" ? "" : p.clean < 30 ? "clean" : p.fun < 30 ? "fun" : p.stam <= 25 ? "tired" : lonely(); };
const BEG = { hungry: ["hungry", "pt-beg"], fun: ["happy", "pt-beg"], clean: ["sit", "pt-itch"], tired: ["sit", "pt-nod"], miss: ["sit", "pt-beg"], sad: ["hungry", "pt-breathe"] }, START = h => MINE() ? api.spot([h[0] + (h[0] > 1000 ? -85 : 85), h[1] + 34]) || [h[0], h[1] + 34] : [h[0] + 85, h[1] + 30];
const wants = () => { const p = S.pet; return p.free ? words() : canFind() ? "เจอแคนดี้ด้วย!" : Math.random() < .4 ? words() : ""; };
function sit(ms) { const st = stage(lvl()), n = W.need = need(), b = BEG[n] || ["sit", "pt-breathe"]; put(W.el, W.pos[0], W.pos[1]); face(spr(st, 8, POSE[b[0]], z(SIZE[st]) + "px", b[1]) + (n === "clean" ? `<i class="pt-puff"></i><i class="pt-puff b"></i>` : ""), n ? words() : wants()); clearTimeout(W.t);
  if (n !== "tired") { W.t = setTimeout(stroll, n ? 5000 + Math.random() * 3000 : ms); return; }
  const go = START(HOME()), far = Math.hypot(W.pos[0] - go[0], W.pos[1] - go[1]) > 30; W.t = setTimeout(() => far ? stroll(go) : sit(), 5000); }   // sleepy: it drags itself to its bed and waits there
function stroll(to) {
  if (!W.el || !W.el.isConnected || !S.pet) return void (W.t = 0); if (document.hidden || document.body.classList.contains("dlg-open")) return sit(4000);
  const R = api.RUG, dest = to ? to : Math.random() < (need() ? .8 : .5) ? [R[0] + (Math.random() - .5) * R[2] * .8, R[1] + (Math.random() - .5) * 120] : [...api.WSPOTS[Math.random() * api.WSPOTS.length | 0]], route = api.findPath(W.pos, dest); if (!route) return sit(4000);
  const pts = [W.pos, ...route, dest], id = ++W.run, st = stage(lvl()); let i = 0, f = 0, lf = 0, dir = 1;
  face(spr("walk_" + st, 4, 0, z(SIZE[st] * ((SET1().tall || {})[st] || 1)) + "px"), ""); const e = W.el.firstChild;
  const leg = () => { if (i >= pts.length - 1) return sit(4500 + Math.random() * 7000); const a = pts[i], b = pts[++i], dx = b[0] - a[0], dy = b[1] - a[1], dur = Math.max(150, Math.hypot(dx, dy) / 62 * 1000), t0 = performance.now(); if (Math.abs(dx) > 4) dir = dx < 0 ? 1 : -1;
    const step = t => { if (id !== W.run || !W.el) return; const k = Math.min(1, Math.max(0, (t - t0) / dur)); if (t - lf > 150) { f = (f + 1) % 4; lf = t; e.style.setProperty("--f", f); e.style.scale = dir + " 1"; }
      W.pos = [a[0] + dx * k, a[1] + dy * k]; put(W.el, W.pos[0], W.pos[1]); if (k < 1) requestAnimationFrame(step); else leg(); };
    requestAnimationFrame(step); }; leg();
}

/* ---------- ต่อกับออฟฟิศ ---------- */
const OUT = `.pt-w{position:absolute;transform:translate(-50%,-100%);padding:0;border:0;background:none;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent}.pt-w{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;transform-origin:0 0}.pt-w img{pointer-events:none;-webkit-user-drag:none}.pt-lift{scale:1.1;cursor:grabbing!important;filter:drop-shadow(0 16px 7px rgba(40,10,60,.4));transition:scale .15s}.pt-lift .spr{animation:none!important}.pt-land{transition:left .22s ease-out,top .22s ease-out,scale .2s}.pt-w[hidden]{display:none}.pt-w:focus-visible{outline:3px dashed #b46be0;border-radius:20px}.pt-w img{display:block}
.pt-w .spr{display:block;background-repeat:no-repeat;height:var(--h);width:calc(var(--h)*var(--r));background-size:calc(var(--n)*100%) 100%;background-position:calc(var(--f)*100%/(var(--n) - 1)) 0;transform-origin:50% 100%;filter:var(--rim,drop-shadow(0 4px 2px rgba(120,50,110,.25)))}
.pt-gold .spr{filter:var(--gf,sepia(1) saturate(3.2) hue-rotate(-8deg) brightness(var(--gb,1.06)))}.pt-legend .spr{filter:drop-shadow(0 0 7px #ffe07a) drop-shadow(0 0 14px #ffc93c)}
.pt-say{position:absolute;bottom:calc(100% + 2px);left:50%;transform:translateX(-50%);background:var(--room);border:2px solid var(--line);border-radius:18px;padding:4px 14px;font:400 20px/1.25 Itim,Mali,sans-serif;width:max-content;max-width:236px;text-align:center;color:var(--ink)}
@keyframes pt-blink{0%,38.6%,45.2%,86.6%{opacity:0}36%,42.6%,84%{opacity:1}}
.pt-w .spr{position:relative}.pt-w .spr::after{content:"";position:absolute;inset:0;background:var(--lid) calc(var(--f)*100%/(var(--n) - 1)) 0/calc(var(--n)*100%) 100% no-repeat;opacity:0;animation:pt-blink 5.2s var(--bl,0s) step-end infinite}
@keyframes pt-beg{0%,58%,100%{transform:none}6%{transform:scale(1.07,.9)}14%{transform:translateY(-26%) scale(.96,1.05)}22%{transform:scale(1.07,.9)}30%{transform:translateY(-26%) scale(.96,1.05)}38%{transform:scale(1.07,.9)}46%{transform:translateY(-14%)}54%{transform:scale(1.04,.95)}}
@keyframes pt-itch{0%,50%,100%{transform:none}5%,15%,25%,35%{transform:rotate(-5deg)}10%,20%,30%,40%{transform:rotate(5deg)}}
@keyframes pt-nod{0%,100%{transform:none}55%{transform:rotate(7deg) scale(1.03,.93)}68%{transform:rotate(9deg) scale(1.04,.9)}74%{transform:rotate(-2deg)}80%{transform:none}}
@keyframes pt-puff{0%{opacity:0;transform:translateY(0) scale(.5)}30%{opacity:.9}100%{opacity:0;transform:translateY(-34px) scale(1.25)}}
@keyframes pt-zz{0%{opacity:0;transform:translate(0,6px)}30%,70%{opacity:1}100%{opacity:0;transform:translate(8px,-14px)}}
.pt-beg{animation:pt-beg 1.9s ease-in-out infinite}.pt-itch{animation:pt-itch 2s infinite}.pt-nod{animation:pt-nod 3.4s ease-in-out infinite}
.pt-puff{position:absolute;left:2%;top:22%;width:26px;height:17px;border-radius:50%;background:radial-gradient(circle at 30% 60%,#c5d98a 0 34%,#0000 36%),radial-gradient(circle at 62% 42%,#d6e6a2 0 40%,#0000 42%),radial-gradient(circle at 82% 66%,#b9cf7c 0 26%,#0000 28%);animation:pt-puff 2.2s ease-out infinite;pointer-events:none}.pt-puff.b{left:auto;right:0;top:12%;animation-delay:1.1s}
.pt-zz{position:absolute;right:-6%;top:4%;font:500 20px/1 Itim,Mitr,sans-serif;color:#7b45a8;text-shadow:0 0 3px #fff,0 0 3px #fff;animation:pt-zz 3s ease-in-out infinite;pointer-events:none}.pt-zz b{font-weight:500;font-size:26px}.pt-zz u{text-decoration:none;font-size:33px}
@keyframes pt-breathe{50%{transform:scale(1.015,.982)}}@keyframes pt-nap{50%{transform:scale(1.02,.96)}}@keyframes pt-rock{0%,86%,100%{transform:none}89%{transform:rotate(-4deg)}92%{transform:rotate(4deg)}95%{transform:rotate(-3deg)}98%{transform:rotate(2deg)}}
.pt-breathe{animation:pt-breathe 2.6s ease-in-out infinite}.pt-nap{animation:pt-nap 3.6s ease-in-out infinite}.pt-rock{animation:pt-rock 3.4s infinite}.pt-rock2{animation:pt-rock 1.8s infinite}
#petDlg{border:0;padding:calc(6px + var(--safe-t,0px)) 6px calc(6px + var(--safe-b,0px));background:none;width:fit-content;height:fit-content;max-width:none;max-height:none;overflow:visible;margin:auto}
#petDlg[open]>div{animation:pt-up .3s ease-out backwards}#petDlg[open]::backdrop{animation:pt-fade .3s ease-out backwards}
#petDlg.pt-out>div{animation:none;transform:translateY(110%)!important;transition:transform .26s cubic-bezier(.5,0,.75,.4)!important}#petDlg.pt-out::backdrop{animation:none;opacity:0;transition:opacity .26s ease}
@keyframes pt-up{from{transform:translateY(18%);opacity:0}}@keyframes pt-fade{from{opacity:0}}
.sb.pt-book{letter-spacing:-.02em}:root[data-mode="phone"] .sb.pt-book{font-size:.6rem}
#petNrg{cursor:pointer}#petNrg .ic svg{width:20px;height:20px}
@media (prefers-reduced-motion:reduce){.pt-w .spr,.pt-w .spr::after,.pt-w i,#petDlg[open]>div,#petDlg[open]::backdrop{animation:none}#petDlg.pt-out>div{transition:none!important}}`;
const BOLT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2 4 14h6l-2 8L20 9h-7z" fill="#ffc93c" stroke="#7b45a8" stroke-width="1.8" stroke-linejoin="round"/></svg>';
function hud() {
  if (!api) return; const o = on(); let c = document.getElementById("petNrg");
  if (o && !c) { c = document.createElement("button"); c.type = "button"; c.id = "petNrg"; c.className = "chip nrg"; c.title = "พลังงานไว้เลี้ยงน้อง (ได้จากทำงานเสร็จ)"; c.innerHTML = `<span class="ic">${BOLT}</span><span class="tab-num"></span>`; c.addEventListener("click", () => open("care")); document.getElementById("nrg").closest(".chip").after(c); }
  if (c) { c.hidden = !o; c.style.display = o ? "" : "none"; c.lastChild.textContent = real(() => S.energy || 0); }
  const b = document.querySelector('.sb[data-p="help"]'), t = o ? real(() => kid()) ? "สมุดน้อง" : "สมุดสัตว์เลี้ยง" : "คู่มือ"; if (b && b.lastChild.textContent !== t) { b.lastChild.textContent = t; b.classList.toggle("pt-book", o); }
  if ((has() || W.el) && !busy && !editing) { const s = snap(); if (s !== sig) { sig = s; if (view && !(root && root.activeElement && root.activeElement.tagName === "INPUT")) pop(); scene(); } }
}
function init(a) { api = a; const s = document.createElement("style"); s.textContent = OUT; document.head.append(s); hud(); setInterval(tick, 20000); }
// an install, "on" or "off" asked of the team (pet/pets.js) is carried out here once: the team never writes the office's saved state itself
let late = 0;
function order() {
  const st = api.get(); if (!IN || !IN.at || busy || demo || !api.ready() || !Object.keys(SETS).length || !IN.on && !st.pet) return; if ((st.pet && st.pet.cmd || 0) >= IN.at) return;
  if (late !== 2) { if (!late) { late = 1; setTimeout(() => { late = 2; tick(); }, 2500); } return; }   // give the newest saved state time to arrive first
  st.pet = st.pet || {}; S.cmd = IN.at; if (IN.on && IN.act === "install" && SETS[IN.first] && !S.pet) { S.kind = IN.first; S.asked = true; if (S.bed) S.bed = bedOf(S.bed); }
  if (!!IN.on !== on()) toggle(!!IN.on); else { api.save(true); if (W.el) scene(); } if (IN.on) scene();
}
function tick() { if (api) order(); if (!api || !has() || busy) return; real(() => sync()); hud(); if (W.el && !S.pet) scene(); }
// off: the pet stops in time and the office looks as it did before · on again: everything goes on from there
function toggle(v) { if (v) { api.get().pet = api.get().pet || {}; if (!S.on && S.pet) S.frozen = true; S.on = true; } else { sync(); S.on = false; S.frozen = true; if (dlg && dlg.open) { view = null; pop(); } } tick(); api.save(); api.hud(); }
// n jobs finished (or, below zero, reopened): the owner earns energy next to the candy
function job(n) { if (!on()) return false; real(() => { sync(); fill(); S.energy = Math.max(0, S.energy + n); }); return true; }
return { SETS, init, on, has, toggle, tick, open, hud, scene, job, live: { words: 1, SND, fx, fun(f, g) { SOUND.o3 = f; LOUD.o3 = g; snd("o3"); } } };   // live: the 3D theme plays its own sounds and hearts through this window
})();
