// App Store screenshots for 1.0 (28 Dec 2026): ten dark slides, one for each big idea in the app, written to
// store/screenshots/6.9 in upload order at 1320 x 2868 (the 6.9" set, all an iPhone-only app needs). Each slide is a
// real iPhone simulator shot (./sources2, taken by .github/workflows/ios-screens.yml) in a phone frame under a big
// headline, a close-up of the moment that matters, and the glow of the game's own colour. No drop shadows (the
// owner's rule); emoji only ever come from the real screenshots.
//   node store/scripts/slides2.cjs            (CHROMIUM_PATH=/opt/pw-browsers/chromium if Playwright has no browser)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
process.chdir(__dirname);
const games = Object.fromEntries(require('./games-13.json').map((g) => [g.id, g]));
const W = 1320, H = 2868, SW = 1320, SH = 2868;
const src = (f) => `data:image/jpeg;base64,${fs.readFileSync(path.join('sources2', f)).toString('base64')}`;

// The phone: 1010 wide, its screen the shot's own shape.
const phone = (f, { x = 155, y = 700, tilt = 0 } = {}) => `<div class="phone" style="left:${x}px;top:${y}px;transform:rotate(${tilt}deg)">
 <div class="btn" style="left:-8px;top:420px;height:110px"></div><div class="btn" style="left:-8px;top:580px;height:180px"></div><div class="btn" style="right:-8px;top:620px;height:260px"></div>
 <div class="screen"><img src="${src(f)}"></div></div>`;
// A close-up: part of a shot (x, y, w, h in the shot's pixels) drawn at `scale`, in a rounded frame.
const zoom = (f, [cx, cy, cw, ch], { x, y, scale = 1.15, tilt = 0, ring = 'rgba(255,255,255,.22)' }) =>
  `<div class="zoom" style="left:${x}px;top:${y}px;width:${cw * scale}px;height:${ch * scale}px;border-color:${ring};transform:rotate(${tilt}deg)">
   <div style="width:100%;height:100%;background:url(${src(f)}) no-repeat;background-size:${SW * scale}px ${SH * scale}px;background-position:${-cx * scale}px ${-cy * scale}px"></div></div>`;
const sticker = (id, { x, y, size = 260, tilt = -10 }) => {
  const g = games[id];
  return `<div class="sticker" style="left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${g.field};transform:rotate(${tilt}deg)">${g.svg}</div>`;
};
const CROWN = '<svg viewBox="0 0 24 24"><path d="M2.5 19.5 1.6 6.5l5.8 4.6L12 2.5l4.6 8.6 5.8-4.6-.9 13Z" fill="#3a2600"/></svg>';
const tag = (label = 'Premium') => `<div class="ptag">${CROWN}${label}</div>`;
const free = (label) => `<div class="ftag">${label}</div>`;
const head = (a, b, accent, { top = 190, size = 124 } = {}) =>
  `<h1 style="top:${top}px;font-size:${size}px">${a}<br><span style="color:${accent}">${b}</span></h1>`;
const sub = (t, top = 500) => `<p class="sub" style="top:${top}px">${t}</p>`;
const glow = (c1, c2 = 'rgba(37,87,214,.35)') =>
  `<div class="glow" style="background:radial-gradient(1100px 900px at 50% 30%, ${c1}, transparent 70%),radial-gradient(1000px 800px at 50% 100%, ${c2}, transparent 70%)"></div>`;
const chip = (t, { x, y, bg = '#fff', ink = '#0a0a0a', tilt = 0 }) => `<div class="chip" style="left:${x}px;top:${y}px;background:${bg};color:${ink};transform:rotate(${tilt}deg)">${t}</div>`;

const BLUE = '#5b8cff', GOLD = '#ffcc33';
const S = {
  home: `${glow('rgba(245,135,31,.55)', 'rgba(37,87,214,.45)')}${head('Poker night.', 'On your phones.', GOLD)}${sub("Texas Hold'em and 12 mini games, with friends or bots")}
    ${phone('01-home-dice.jpg')}
    ${sticker('ghost', { x: 40, y: 640, size: 230, tilt: -12 })}${sticker('pineapple', { x: 1050, y: 760, size: 230, tilt: 11 })}
    ${sticker('crucifix', { x: 30, y: 2330, size: 210, tilt: 9 })}${sticker('power', { x: 1080, y: 2250, size: 210, tilt: -9 })}`,
  friends: `${glow('rgba(31,164,99,.5)')}${head('Your friends.', 'One table.', '#4fe08f')}${sub('Up to 9 players on their own iPhones. Bots fill the empty seats.')}
    ${phone('02-holdem.jpg')}
    ${chip('Nice hand!', { x: 30, y: 960, tilt: -4 })}${chip('Big bet?', { x: 900, y: 1240, tilt: 5 })}${chip('Run it twice!', { x: 60, y: 2050, tilt: 3 })}`,
  coach: `${glow('rgba(37,87,214,.65)', 'rgba(245,183,0,.18)')}${free('Free')}${head('Play real hands.', 'Get coached.', BLUE)}${sub('Real hands from the pros. Make the call, see why.')}
    ${phone('06c-hand-coach-4-turn.jpg')}
    ${zoom('06c-hand-coach-4-turn.jpg', [40, 1760, 1240, 720], { x: 30, y: 1960, scale: 1.0, ring: 'rgba(255,204,51,.7)' })}`,
  dice: `${glow('rgba(245,135,31,.6)', 'rgba(232,65,79,.3)')}${tag()}${head('Roll the die.', 'Swap the river.', '#ffad5c')}${sub('Die on the River')}
    ${phone('03-dice-roll.jpg')}${sticker('dice', { x: 1000, y: 600, size: 270, tilt: 12 })}`,
  crucifix: `${glow('rgba(123,87,201,.65)')}${tag()}${head('Nine cards.', 'Pick your line.', '#b99bff')}${sub('Crucifix: the board is a cross')}
    ${phone('04-crucifix.jpg')}${sticker('crucifix', { x: 40, y: 600, size: 270, tilt: -12 })}`,
  ghost: `${glow('rgba(75,79,166,.8)', 'rgba(245,183,0,.2)')}${tag()}${head('Beat the ghost.', 'Take its bounty.', '#a8adff')}${sub('Haunted Pot: a ghost hand plays every pot')}
    ${phone('05-haunted-pot.jpg')}${sticker('ghost', { x: 1010, y: 600, size: 270, tilt: 10 })}`,
  theory: `${glow('rgba(37,87,214,.6)', 'rgba(245,183,0,.22)')}${tag('2 chapters free')}${head('A full poker course.', 'In your pocket.', GOLD)}${sub('56 chapters, 798 worked examples, quizzes and charts')}
    ${phone('07-theory-750.jpg')}
    ${zoom('07-theory-750.jpg', [60, 930, 1200, 880], { x: 60, y: 1930, scale: 1.0, ring: 'rgba(255,204,51,.7)' })}`,
  botlab: `${glow('rgba(77,181,238,.5)', 'rgba(123,87,201,.35)')}${tag()}${head('Build your', 'own bots.', '#7fd3ff')}${sub('Set how they play, then seat them at your table')}
    ${phone('08b-bot-lab-edit.jpg')}
    ${zoom('08-bot-lab.jpg', [90, 700, 1140, 1460], { x: 520, y: 1640, scale: 0.7, ring: 'rgba(127,211,255,.75)', tilt: 4 })}`,
  stats: `${glow('rgba(37,87,214,.6)', 'rgba(31,164,99,.25)')}${free('Free')}${head('Know your game.', 'Every hand counted.', '#4fe08f')}${sub('Win rate, your poker style, all-ins, streaks and more')}
    ${phone('09-stats.jpg')}`,
  lobby: `${glow('rgba(31,164,99,.5)', 'rgba(37,87,214,.4)')}${free('Joining is always free')}${head('Share a code.', "You're playing.", '#4fe08f')}${sub('No accounts. Friends join with a code, a QR or a link.')}
    ${phone('10-lobby.jpg')}
    ${zoom('10-lobby.jpg', [60, 300, 1200, 720], { x: 50, y: 2020, scale: 1.0, ring: 'rgba(79,224,143,.7)', tilt: -2 })}`,
};
const ORDER = ['home', 'friends', 'coach', 'dice', 'crucifix', 'ghost', 'theory', 'botlab', 'stats', 'lobby'];

const CSS = `*{box-sizing:border-box;margin:0}
body{width:${W}px;height:${H}px;overflow:hidden;position:relative;font-family:'Inter Display',Inter,sans-serif;-webkit-font-smoothing:antialiased;background:#05060c;color:#fff}
.glow{position:absolute;inset:0}
h1{position:absolute;left:60px;right:60px;text-align:center;font-weight:800;letter-spacing:-0.04em;line-height:1.0}
.sub{position:absolute;left:90px;right:90px;text-align:center;font-size:44px;font-weight:500;color:rgba(255,255,255,.78);letter-spacing:-.01em;line-height:1.25}
.phone{position:absolute;width:1010px;height:2116px;border-radius:168px;padding:22px;background:linear-gradient(135deg,#8b8f97,#3a3d44 30%,#25272c 60%,#6d7178)}
.phone:before{content:'';position:absolute;inset:10px;border-radius:158px;background:#0a0a0b}
.screen{position:absolute;inset:34px;border-radius:136px;overflow:hidden;background:#000}
.screen img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.btn{position:absolute;width:10px;border-radius:4px;background:#4a4d54}
.zoom{position:absolute;border:6px solid;border-radius:70px;overflow:hidden;background:#000}
.sticker{position:absolute;border-radius:28%;display:grid;place-items:center;border:6px solid #14141c}
.sticker svg{width:90%;height:90%}
.chip{position:absolute;padding:26px 50px;border-radius:999px;font-size:60px;font-weight:700;letter-spacing:-.02em}
.ptag,.ftag{position:absolute;left:50%;top:84px;transform:translateX(-50%);display:flex;align-items:center;gap:14px;padding:12px 30px;border-radius:999px;font-size:36px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.ptag{background:#f5b700;color:#3a2600;padding-left:24px}.ptag svg{width:40px;height:40px;margin-top:-4px}
.ftag{background:rgba(255,255,255,.14);color:#fff;border:2px solid rgba(255,255,255,.3)}`;

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const p = await b.newPage({ viewport: { width: W, height: H } });
  const out = path.join('..', 'screenshots', '6.9');
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  const only = process.argv[2];
  for (const [i, n] of ORDER.entries()) {
    if (only && only !== n) continue;
    await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${S[n]}</body></html>`);
    await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(out, `${String(i + 1).padStart(2, '0')}-${n}.jpg`), type: 'jpeg', quality: 92 });
  }
  await b.close();
})();
