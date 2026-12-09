// The app screen ("Mix", chosen 14 Nov 2026): a receipt for building the list (no prices on the lines),
// the top 3 shops as race cards beside it, and the neighbourhood map below them.
(function () {
  const CSS = `
.v4 { --counter: #E4E8E5; --paper: #FFFFFF; --ink: #1B2420; --muted: #66726C; --rule: #CBD3CE; --leaf: #1D7449; --leaf-soft: #E4F2E9; --ring: #1D7449;
  --card: #FFFFFF; --line: #D7DED8; --gold: #F2B705;
  background: var(--counter); color: var(--ink); min-height: 100dvh; padding: calc(env(safe-area-inset-top) + 28px) 16px calc(env(safe-area-inset-bottom) + 48px);
  background-image: radial-gradient(rgba(0,0,0,.035) 1px, transparent 1px); background-size: 6px 6px; }
.v4 .layout { max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 440px) minmax(0, 1fr); gap: 36px; align-items: start; }
@media (max-width: 920px) { .v4 .layout { grid-template-columns: minmax(0, 1fr); gap: 26px; } }

/* ---------- receipt: builds the list, no prices on the lines ---------- */
.v4 .slot { height: 14px; border-radius: 8px; background: #2A332F; box-shadow: inset 0 3px 6px rgba(0,0,0,.5); margin: 0 -10px; position: relative; z-index: 2; }
.v4 .receipt { position: relative; z-index: 1; margin: -7px 6px 12px; background: var(--paper); color: var(--ink); padding: 26px 24px 30px; font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 14px; margin-bottom: 20px; }
/* torn edge: an irregular tear (repeating SVG); the shadow is on the wrapper so it follows the tear, not a box */
.v4 .printer { position: relative; z-index: 5; filter: drop-shadow(0 12px 14px rgba(0,0,0,.16)) drop-shadow(0 1px 1px rgba(0,0,0,.10)); }
.v4 .receipt::after { content: ""; position: absolute; left: 0; right: 0; bottom: -15px; height: 16px;
  background: url("data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%22180%22%20height=%2216%22%20viewBox=%220%200%20180%2016%22%3E%3Cpolygon%20fill=%22%23fff%22%20points=%220,0%206.9,6.7%2015.8,0.4%2024.1,9.0%2029.4,3.0%2034.6,9.8%2040.1,0.5%2047.6,14.1%2053.3,1.3%2062.1,15.4%2070.6,2.4%2081.4,5.5%2091.6,1.7%2097.4,6.3%20104.3,4.9%20110.4,11.4%20119.2,2.2%20127.5,5.7%20132.9,1.2%20141.9,9.7%20148.8,3.5%20156.5,8.3%20166.3,4.2%20172.8,11.3%20180,6.7%20180,0%22/%3E%3C/svg%3E") left top / 180px 16px repeat-x; }
.v4 .receipt[data-enter] { animation: v4print 520ms cubic-bezier(0.23, 1, 0.32, 1) backwards; }   /* no clip left behind, so the list menu can overflow */
@keyframes v4print { from { transform: translateY(-40px); clip-path: inset(0 0 100% 0); } to { transform: translateY(0); clip-path: inset(0 0 -20px 0); } }
.v4 .r-head { text-align: center; }
.v4 .r-title { font-family: Rubik, sans-serif; font-weight: 700; font-size: 22px; letter-spacing: -.01em; }
.v4 .r-meta { color: var(--muted); font-size: 12px; margin-top: 4px; }
.v4 .dash { border: 0; border-top: 1.5px dashed var(--rule); margin: 16px 0; }
.v4 .cmp-input { font-family: inherit; font-size: 16px; border: 0; border-bottom: 1.5px solid var(--ink); background: transparent; padding: 8px 2px 8px 22px; outline: none; border-radius: 0; }
.v4 .cmp-input::placeholder { color: #9AA59F; }
.v4 .cmp-box::before { content: "+"; position: absolute; left: 2px; top: 7px; font-weight: 600; color: var(--leaf); font-size: 18px; }
.v4 .cmp-pop { background: #fff; border: 1px solid var(--rule); border-radius: 12px; box-shadow: 0 24px 50px -24px rgba(0,0,0,.45); font-family: Rubik, sans-serif; color: var(--ink); }
.v4 .cmp-pop .sg-side { display: none; }              /* build the list first: no prices while choosing */
.v4 .sg[aria-selected="true"] { background: var(--leaf-soft); }
.v4 .sg-kind { color: var(--leaf); }
.v4 .ideas { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; font-family: Rubik, sans-serif; }
.v4 .idea { border: 1px dashed var(--rule); background: none; border-radius: 6px; padding: 3px 9px; font-size: 13px; color: var(--muted); transition: transform 160ms cubic-bezier(0.23,1,0.32,1), border-color 160ms ease, color 160ms ease; }
@media (hover: hover) and (pointer: fine) { .v4 .idea:hover { border-color: var(--leaf); color: var(--leaf); } }
.v4 .idea:active { transform: scale(0.97); }
.v4 .lines { list-style: none; padding: 0; margin: 4px 0 0; }
.v4 .ln { display: grid; grid-template-columns: 30px minmax(0, 1fr) auto; gap: 2px 10px; padding: 9px 0; align-items: center; position: relative; }
.v4 .ln[data-new] { animation: v4line 260ms cubic-bezier(0.23, 1, 0.32, 1) both; }
@keyframes v4line { from { clip-path: inset(0 0 100% 0); transform: translateY(-6px); } to { clip-path: inset(0 0 0 0); transform: none; } }
.v4 .ln .q { color: var(--muted); }
.v4 .ln .nm { font-weight: 600; font-family: Rubik, sans-serif; font-size: 15px; overflow-wrap: anywhere; }
.v4 .ln .he { font-family: Rubik, sans-serif; font-size: 13px; color: var(--muted); display: block; overflow-wrap: anywhere; }
.v4 .ln .exact { font-family: Rubik, sans-serif; font-size: 11px; color: var(--leaf); display: block; }
.v4 .pickbtn { display: block; margin-top: 3px; border: 0; background: none; padding: 0; font-family: Rubik, sans-serif; font-size: 12px; color: var(--leaf); text-decoration: underline dotted; text-underline-offset: 3px; }
.v4 .chooser { grid-column: 2 / -1; margin-top: 6px; border: 1px dashed var(--rule); border-radius: 10px; padding: 6px; display: grid; gap: 2px; font-family: Rubik, sans-serif;
  animation: v4chooser 200ms cubic-bezier(0.23,1,0.32,1) both; }
@keyframes v4chooser { from { opacity: 0; transform: translateY(-4px); } }
.v4 .ch-head, .v4 .ch-empty { margin: 2px 6px 4px; font-size: 12px; color: var(--muted); }
.v4 .ch-it { display: grid; gap: 1px; text-align: right; border: 0; background: none; padding: 7px 8px; border-radius: 8px; color: var(--ink); transition: background-color 160ms ease, transform 160ms cubic-bezier(0.23,1,0.32,1); }
.v4 .ch-it:active { transform: scale(0.98); }
@media (hover: hover) and (pointer: fine) { .v4 .ch-it:hover { background: var(--leaf-soft); } }
.v4 .ch-he { font-size: 15px; font-weight: 500; }
.v4 .ch-en { font-size: 15px; font-weight: 500; color: var(--ink); opacity: .78; text-align: left; white-space: normal; }
.v4 .ch-meta { font-size: 12px; color: var(--muted); text-align: left; }
.v4 .tools { display: flex; gap: 3px; }
.v4 .tb { border: 1px solid var(--rule); background: var(--paper); width: 28px; height: 28px; border-radius: 6px; font-family: Rubik, sans-serif; color: var(--ink); transition: transform 160ms cubic-bezier(0.23,1,0.32,1), border-color 160ms ease; }
@media (hover: hover) and (pointer: fine) { .v4 .tb:hover { border-color: var(--ink); } }
.v4 .tb:active { transform: scale(0.94); }
.v4 .ln.strike::after { content: ""; position: absolute; left: 0; right: 90px; top: 50%; height: 1.5px; background: var(--ink); transform-origin: left; animation: v4strike 160ms cubic-bezier(0.23,1,0.32,1) both; }
@keyframes v4strike { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.v4 .ln.out { opacity: 0; transition: opacity 150ms ease; }
.v4 .empty { color: var(--muted); font-size: 13px; padding: 6px 0; }
.v4 .r-foot { display: grid; grid-template-columns: 1fr auto; gap: 4px; font-size: 13px; }
.v4 .r-foot .muted { color: var(--muted); }
.v4 .r-small { text-align: center; color: var(--muted); font-size: 11px; margin-top: 16px; }

/* ---------- right column ---------- */
.v4 .side { display: grid; gap: 18px; }
.v4 .side-head { display: flex; justify-content: space-between; align-items: end; gap: 12px; flex-wrap: wrap; }
.v4 h2 { font-family: "Bricolage Grotesque", Rubik, sans-serif; font-weight: 800; font-size: clamp(26px, 3.2vw, 34px); line-height: 1.02; letter-spacing: -.03em; margin: 0; }
.v4 .sub { color: var(--muted); font-size: 14px; margin: 6px 0 0; }
.v4 .seg { display: inline-flex; border: 1px solid var(--rule); border-radius: 999px; padding: 3px; background: var(--paper); }
.v4 .seg button { border: 0; background: none; padding: 6px 12px; border-radius: 999px; font-size: 13px; color: #5F6B65; transition: background-color 160ms ease, color 160ms ease; }
.v4 .seg button[aria-pressed="true"] { background: #1B2420; color: #fff; }
.v4 .chk { display: inline-flex; gap: 6px; align-items: center; font-size: 13px; color: var(--muted); }
.v4 .chk input { accent-color: var(--leaf); width: 16px; height: 16px; }

/* race cards: top 3 */
.v4 .podium { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
@media (max-width: 640px) { .v4 .podium { grid-template-columns: minmax(0, 1fr); } }
.v4 .sc { position: relative; background: var(--card); border: 1px solid var(--line); border-radius: 18px; overflow: hidden; cursor: pointer; color: var(--ink);
  transition: transform 200ms cubic-bezier(0.23,1,0.32,1), box-shadow 200ms ease; }
@media (hover: hover) and (pointer: fine) { .v4 .sc:hover { transform: translateY(-2px); box-shadow: 0 16px 30px -22px rgba(0,0,0,.5); } }
.v4 .sc:active { transform: scale(.985); }
.v4 .sc[data-deal] { animation: v4deal 340ms cubic-bezier(0.23,1,0.32,1) both; animation-delay: var(--d); }
@keyframes v4deal { from { opacity: 0; transform: translateY(14px) scale(.98); } }
.v4 .sc .band { background: var(--c); color: #fff; padding: 12px 14px 10px; display: flex; justify-content: space-between; align-items: start; gap: 6px; }
.v4 .sc.light .band { color: #1d1d1d; }
.v4 .sc .brand { font-family: "Bricolage Grotesque", Rubik, sans-serif; font-weight: 800; font-size: 21px; line-height: 1.05; letter-spacing: -.02em; }
.v4 .sc .loc { font-size: 12px; opacity: .85; margin-top: 3px; }
.v4 .sc .num { font-family: "Bricolage Grotesque", Rubik, sans-serif; font-size: 14px; font-weight: 700; background: rgba(255,255,255,.24); border-radius: 99px; min-width: 28px; height: 28px; display: grid; place-items: center; flex: none; }
.v4 .sc .crown { position: absolute; top: 11px; right: 48px; font-size: 21px; line-height: 1; filter: drop-shadow(0 3px 3px rgba(0,0,0,.25)); }
.v4 .sc .bd { padding: 10px 14px 12px; display: grid; gap: 7px; }
.v4 .sc .tot { display: flex; justify-content: space-between; align-items: baseline; gap: 6px; }
.v4 .sc .tot .v { font-family: "Bricolage Grotesque", Rubik, sans-serif; font-weight: 800; font-size: 28px; letter-spacing: -.02em; }
.v4 .sc .tot .w { color: var(--muted); font-size: 12px; white-space: nowrap; }
.v4 .dots { display: flex; gap: 4px; flex-wrap: wrap; }
.v4 .dots i { width: 9px; height: 9px; border-radius: 3px; background: var(--line); }
.v4 .dots i.on { background: var(--c); }
.v4 .sc .note { font-size: 12px; color: var(--muted); }
.v4 .sc .miss { font-size: 12px; color: #B0442A; }
.v4 .sc.lead { border-color: var(--gold); box-shadow: 0 0 0 3px color-mix(in srgb, var(--gold) 45%, transparent), 0 20px 40px -26px rgba(0,0,0,.5); }
.v4 .sc.sel { outline: 3px solid var(--c); outline-offset: 2px; }
.v4 .waiting { grid-column: 1 / -1; border: 1.5px dashed var(--rule); border-radius: 18px; padding: 26px 20px; color: var(--muted); text-align: center; font-size: 15px; }
/* split the shop: closed toggle + board panel */
.v4 .split:empty { display: none; }
.v4 .split { background: var(--board, #FFFFFF); border: 1px solid var(--line); border-radius: 20px; overflow: hidden; color: var(--ink); }
.v4 .split-toggle { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 12px; text-align: left; border: 0; background: none; padding: 14px 18px; font-size: 15px; color: inherit;
  transition: background-color 160ms ease; }
@media (hover: hover) and (pointer: fine) { .v4 .split-toggle:hover { background: var(--leaf-soft); } }
.v4 .split-toggle:active .chev { transform: scale(.9); }
.v4 .split-toggle .save { display: inline-block; margin-left: 6px; background: var(--leaf); color: #fff; font-size: 12px; font-weight: 600; padding: 2px 8px; border-radius: 999px; }
.v4 .split-toggle .chev { font-size: 16px; color: var(--muted); transition: transform 200ms cubic-bezier(0.23,1,0.32,1); }
.v4 .split-toggle[aria-expanded="true"] .chev { transform: rotate(180deg); }
.v4 .split-panel { padding: 4px 8px 12px; border-top: 1px solid var(--line); }
.v4 .split-panel[hidden] { display: none; }
.v4 .sp-row { display: grid; grid-template-columns: 26px minmax(0, 170px) minmax(0, 1fr) auto; gap: 4px 14px; align-items: center; padding: 12px 10px; border-radius: 12px; cursor: pointer; transition: background-color 160ms ease; }
@media (hover: hover) and (pointer: fine) { .v4 .sp-row:hover { background: var(--leaf-soft); } }
.v4 .sp-row .pos { text-align: center; font-weight: 600; color: var(--muted); font-size: 17px; }
.v4 .sp-row .who b { display: block; font-size: 16px; }
.v4 .sp-row .who span { display: block; font-size: 12px; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.v4 .sp-row .bar-track { display: block; height: 12px; border-radius: 99px; background: var(--track, #EEF1EF); overflow: hidden; }
.v4 .sp-row .bar { display: block; height: 100%; width: 100%; border-radius: 99px; background: var(--c); transform-origin: left; transition: transform 320ms cubic-bezier(0.77, 0, 0.175, 1); }
.v4 .sp-row .amt { text-align: right; font-weight: 700; font-size: 17px; min-width: 78px; }
.v4 .sp-row .amt small { display: block; font-weight: 400; font-size: 12px; color: var(--muted); }
.v4 .sp-row .buy { grid-column: 2 / -1; display: flex; flex-wrap: wrap; gap: 6px; }
.v4 .sp-row .bi { font-size: 12px; background: var(--counter); border-radius: 999px; padding: 2px 9px; }
.v4 .sp-row .bi em { font-style: normal; color: var(--muted); }
.v4 .sp-foot { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; padding: 12px 10px 2px; margin-top: 4px; border-top: 1px dashed var(--line); font-size: 13px; color: var(--muted); }
.v4 .sp-foot b { font-size: 20px; color: var(--ink); }
.v4 .sp-none { padding: 6px 10px 0; font-size: 12px; color: #B0442A; }
@media (max-width: 560px) { .v4 .sp-row { grid-template-columns: 22px minmax(0, 1fr) auto; } .v4 .sp-row .bar-track { grid-column: 2 / -1; grid-row: 2; } .v4 .sp-row .buy { grid-row: 3; } }

/* neighbourhood map */
.v4 .mapcard { position: relative; height: 420px; border-radius: 18px; overflow: hidden; border: 1px solid var(--rule); }
@media (max-width: 640px) { .v4 .mapcard { height: 380px; } }
.v4 .mapcard .mapel { position: absolute; inset: 0; }
.v4 .pin { transform: translate(-50%, -100%); display: flex; flex-direction: column; align-items: center; width: max-content; position: relative; }
.v4 .pin .hd { background: var(--c); color: #fff; font-weight: 700; font-size: 13px; padding: 6px 10px; border-radius: 12px; border: 2px solid #fff; box-shadow: 0 8px 16px -8px rgba(0,0,0,.6); display: flex; gap: 6px; align-items: center; white-space: nowrap;
  transition: transform 200ms cubic-bezier(0.23,1,0.32,1); }
.v4 .pin.light .hd { color: #1d1d1d; }
.v4 .pin .tl { width: 2px; height: 10px; background: var(--c); }
.v4 .pin .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--c); border: 2px solid #fff; margin-top: -1px; }
.v4 .pin .px { background: rgba(255,255,255,.95); color: #15201B; border-radius: 7px; padding: 1px 6px; font-size: 12px; }
.v4 .pin .md { position: absolute; top: -14px; right: -12px; font-size: 18px; filter: drop-shadow(0 2px 2px rgba(0,0,0,.3)); }
.v4 .pin.small .hd { padding: 4px 7px; font-size: 11px; }
.v4 .pin.nop .hd { background: rgba(255,255,255,.92); color: #7f8a84; border: 2px dashed #9aa59f; box-shadow: none; }
.v4 .pin.nop .tl, .v4 .pin.nop .dot { background: #9aa59f; }
.v4 .pin.sel .hd { transform: scale(1.15); }
.v4 .pin[data-drop] { animation: v4drop 360ms cubic-bezier(0.23,1,0.32,1) both; animation-delay: var(--d); }
@keyframes v4drop { from { opacity: 0; transform: translate(-50%, -100%) translateY(-14px); } to { opacity: 1; transform: translate(-50%, -100%); } }
.v4 .md.pop { animation: v4pop 220ms cubic-bezier(0.23,1,0.32,1); }
@keyframes v4pop { from { transform: scale(.7); } to { transform: scale(1); } }
.v4 .shopcard { position: absolute; z-index: 950; left: 12px; right: 12px; bottom: 12px; background: rgba(255,255,255,.94); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  border: 1px solid var(--line); border-radius: 16px; padding: 12px 14px; box-shadow: 0 18px 40px -18px rgba(0,0,0,.5); color: #15201B;
  transition: transform 240ms cubic-bezier(0.23,1,0.32,1), opacity 240ms cubic-bezier(0.23,1,0.32,1); }
.v4 .shopcard[data-state="closed"] { opacity: 0; transform: translateY(12px) scale(.98); pointer-events: none; transition-duration: 160ms; }
.v4 .shopcard .cb { font-weight: 800; font-size: 18px; display: flex; align-items: center; gap: 8px; } .v4 .shopcard .cb i { width: 12px; height: 12px; border-radius: 3px; background: var(--c); }
.v4 .shopcard .x { position: absolute; right: 6px; top: 6px; border: 0; background: none; width: 32px; height: 32px; font-size: 20px; color: #66726C; }
.v4 .shopcard .muted { color: #66726C; font-size: 13px; }
.v4 .shopcard .tt { margin-top: 6px; font-size: 14px; }
.v4 .shopcard a { display: inline-block; margin-top: 8px; background: #1D7449; color: #fff; text-decoration: none; padding: 7px 14px; border-radius: 999px; font-size: 14px; transition: transform 160ms cubic-bezier(0.23,1,0.32,1); }
.v4 .shopcard a:active { transform: scale(.97); }

/* theme switch */
.v4 .theme { display: inline-flex; border: 1px solid var(--rule); border-radius: 999px; padding: 3px; background: var(--paper); }
.v4 .theme button { border: 0; background: none; padding: 5px 10px; border-radius: 999px; font-size: 12px; color: #5F6B65; transition: background-color 160ms ease, color 160ms ease; }
.v4 .theme button[aria-pressed="true"] { background: #1B2420; color: #fff; }

/* saved lists: the receipt title opens a menu */
.v4 .listbtn { border: 0; background: none; padding: 2px 8px; border-radius: 8px; display: inline-flex; align-items: center; gap: 6px; color: var(--ink); transition: background-color 160ms ease, transform 160ms cubic-bezier(0.23,1,0.32,1); }
.v4 .listbtn:active { transform: scale(0.98); }
@media (hover: hover) and (pointer: fine) { .v4 .listbtn:hover { background: var(--leaf-soft); } }
.v4 .listbtn .chev { font-family: Rubik, sans-serif; font-size: 14px; color: var(--muted); transition: transform 200ms cubic-bezier(0.23,1,0.32,1); }
.v4 .listbtn[aria-expanded="true"] .chev { transform: rotate(180deg); }
.v4 .r-head { position: relative; }
.v4 .listmenu { position: absolute; z-index: 3500; left: 50%; top: 40px; width: min(320px, 92vw); transform: translateX(-50%); transform-origin: top center; text-align: left;
  background: #fff; color: var(--ink); border: 1px solid var(--rule); border-radius: 14px; box-shadow: 0 24px 50px -24px rgba(0,0,0,.45); padding: 6px; font-family: Rubik, sans-serif;
  animation: v4menu 160ms cubic-bezier(0.23,1,0.32,1) both; }
.v4 .listmenu[hidden] { display: none; }
@keyframes v4menu { from { opacity: 0; transform: translateX(-50%) scale(0.97) translateY(-4px); } }
.v4 .lm-it { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 10px; border: 0; background: none; padding: 9px 10px; border-radius: 9px; font-size: 15px; color: inherit; text-align: left; transition: background-color 160ms ease; }
@media (hover: hover) and (pointer: fine) { .v4 .lm-it:hover { background: var(--leaf-soft); } }
.v4 .lm-it[aria-current="true"] { font-weight: 600; }
.v4 .lm-it[aria-current="true"]::before { content: "✓"; color: var(--leaf); margin-right: -4px; }
.v4 .lm-it .nm { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.v4 .lm-it small { color: var(--muted); font-size: 12px; font-weight: 400; }
.v4 .lm-sep { height: 1px; background: var(--rule); margin: 6px 4px; }
.v4 .lm-act { width: 100%; text-align: left; border: 0; background: none; padding: 8px 10px; border-radius: 9px; font-size: 14px; color: inherit; transition: background-color 160ms ease; }
@media (hover: hover) and (pointer: fine) { .v4 .lm-act:hover { background: var(--leaf-soft); } }
.v4 .lm-act.danger { color: #B0442A; }
.v4 .lm-form { display: flex; gap: 6px; padding: 6px 4px; }
.v4 .lm-form input { flex: 1; min-width: 0; font-size: 16px; padding: 7px 10px; border: 1px solid var(--rule); border-radius: 8px; background: #fff; color: var(--ink); }
.v4 .lm-confirm { padding: 8px 10px; font-size: 14px; }
.v4 .lm-confirm .row { display: flex; gap: 6px; margin-top: 8px; }
.v4 .act.danger { background: #B0442A; border-color: #B0442A; color: #fff; }

/* introduction (first visit, and "How it works") */
.v4 .intro { position: fixed; inset: 0; z-index: 4000; display: grid; place-items: center; padding: 16px; background: rgba(10, 16, 13, .55); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);
  animation: v4fade 200ms ease both; }
@keyframes v4fade { from { opacity: 0; } }
.v4 .intro-card { width: min(440px, 100%); background: #fff; color: #1B2420; border-radius: 22px; box-shadow: 0 30px 80px -30px rgba(0,0,0,.6); overflow: hidden;
  animation: v4card 260ms cubic-bezier(0.23,1,0.32,1) both; }
@keyframes v4card { from { opacity: 0; transform: translateY(12px) scale(.98); } }
.v4 .intro-stage { background: #E4E8E5; background-image: radial-gradient(rgba(0,0,0,.04) 1px, transparent 1px); background-size: 6px 6px; height: 190px; display: grid; place-items: center; padding: 16px; overflow: hidden; }
.v4 .intro-stage > * { animation: v4step 280ms cubic-bezier(0.23,1,0.32,1) both; }
@keyframes v4step { from { opacity: 0; transform: translateY(8px); } }
.v4 .intro-body { padding: 18px 22px 20px; }
.v4 .intro-n { font-size: 12px; color: #66726C; font-weight: 500; }
.v4 .intro h3 { font-family: "Bricolage Grotesque", Rubik, sans-serif; font-weight: 800; font-size: 24px; letter-spacing: -.02em; margin: 4px 0 6px; }
.v4 .intro p { margin: 0; font-size: 15px; color: #3C4843; line-height: 1.5; }
.v4 .intro-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 18px; gap: 10px; }
.v4 .intro-dots { display: flex; gap: 6px; }
.v4 .intro-dots i { width: 7px; height: 7px; border-radius: 99px; background: #CBD3CE; transition: width 220ms cubic-bezier(0.23,1,0.32,1), background-color 220ms ease; }
.v4 .intro-dots i.on { width: 20px; background: #1D7449; }
.v4 .intro-skip { border: 0; background: none; color: #66726C; font-size: 14px; padding: 6px 4px; }
/* the little examples */
.v4 .ex-receipt { background: #fff; width: 250px; padding: 12px 14px; font-family: "IBM Plex Mono", monospace; font-size: 13px; box-shadow: 0 10px 20px -14px rgba(0,0,0,.5); }
.v4 .ex-receipt .in { border-bottom: 1.5px solid #1B2420; padding: 4px 0; color: #1B2420; }
.v4 .ex-receipt .in b { color: #1D7449; }
.v4 .ex-row { display: flex; justify-content: space-between; padding: 5px 0 0; font-family: Rubik, sans-serif; font-size: 14px; }
.v4 .ex-row span:last-child { color: #66726C; font-size: 13px; }
.v4 .ex-cards { display: flex; gap: 8px; }
.v4 .ex-card { width: 108px; border-radius: 12px; overflow: hidden; background: #fff; box-shadow: 0 10px 20px -14px rgba(0,0,0,.5); font-family: Rubik, sans-serif; }
.v4 .ex-card .b { background: var(--c); color: #fff; font-weight: 800; font-size: 13px; padding: 7px 9px; }
.v4 .ex-card .t { font-weight: 800; font-size: 18px; padding: 6px 9px 8px; font-family: "Bricolage Grotesque", Rubik, sans-serif; }
.v4 .ex-card.lead { outline: 2px solid #F2B705; }
.v4 .ex-split { background: #fff; border-radius: 14px; width: 280px; padding: 10px 12px; box-shadow: 0 10px 20px -14px rgba(0,0,0,.5); font-family: Rubik, sans-serif; font-size: 13px; }
.v4 .ex-split .r { display: grid; grid-template-columns: 70px 1fr 44px; gap: 8px; align-items: center; padding: 5px 0; }
.v4 .ex-split .bar { height: 8px; border-radius: 99px; background: var(--c); transform-origin: left; animation: v4bar 600ms cubic-bezier(0.77,0,0.175,1) both 120ms; }
@keyframes v4bar { from { transform: scaleX(0); } }
.v4 .ex-map { position: relative; width: 260px; height: 150px; border-radius: 14px; overflow: hidden; background: #DDE6DF; box-shadow: 0 10px 20px -14px rgba(0,0,0,.5);
  background-image: linear-gradient(90deg, rgba(255,255,255,.7) 2px, transparent 2px), linear-gradient(rgba(255,255,255,.7) 2px, transparent 2px); background-size: 38px 38px; }
.v4 .ex-map .ring { position: absolute; left: 50%; top: 50%; width: 120px; height: 120px; margin: -60px; border-radius: 50%; border: 2px solid #1D7449; background: rgba(29,116,73,.08); }
.v4 .ex-map .home { position: absolute; left: 50%; top: 50%; width: 24px; height: 24px; margin: -12px; border-radius: 7px; background: #1B2420; color: #fff; display: grid; place-items: center; font-size: 13px; }
.v4 .ex-map .pin { position: absolute; transform: none; background: var(--c); color: #fff; font-family: Rubik, sans-serif; font-size: 11px; font-weight: 700; padding: 3px 7px; border-radius: 8px; border: 2px solid #fff; }
.v4 .ex-save { display: grid; gap: 8px; font-family: Rubik, sans-serif; font-size: 14px; }
.v4 .ex-save .chip { background: #fff; border-radius: 12px; padding: 9px 12px; box-shadow: 0 10px 20px -14px rgba(0,0,0,.5); display: flex; justify-content: space-between; gap: 18px; width: 240px; }
.v4 .ex-save .chip small { color: #66726C; }
@media (prefers-reduced-motion: reduce) { .v4 .intro, .v4 .intro-card, .v4 .intro-stage > *, .v4 .ex-split .bar { animation: none; } }

/* actions, tools, toast */
.v4 .acts { display: flex; gap: 6px; }
.v4 .act { border: 1px solid var(--rule); background: var(--paper); color: var(--ink); border-radius: 999px; padding: 6px 12px; font-size: 13px; text-decoration: none; display: inline-flex; align-items: center;
  transition: transform 160ms cubic-bezier(0.23,1,0.32,1), border-color 160ms ease; }
.v4 .act.primary { background: var(--leaf); border-color: var(--leaf); color: #fff; }
.v4 .act:active { transform: scale(0.97); } .v4 .act:disabled { opacity: .55; }
@media (hover: hover) and (pointer: fine) { .v4 .act:hover { border-color: var(--ink); } }
.v4 .extras { display: grid; gap: 10px; }
.v4 details.tool { background: var(--card); border: 1px solid var(--line); border-radius: 14px; color: var(--ink); }
.v4 details.tool > summary { list-style: none; cursor: pointer; padding: 13px 16px; display: flex; justify-content: space-between; align-items: center; font-weight: 500; font-size: 15px; }
.v4 details.tool > summary::-webkit-details-marker { display: none; }
.v4 details.tool > summary::after { content: "+"; font-size: 20px; color: var(--muted); transition: transform 200ms cubic-bezier(0.23,1,0.32,1); }
.v4 details.tool[open] > summary::after { transform: rotate(45deg); }
.v4 .tool-body { padding: 0 16px 16px; font-size: 14px; }
.v4 .tool-body .muted { color: var(--muted); }
.v4 .tr-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 10px; }
@media (max-width: 560px) { .v4 .tr-row { grid-template-columns: minmax(0, 1fr); } }
.v4 .trIn, .v4 .trOut { width: 100%; min-height: 80px; padding: 10px 12px; font: inherit; font-size: 16px; border-radius: 10px; border: 1px solid var(--line); background: transparent; color: inherit; resize: vertical; white-space: pre-wrap; }
.v4 .trOut .from { display: block; font-size: 12px; color: var(--muted); margin-bottom: 4px; }
.v4 .tr-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
.v4 .steps { margin: 6px 0 10px; padding-inline-start: 20px; } .v4 .steps li { margin: 3px 0; }
.v4 .toast { position: fixed; left: 50%; bottom: calc(24px + env(safe-area-inset-bottom)); transform: translateX(-50%) translateY(16px); opacity: 0; background: #1B2420; color: #fff; padding: 10px 16px; border-radius: 999px; font-size: 14px; z-index: 3000; pointer-events: none;
  transition: opacity 200ms cubic-bezier(0.23,1,0.32,1), transform 200ms cubic-bezier(0.23,1,0.32,1); }
.v4 .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

@media (prefers-reduced-motion: reduce) { .v4 .listmenu { animation: none; } }
`;
  // Dark rules, applied when the phone is in dark mode (Auto) or when the switch says Dark; Light always wins.
  const DARK = `
  .v4 { --counter: #121815; --card: #18211C; --line: #26312B; }
  .v4 .side { color: #E6ECE8; } .v4 .sub, .v4 .chk, .v4 .waiting { color: #9DAAA3; }
  .v4 .split { --board: #1A221E; --track: #26312B; --ink: #E6ECE8; --muted: #9DAAA3; --line: #2A3630; --counter: #26312B; --leaf-soft: rgba(71,196,134,.12); }
  .v4 .sc { color: #E6ECE8; } .v4 .sc .note, .v4 .sc .tot .w { color: #9DAAA3; }
  .v4 .act:not(.primary) { background: #1A221E; border-color: #2A3630; color: #E6ECE8; }
  .v4 details.tool { color: #E6ECE8; } .v4 .tool-body .muted, .v4 .trOut .from { color: #9DAAA3; }
  .v4 .seg { background: #1A221E; border-color: #2A3630; } .v4 .seg button { color: #9DAAA3; } .v4 .seg button[aria-pressed="true"] { background: #E6ECE8; color: #121815; }
  .v4 .mapcard, .v4 .waiting { border-color: #2A3630; }
  .v4 .theme { background: #1A221E; border-color: #2A3630; } .v4 .theme button { color: #9DAAA3; } .v4 .theme button[aria-pressed="true"] { background: #E6ECE8; color: #121815; }
`;
  const THEMED_CSS = () => CSS
    + `@media (prefers-color-scheme: dark) {${DARK.replaceAll(".v4", 'html:not([data-theme="light"]) .v4')}}\n`
    + DARK.replaceAll(".v4", 'html[data-theme="dark"] .v4');
  const CSS2 = `
@media (prefers-reduced-motion: reduce) { .v4 .receipt[data-enter], .v4 .ln[data-new], .v4 .ln.strike::after, .v4 .sc[data-deal], .v4 .pin[data-drop], .v4 .md.pop, .v4 .chooser { animation: none; } .v4 .sc, .v4 .pin .hd { transition: none; } }
`;
  let style, root, cmp, mapc, off, sel = null, dropped = false, lastPodium = "";

  // ---- receipt (list only)
  function renderLines(addedId) {
    const box = $(".lines", root);
    $(".r-title", root).textContent = curList().name;
    $(".count", root).textContent = S.list.reduce((a, l) => a + l.qty, 0);
    if (!S.list.length) { box.innerHTML = `<li class="empty">Your list is empty. Type what you need above, in English or Hebrew.</li>`; return; }
    box.innerHTML = S.list.map(l => {
      const t = lineTitle(l); const id = lineId(l);
      const en = t.en || (l.k ? "" : t.he); const he = t.he && t.he !== en ? t.he : "";
      return `<li class="ln" data-id="${esc(id)}" ${id === addedId ? "data-new" : ""}>
        <span class="q">${l.qty}×</span>
        <span><span class="nm">${esc(en || he)}</span>${en && he ? `<bdi class="he" dir="rtl" lang="he">${esc(he)}</bdi>` : ""}${l.k ? `<span class="exact">this exact product${sizeText(S.byKey.get(l.k) || {}) ? " · " + esc(sizeText(S.byKey.get(l.k))) : ""}</span>` : ""}
          ${l.alts ? `<button class="pickbtn" data-a="choose" aria-expanded="${chooserOpen === id}">${chooserOpen === id ? "Keep it general" : "Any brand or size · choose exact"}</button>` : ""}</span>
        <span class="tools"><button class="tb" data-a="dec" aria-label="One less">−</button><button class="tb" data-a="inc" aria-label="One more">+</button><button class="tb" data-a="del" aria-label="Remove">×</button></span>
        ${l.alts && chooserOpen === id ? chooserHTML(l) : ""}
      </li>`;
    }).join("");
  }

  // ---- introduction: five steps, shown on the first visit and from "How it works"
  const INTRO = [
    { h: "Write your list", p: "Type what you need in English or Hebrew. \"Milk\" means any milk; tap \"choose exact\" or the chips (French, 3%, 1 L…) when you want something specific.",
      ex: `<div class="ex-receipt"><div class="in"><b>+</b> french butter</div><div class="ex-row"><span>milk · חלב</span><span>any</span></div><div class="ex-row"><span>חמאה צרפתית</span><span>exact</span></div></div>` },
    { h: "See who's cheapest", p: "The three cheapest shops for your whole list within a 10 minute walk, with what each one is missing. They re-rank as you add things.",
      ex: `<div class="ex-cards"><div class="ex-card lead" style="--c:#8C1D40"><div class="b">Tiv Taam 👑</div><div class="t">₪41</div></div><div class="ex-card" style="--c:#2E6FD8"><div class="b">Carrefour</div><div class="t">₪50</div></div><div class="ex-card" style="--c:#F29F05"><div class="b">AM:PM</div><div class="t">₪54</div></div></div>` },
    { h: "Split it to save more", p: "Open \"Split the shop\" to see where each item is cheapest and what it saves to visit two or three shops.",
      ex: `<div class="ex-split"><div class="r"><b>Carrefour</b><span class="bar" style="--c:#2E6FD8"></span><span>₪18</span></div><div class="r"><b>Be Pharm</b><span class="bar" style="--c:#00A0B0;width:55%"></span><span>₪10</span></div><div class="r"><b>Tiv Taam</b><span class="bar" style="--c:#8C1D40;width:38%"></span><span>₪7</span></div></div>` },
    { h: "Walk there", p: "The map shows every shop within your walk. Tap a card or a pin for the route, the total there, and walking directions. Grey pins don't publish prices.",
      ex: `<div class="ex-map"><div class="ring"></div><div class="home">⌂</div><span class="pin" style="--c:#8C1D40;left:58px;top:40px">Tiv Taam ₪41</span><span class="pin" style="--c:#2E6FD8;left:150px;top:92px">C</span><span class="pin" style="--c:#F29F05;left:170px;top:30px">am:pm</span></div>` },
    { h: "Keep your lists", p: "Tap the list's name to start a new one, rename or delete it. \"Share list\" sends it as a link, and you can add this app to your home screen.",
      ex: `<div class="ex-save"><div class="chip"><b>✓ Shopping list</b><small>6 items</small></div><div class="chip"><span>Shabbat dinner</span><small>12 items</small></div><div class="chip"><span>+ New list</span><small></small></div></div>` },
  ];
  let introStep = 0;
  function introSeen() { try { return localStorage.getItem("tlvg-intro-seen") === "1"; } catch (e) { return true; } }
  function showIntro(step) {
    introStep = step || 0;
    let el = $(".intro", root);
    if (!el) { root.insertAdjacentHTML("beforeend", `<div class="intro" role="dialog" aria-modal="true" aria-labelledby="introH"><div class="intro-card"><div class="intro-stage"></div><div class="intro-body"></div></div></div>`); el = $(".intro", root); }
    const s = INTRO[introStep], last = introStep === INTRO.length - 1;
    $(".intro-stage", el).innerHTML = s.ex;
    $(".intro-body", el).innerHTML = `<div class="intro-n">${introStep + 1} of ${INTRO.length}</div><h3 id="introH">${esc(s.h)}</h3><p>${esc(s.p)}</p>
      <div class="intro-foot"><div class="intro-dots">${INTRO.map((_, i) => `<i class="${i === introStep ? "on" : ""}"></i>`).join("")}</div>
        <div style="display:flex;gap:6px;align-items:center">${last ? "" : `<button class="intro-skip" data-intro="done">Skip</button>`}${introStep ? `<button class="act" data-intro="back">Back</button>` : ""}
        <button class="act primary" data-intro="${last ? "done" : "next"}">${last ? "Start my list" : "Next"}</button></div></div>`;
    $('[data-intro="' + (last ? "done" : "next") + '"]', el).focus();
  }
  function closeIntro() { try { localStorage.setItem("tlvg-intro-seen", "1"); } catch (e) {} const el = $(".intro", root); el && el.remove(); cmp && cmp.input.focus(); }

  // ---- colour theme: Auto follows the phone; Light/Dark are remembered on this device
  function themeNow() { try { const t = localStorage.getItem("tlvg-theme"); return t === "light" || t === "dark" ? t : "auto"; } catch (e) { return "auto"; } }
  function setTheme(t) {
    try { t === "auto" ? localStorage.removeItem("tlvg-theme") : localStorage.setItem("tlvg-theme", t); } catch (e) {}
    if (t === "auto") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
    const dark = t === "dark" || (t === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.querySelectorAll('meta[name="theme-color"]').forEach(m => { m.setAttribute("content", dark ? "#121815" : "#E4E8E5"); m.removeAttribute("media"); });
    $$(".theme button", root).forEach(b => b.setAttribute("aria-pressed", b.dataset.themeSet === t));
  }

  // ---- saved lists menu (opens from the receipt title)
  let menuMode = null;   // null | "new" | "rename" | "delete"
  function renderMenu() {
    const m = $(".listmenu", root); const cur = curList();
    const count = l => l.items.reduce((a, x) => a + x.qty, 0);
    let html = S.store.lists.map(l => `<button class="lm-it" data-list="${esc(l.id)}" aria-current="${l.id === cur.id}"><span class="nm">${esc(l.name)}</span><small>${count(l)} item${count(l) === 1 ? "" : "s"}</small></button>`).join("");
    html += `<div class="lm-sep"></div>`;
    if (menuMode === "new" || menuMode === "rename") {
      html += `<form class="lm-form" data-mode="${menuMode}"><input maxlength="40" placeholder="${menuMode === "new" ? "Name, e.g. Shabbat dinner" : "List name"}" value="${menuMode === "rename" ? esc(cur.name) : ""}" aria-label="List name">
        <button class="act primary" type="submit">${menuMode === "new" ? "Create" : "Save"}</button></form>`;
    } else if (menuMode === "delete") {
      html += `<div class="lm-confirm">Delete <b>${esc(cur.name)}</b> and its ${count(cur)} item${count(cur) === 1 ? "" : "s"}? This can't be undone.
        <div class="row"><button class="act danger" data-lm="delete-yes">Delete list</button><button class="act" data-lm="cancel">Keep it</button></div></div>`;
    } else {
      html += `<button class="lm-act" data-lm="new">+ New list</button><button class="lm-act" data-lm="rename">Rename "${esc(cur.name)}"</button>
        <button class="lm-act danger" data-lm="delete">Delete "${esc(cur.name)}"</button>`;
    }
    m.innerHTML = html;
    const inp = $(".lm-form input", m); if (inp) { inp.focus(); inp.select(); }
  }
  function openMenu(open) {
    const m = $(".listmenu", root), b = $(".listbtn", root);
    if (open) { menuMode = null; renderMenu(); m.hidden = false; } else m.hidden = true;
    b.setAttribute("aria-expanded", open);
  }

  // ---- choose the exact product for a general item (all its matches, most widely stocked first)
  let chooserOpen = null;
  function chooserHTML(l) {
    const c = termCandidates(l).slice(0, 15);
    if (!c.length) return `<div class="chooser"><p class="ch-empty">Nothing matching is sold within your walk.</p></div>`;
    return `<div class="chooser"><p class="ch-head">Pick the one you want</p>${c.map(m => { const g = glossHe(m.it.n); const sz = sizeText(m.it);
      return `<button class="ch-it" data-k="${esc(m.it.k)}"><bdi dir="rtl" lang="he" class="ch-he">${esc(m.it.n)}</bdi>
        ${g.known ? `<span class="ch-en">${esc(g.text)}</span>` : ""}<span class="ch-meta">${sz ? esc(sz) + " · " : ""}${m.n} shop${m.n === 1 ? "" : "s"}</span></button>`; }).join("")}</div>`;
  }
  function pinExact(id, k) {
    const l = S.list.find(x => lineId(x) === id); const it = S.byKey.get(k); if (!l || !it) return;
    const dup = S.list.find(x => x.k === k);
    if (dup && dup !== l) { dup.qty += l.qty; S.list = S.list.filter(x => x !== l); }
    else { const qty = l.qty; Object.keys(l).forEach(key => delete l[key]); Object.assign(l, { k, n: it.n, qty }); }
    chooserOpen = null; saveList(); emit({ added: k });
  }

  // ---- race: top 3 shop cards
  function renderPodium() {
    const box = $(".podium", root); const lines = pricedLines();
    if (!lines.length) { box.innerHTML = `<div class="waiting">Build your list on the receipt, then the shops race for it here.</div>`; $(".split", root).innerHTML = ""; lastPodium = ""; return; }
    const top = baskets().slice(0, 3);
    const key = top.map(r => r.s.id).join(",");
    const before = flipCapture($$(".sc", box));
    const prev = new Map($$(".sc", box).map(el => [el.dataset.key, +(($(".v", el) || {}).dataset || {}).v || 0]));
    const deal = !REDUCED && lastPodium === "";
    box.innerHTML = top.map((r, i) => { const s = r.s; const known = prev.has(String(s.id));
      return `<article class="sc${bLight(s) ? " light" : ""}${i === 0 ? " lead" : ""}${sel === s.id ? " sel" : ""}" data-key="${s.id}" data-sid="${s.id}"
          ${(deal || !known) && !REDUCED ? ` data-deal style="--d:${i * 50}ms;--c:${bColor(s)}"` : ` style="--c:${bColor(s)}"`}>
        ${i === 0 ? '<span class="crown" aria-hidden="true">👑</span>' : ""}
        <div class="band"><div><div class="brand">${esc(brandOf(s))}</div><div class="loc">${locHTML(s)}</div></div><span class="num">${i + 1}</span></div>
        <div class="bd"><div class="tot"><span class="v" data-v="${prev.get(String(s.id)) || 0}">₪0</span><span class="w">${Math.round(s.walk)} min walk</span></div>
          <div class="dots" aria-label="${r.found} of ${lines.length} items">${lines.map(l => `<i class="${r.missing.includes(l) ? "" : "on"}"></i>`).join("")}</div>
          ${r.missing.length ? `<div class="miss">Missing ${r.missing.map(m => esc(lineTitle(m).en || lineTitle(m).he)).join(", ")}</div>` : r.saved > 0.005 ? `<div class="note">Has everything · deals save ${ils(r.saved)}</div>` : `<div class="note">Has everything</div>`}
          ${s.stale_from ? `<div class="note">Prices from ${new Date(s.stale_from).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</div>` : ""}
        </div></article>`; }).join("");
    top.forEach(r => { const el = $(`.sc[data-key="${r.s.id}"] .v`, box); el && tween(el, r.total); });
    flipPlay($$(".sc", box), before, { duration: 300 });
    renderSplit(top[0]);
    lastPodium = key;
  }

  // ---- split the shop: a closed toggle; opening it shows which shop to buy each item at (board style, like Receipt)
  let splitOpen = false;
  function splitGroups() {
    const groups = new Map(); const nowhere = []; let total = 0;
    for (const l of pricedLines()) {
      const b = bestFor(l); if (!b) { nowhere.push(l); continue; }
      total += b.r.o.total;
      const g = groups.get(b.s.id) || { s: b.s, sub: 0, items: [] }; g.sub += b.r.o.total; g.items.push({ l, r: b.r }); groups.set(b.s.id, g);
    }
    return { total, nowhere, groups: [...groups.values()].sort((a, b) => b.sub - a.sub || a.s.walk - b.s.walk) };
  }
  function renderSplit(w, animateOpen) {
    const box = $(".split", root);
    const sp = w ? splitGroups() : null;
    if (!w || !sp || !sp.groups.length) { box.innerHTML = ""; return; }
    // always there once the list has prices; closed until clicked
    const save = Math.max(0, w.total - sp.total), max = Math.max(...sp.groups.map(g => g.sub));
    const worth = sp.groups.length > 1 && save >= 0.5;
    box.innerHTML = `<button class="split-toggle" aria-expanded="${splitOpen}" aria-controls="splitPanel">
        <span>${worth ? `<b>Split the shop</b> across ${sp.groups.length} shops: <b>${ils(sp.total)}</b> <span class="save">save ${ils(save)}</span>`
          : `<b>Split the shop</b>: no saving, ${esc(brandOf(sp.groups[0].s))} is already cheapest${sp.groups.length > 1 ? " overall" : " for everything"}`}</span><span class="chev" aria-hidden="true">▾</span></button>
      <div class="split-panel" id="splitPanel" ${splitOpen ? "" : "hidden"}>
        ${sp.groups.map((g, i) => `<div class="sp-row" data-sid="${g.s.id}">
          <span class="pos">${i + 1}</span>
          <span class="who"><b>${esc(brandOf(g.s))}</b><span>${locHTML(g.s)} · ${Math.round(g.s.walk)} min</span></span>
          <span class="bar-track"><span class="bar" data-to="${(g.sub / max).toFixed(4)}" style="--c:${bColor(g.s)};transform:scaleX(${animateOpen ? 0 : (g.sub / max).toFixed(4)})"></span></span>
          <span class="amt">${ils(g.sub)}<small>${g.items.length} item${g.items.length === 1 ? "" : "s"}</small></span>
          <span class="buy">${g.items.map(({ l, r }) => `<span class="bi">${esc(lineTitle(l).en || lineTitle(l).he)}${l.qty > 1 ? ` ×${l.qty}` : ""} <em>${ils(r.o.total)}</em></span>`).join("")}</span>
        </div>`).join("")}
        <div class="sp-foot"><span>${worth ? `${sp.groups.length} stops instead of 1 · ${ils(save)} less than ${esc(brandOf(w.s))} alone` : `Best price for each item; one stop at ${esc(brandOf(w.s))} costs ${ils(w.total)}`}</span><b>${ils(sp.total)}</b></div>
        ${sp.nowhere.length ? `<div class="sp-none">Not sold within your walk: ${sp.nowhere.map(l => esc(lineTitle(l).en || lineTitle(l).he)).join(", ")}</div>` : ""}
      </div>`;
    if (animateOpen && !REDUCED) {
      const panel = $(".split-panel", box);
      panel.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: EASE_OUT });
      $$(".sp-row", panel).forEach((r, i) => r.animate([{ opacity: 0, transform: "translateY(-4px)" }, { opacity: 1, transform: "none" }], { duration: 220, delay: 40 * i, easing: EASE_OUT, fill: "backwards" }));
      requestAnimationFrame(() => requestAnimationFrame(() => $$(".bar", panel).forEach(b => { b.style.transform = `scaleX(${b.dataset.to})`; })));
      setTimeout(() => $$(".bar", panel).forEach(b => { b.style.transform = `scaleX(${b.dataset.to})`; }), 60);
    } else if (animateOpen) $$(".bar", box).forEach(b => { b.style.transform = `scaleX(${b.dataset.to})`; });
  }

  // ---- neighbourhood map
  function pinFor(s, rank, total) {
    const big = hasPrices(s) && rank >= 0 && rank < 3;
    const md = big ? `<span class="md">${["🥇", "🥈", "🥉"][rank]}</span>` : "";
    const label = big || sel === s.id ? esc(brandOf(s)) : esc(bShort(s));
    const px = total != null && (big || sel === s.id) ? `<span class="px">${ils(total)}</span>` : "";
    return `<div class="pin${big || sel === s.id ? "" : " small"}${bLight(s) ? " light" : ""}${hasPrices(s) ? "" : " nop"}${sel === s.id ? " sel" : ""}"${dropped ? "" : " data-drop"} style="--c:${bColor(s)};--d:${Math.round(Math.min(900, s.walk * 45))}ms"><div class="hd">${label}${px}</div><div class="tl"></div><div class="dot"></div>${md}</div>`;
  }
  function renderShopCard() {
    const c = $(".shopcard", root);
    if (sel == null) { c.dataset.state = "closed"; return; }
    const s = S.stores[sel]; const lines = pricedLines(); const b = hasPrices(s) && lines.length ? baskets().find(r => r.s.id === sel) : null;
    c.innerHTML = `<button class="x" aria-label="Close">×</button><div class="cb" style="--c:${bColor(s)}"><i></i>${esc(brandOf(s))}</div><div class="muted">${locHTML(s)} · about ${Math.round(s.walk)} min walk${s.stale_from ? ` · prices from ${new Date(s.stale_from).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}` : ""}</div>
      <div class="tt">${!hasPrices(s) ? `<span class="muted">${esc(noPriceWhy(s))}</span>` : b ? `<b>${ils(b.total)}</b> for ${b.found} of ${lines.length}${b.missing.length ? ` · missing ${b.missing.map(m => esc(lineTitle(m).en || lineTitle(m).he)).join(", ")}` : ""}` : lines.length ? "Has nothing from your list" : `${s.n_items.toLocaleString()} products · ${s.n_promos || 0} deals today`}</div>
      <a href="${directionsURL(s)}" target="_blank" rel="noopener">Walking directions</a>`;
    c.dataset.state = "open";
  }
  function popMedals(before) {
    if (REDUCED) return;
    const now = baskets().slice(0, 3).map(r => r.s.id).join(",");
    if (now !== before) $$(".v4 .md").forEach(m => m.classList.add("pop"));
  }

  function select(id) { sel = id; S.sel = id; $$(".sc", root).forEach(el => el.classList.toggle("sel", +el.dataset.sid === id)); mapc && mapc.select(id); renderShopCard(); }
  function all(what) {
    const before = lastPodium;
    renderLines(what && what.added); renderPodium(); mapc && mapc.render(); renderShopCard();
    if (what && (what.added || what.qty || what.removed)) popMedals(before);
  }

  // ---- tools under the map: translate, save to phone
  function renderTr() {
    const t = $(".trIn", root).value.trim(); const out = $(".trOut", root); const g = $(".trGoogle", root), mf = $(".trMorfix", root);
    if (!t) { out.innerHTML = ""; mf.hidden = true; return; }
    const he = isHeb(t); const r = he ? glossHe(t) : glossEn(t);
    out.dir = he ? "ltr" : "rtl";
    out.innerHTML = `<span class="from" dir="ltr">${r.known} of ${r.total} words from the glossary${r.known < r.total ? ", try Google for the rest" : ""}</span>${esc(r.text)}`;
    g.href = `https://translate.google.com/?sl=${he ? "iw" : "en"}&tl=${he ? "en" : "iw"}&op=translate&text=${encodeURIComponent(t)}`;
    mf.hidden = t.split(/\s+/).length > 2; mf.href = "https://www.morfix.co.il/" + encodeURIComponent(t);
  }
  let deferredInstall = null;
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; root && renderSave(); });
  function renderSave() {
    const ua = navigator.userAgent; const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const android = /Android/.test(ua); const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    const iPhone = `<b>iPhone or iPad (Safari)</b><ol class="steps"><li>Tap the Share button (square with an arrow).</li><li>Tap <b>Add to Home Screen</b>, then <b>Add</b>.</li></ol>`;
    const andr = `<b>Android (Chrome)</b><ol class="steps"><li>Tap the ⋮ menu.</li><li>Tap <b>Add to Home screen</b> or <b>Install app</b>.</li></ol>`;
    const desk = `<b>Computer</b><ol class="steps"><li><b>Chrome or Edge:</b> the install icon at the right end of the address bar.</li><li><b>Safari on Mac:</b> File → <b>Add to Dock</b>.</li></ol>`;
    let html = standalone ? `<p>It's saved on this device. Prices refresh every morning.</p>` : `<p class="muted">Prices refresh every morning. The list stays on this device; <b>Share list</b> sends it to someone.</p>`;
    html += ios ? iPhone + `<details><summary class="muted">Other devices</summary>${andr}${desk}</details>`
          : android ? andr + `<details><summary class="muted">Other devices</summary>${iPhone}${desk}</details>`
          : desk + `<details><summary class="muted">Phones</summary>${iPhone}${andr}</details>`;
    if (deferredInstall) html = `<p><button class="act primary installBtn">Install on this device</button></p>` + html;
    $(".saveBody", root).innerHTML = html;
    const ib = $(".installBtn", root); if (ib) ib.onclick = async () => { deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; renderSave(); };
  }
  function toast(msg) { const t = $(".toast", root); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1900); }
  async function shareList() {
    if (!S.list.length) { toast("Your list is empty"); return; }
    const code = encodeList(S.list);
    const base = LOCAL ? (window.PUBLIC_URL || location.origin + "/") : location.origin + location.pathname;
    const url = base + "#list=" + code + "&name=" + encodeURIComponent(curList().name);
    try { if (navigator.share) { await navigator.share({ title: "Shopping list", url }); return; } await navigator.clipboard.writeText(url); toast("Link copied. Paste it in WhatsApp."); }
    catch (e) { if (e && e.name !== "AbortError") prompt("Copy this link:", url); }
  }
  async function refresh(btn) {
    btn.disabled = true; btn.textContent = "Refreshing…";
    await fetch("/api/refresh", { method: "POST" });
    const poll = setInterval(async () => {
      const st = await (await fetch("/api/refresh")).json(); if (st.running) return; clearInterval(poll);
      if (st.error) toast("Refresh failed"); else { await loadAll(); emit({}); toast("Prices updated"); }
      btn.disabled = false; btn.textContent = "Refresh prices";
    }, 4000);
  }

  window.App = {
    mount(stage) {
      style = document.createElement("style"); style.textContent = THEMED_CSS() + CSS2; document.head.appendChild(style);
      const d = new Date(S.generated);
      stage.innerHTML = `<div class="v4"><div class="layout">
        <div class="printer"><div class="slot" aria-hidden="true"></div>
          <div class="receipt" data-enter>
            <div class="r-head"><button class="listbtn" aria-haspopup="true" aria-expanded="false" aria-controls="listMenu" title="Your saved lists"><span class="r-title"></span><span class="chev" aria-hidden="true">▾</span></button>
              <div class="listmenu" id="listMenu" hidden></div>
              <div class="r-meta">${d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })} · English or עברית</div></div>
            <hr class="dash">
            <div class="cmpwrap"></div>
            <div class="ideas">${["milk", "eggs", "bread", "tomatoes", "cottage cheese", "coffee", "bananas"].map(x => `<button class="idea" data-add="${x}">+ ${x}</button>`).join("")}</div>
            <hr class="dash"><ul class="lines"></ul><hr class="dash">
            <div class="r-foot"><span>Items</span><span class="count">0</span><span class="muted">Prices compared at every shop within your walk</span></div>
            <div class="r-small">Prices from the chains' official price files, ${d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</div>
          </div></div>
        <div class="side">
          <div class="side-head"><div><h2>Who's cheapest for your list?</h2><p class="sub">The top three shops within your walk, re-ranked every time the list changes.</p></div>
            <div style="display:grid;gap:8px;justify-items:end">
              <div class="seg" role="group" aria-label="Walking distance"><button data-w="10" aria-pressed="${S.walk === 10}">10 min walk</button><button data-w="14" aria-pressed="${S.walk === 14}">14 min</button></div>
              <div class="theme" role="group" aria-label="Colour theme">${["auto", "light", "dark"].map(t => `<button data-theme-set="${t}" aria-pressed="${themeNow() === t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join("")}</div>
              <label class="chk"><input type="checkbox" class="club" ${S.club ? "checked" : ""}> Club and card deals</label>
              <div class="acts"><button class="act howBtn">How it works</button><button class="act shareBtn">Share list</button>${LOCAL ? `<button class="act refreshBtn">Refresh prices</button>` : ""}</div></div></div>
          <div class="podium"></div>
          <div class="split"></div>
          <div class="mapcard"><div class="mapel"></div><div class="shopcard" data-state="closed"></div></div>
          <div class="extras">
            <details class="tool"><summary>Translate a word</summary><div class="tool-body">
              <div class="tr-row"><textarea class="trIn" placeholder="English or Hebrew" aria-label="Text to translate"></textarea><div class="trOut" aria-live="polite"></div></div>
              <div class="tr-actions"><button class="act primary trAdd">Add to list</button>
                <a class="act trGoogle" target="_blank" rel="noopener" href="https://translate.google.com/?sl=en&tl=iw">Google Translate</a>
                <a class="act trMorfix" target="_blank" rel="noopener" href="https://www.morfix.co.il/" hidden>Morfix</a></div></div></details>
            <details class="tool"><summary>Save it on your phone or computer</summary><div class="tool-body saveBody"></div></details>
          </div>
        </div></div></div>`;
      root = $(".v4", stage); dropped = false; lastPodium = "";
      cmp = composer($(".cmpwrap", root), { placeholder: "Add an item: milk, עגבניות…" });
      mapc = makeMap($(".mapel", root), { onSelect: select, pinFor });
      off = onChange(all); all({});
      setTimeout(() => { dropped = true; }, 1300);
      root.insertAdjacentHTML("beforeend", `<div class="toast" role="status"></div>`);
      renderSave();
      // introduction
      root.addEventListener("click", e => {
        if (e.target.closest(".howBtn")) { showIntro(0); return; }
        const b = e.target.closest("[data-intro]"); if (!b) return;
        const a = b.dataset.intro;
        if (a === "next") showIntro(introStep + 1); else if (a === "back") showIntro(introStep - 1); else closeIntro();
      });
      root.addEventListener("keydown", e => {
        if (!$(".intro", root)) return;
        if (e.key === "Escape") closeIntro();
        else if (e.key === "ArrowRight" && introStep < INTRO.length - 1) showIntro(introStep + 1);
        else if (e.key === "ArrowLeft" && introStep > 0) showIntro(introStep - 1);
      });
      if (!introSeen()) setTimeout(() => showIntro(0), 600);
      // theme + saved lists
      root.addEventListener("click", e => {
        const th = e.target.closest("[data-theme-set]"); if (th) { setTheme(th.dataset.themeSet); return; }
        if (e.target.closest(".listbtn")) { openMenu($(".listmenu", root).hidden); return; }
        const li = e.target.closest(".lm-it"); if (li) { switchList(li.dataset.list); openMenu(false); toast(`Switched to ${curList().name}`); return; }
        const act = e.target.closest("[data-lm]");
        if (act) {
          const a = act.dataset.lm;
          if (a === "new" || a === "rename" || a === "delete") { menuMode = a; renderMenu(); }
          else if (a === "cancel") { menuMode = null; renderMenu(); }
          else if (a === "delete-yes") { const name = curList().name; deleteList(S.store.current); openMenu(false); toast(`Deleted ${name}`); }
          return;
        }
        if (!e.target.closest(".listmenu")) openMenu(false);
      }, true);
      root.addEventListener("submit", e => {
        const f = e.target.closest(".lm-form"); if (!f) return; e.preventDefault();
        const v = $("input", f).value.trim(); if (!v) return;
        if (f.dataset.mode === "new") { newList(v); toast(`Started ${curList().name}`); } else { renameList(S.store.current, v); toast("Renamed"); }
        openMenu(false); setTimeout(() => cmp && cmp.input.focus(), 0);
      });
      root.addEventListener("keydown", e => { if (e.key === "Escape" && !$(".listmenu", root).hidden) { openMenu(false); $(".listbtn", root).focus(); } });
      root.addEventListener("change", e => { if (e.target.matches(".club")) { S.club = e.target.checked; emit({}); } });
      root.addEventListener("input", e => { if (e.target.matches(".trIn")) renderTr(); });
      $(".shareBtn", root).addEventListener("click", shareList);
      const rb = $(".refreshBtn", root); if (rb) rb.addEventListener("click", () => refresh(rb));
      $(".trAdd", root).addEventListener("click", () => { const t = $(".trIn", root).value.trim(); if (!t) return; cmp.addText(t); $(".trIn", root).value = ""; renderTr(); toast("Added to your list"); });
      root.addEventListener("click", e => {
        const idea = e.target.closest("[data-add]"); if (idea) { cmp.addText(idea.dataset.add); return; }
        if (e.target.closest(".shopcard .x")) { select(null); return; }
        const tg = e.target.closest(".split-toggle"); if (tg) { splitOpen = !splitOpen; renderSplit(baskets()[0], splitOpen); return; }
        const sr = e.target.closest(".sp-row[data-sid]"); if (sr) { select(+sr.dataset.sid); $(".mapcard", root).scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "nearest" }); return; }
        const c = e.target.closest(".sc[data-sid]"); if (c) { select(+c.dataset.sid); return; }
        const w = e.target.closest(".seg button"); if (w) { S.walk = +w.dataset.w; $$(".seg button", root).forEach(b => b.setAttribute("aria-pressed", b === w)); emit({}); mapc && mapc.fit(); return; }
        const chIt = e.target.closest(".ch-it"); if (chIt) { pinExact(chIt.closest(".ln").dataset.id, chIt.dataset.k); return; }
        const ch = e.target.closest("[data-a=choose]"); if (ch) { const id = ch.closest(".ln").dataset.id; chooserOpen = chooserOpen === id ? null : id; renderLines(); return; }
        const t = e.target.closest(".tb"); if (!t) return;
        const ln = t.closest(".ln"); const id = ln.dataset.id;
        if (t.dataset.a === "inc") changeQty(id, 1);
        else if (t.dataset.a === "dec" && (S.list.find(l => lineId(l) === id) || {}).qty > 1) changeQty(id, -1);
        else { // the receipt voids the line: strike through, then it goes
          if (REDUCED) return removeLine(id);
          ln.classList.add("strike"); setTimeout(() => { ln.classList.add("out"); setTimeout(() => removeLine(id), 150); }, 180);
        }
      });
    },
    unmount() { off && off(); cmp && cmp.destroy(); mapc && mapc.destroy(); style && style.remove(); mapc = cmp = null; sel = null; S.sel = null; },
  };
})();
