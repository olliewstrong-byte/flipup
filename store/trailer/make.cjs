// The launch trailer (docs/TRAILER.md): about 70 seconds, vertical 1080 × 1920 at 60 frames a second, cut from the
// clips the cloud simulator records (Actions > iOS screenshots > trailer, its `trailer-clips` download). Each scene
// is the clip inside an iPhone frame under a big headline on the game's glow, in the App Store slides' style
// (store/scripts/slides2.cjs); Chromium draws the stills, ffmpeg cuts and moves them. No sound: a trending sound is
// added in TikTok or Instagram when it's posted.
//   node store/trailer/make.cjs <clips folder> <out.mp4>      (CHROMIUM_PATH=/opt/pw-browsers/chromium)
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const [clipsDir, outFile] = process.argv.slice(2);
if (!clipsDir || !outFile) throw new Error('Usage: node store/trailer/make.cjs <clips folder> <out.mp4>');
const work = fs.mkdtempSync(path.join(require('os').tmpdir(), 'trailer-'));
const marks = fs.existsSync(path.join(clipsDir, 'marks.json')) ? JSON.parse(fs.readFileSync(path.join(clipsDir, 'marks.json'), 'utf8')) : {};
const games = Object.fromEntries(require('../scripts/games-13.json').map((g) => [g.id, g]));

const W = 1080, H = 1920, FPS = 60;
// The phone: the screen is the simulator's own shape (1320 × 2868).
const SCREEN_W = 600, SCREEN_H = Math.round((SCREEN_W * 2868) / 1320), SCREEN_X = (W - SCREEN_W) / 2, SCREEN_Y = 500;
const BEZEL = 18;
const BLUE = '#5b8cff', GOLD = '#ffcc33', GREEN = '#4fe08f';
const glowOf = (hex, a = 0.55) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
};

/** A clip's start: a number of seconds, or a mark's time plus an offset ("moment+3.2"). */
const at = (clip, from) => {
  if (typeof from === 'number') return from;
  // The offset always has a decimal point, so a mark named "seat-0" reads as a name.
  const [, name, off] = from.match(/^(.*?)([+-]\d+\.\d+)?$/);
  const t = marks[clip]?.[name];
  if (t === undefined) throw new Error(`${clip} has no mark "${name}"`);
  return Math.max(0, t + Number(off ?? 0));
};

// The scenes, in order. `head` is two lines (the second in `accent`), `pill` a small label over it, `fresh` false
// for a scene that carries on the one before it (a hard cut, the headline already in place).
const SCENES = [
  // Home: Texas Hold'em held first, then a swipe through every other game.
  { clip: '01-home', from: 0.3, dur: 7.6, speed: 1.6, head: ['Poker night.', 'Reinvented.'], sub: "Texas Hold'em and 12 mini games, with friends or bots", accent: GOLD, glow: [glowOf('#1fa463', 0.5), 'rgba(37,87,214,.45)'] },
  { still: 'both', dur: 3.6 },
  // The owner's ask: say up front that Premium unlocks it all, its price, the $1 first month and the yearly saving.
  { still: 'premium', dur: 4.5 },
  ...[
    ['02-dice', 'dice', 31.4, 'Roll the die on the river. It can swap the card.', 3.4],
    ['03-ghost', 'ghost', 44.3, 'A ghost plays every pot. Beat it for its bounty.'],
    ['04-crucifix', 'crucifix', 48.4, 'Nine cards in a cross. Pick your line.'],
    ['05-power', 'power', 5.3, 'A secret power card every hand.'],
    ['06-deuces', 'deuces', 49.6, 'Every 2 is wild.'],
  ].map(([clip, id, from, sub, dur = 2.3], i) => ({ clip, from, dur, head: ['13 ways', 'to play.'], sub, accent: '#ffad5c', glow: [glowOf(games[id].field, 0.6), 'rgba(37,87,214,.35)'], pill: games[id].name, fresh: i === 0 })),
  { clip: '07-lobby', from: 5.2, dur: 5.0, speed: 1.3, head: ['Friends join', 'with a code.'], sub: 'Up to 9 players on their own phones. No sign-ups.', accent: GREEN, glow: [glowOf('#1fa463', 0.5), 'rgba(37,87,214,.4)'] },
  { clip: '08-allin', from: 0.5, dur: 4.0, speed: 1.5, head: ['Bots fill the seats.', 'And talk back.'], sub: '40 bots with their own styles. They read how you play.', accent: GREEN, glow: [glowOf('#1fa463', 0.55), 'rgba(245,183,0,.18)'], size: 84 },
  { clip: '08-allin', from: 39.8, dur: 2.2, head: ['Bots fill the seats.', 'And talk back.'], sub: '40 bots with their own styles. They read how you play.', accent: GREEN, glow: [glowOf('#1fa463', 0.55), 'rgba(245,183,0,.18)'], size: 84, fresh: false },
  { clip: '09-botlab', from: 0.3, dur: 4.5, head: ['Build your', 'own bots.'], sub: 'Set how they play, then sit them at your table', accent: '#7fd3ff', glow: [glowOf('#4db5ee', 0.5), 'rgba(123,87,201,.35)'] },
  // Play the hand: a decision and the coach's card, then the end of the hand, street by street, decisions scored.
  { clip: '10-hand', from: 'decide-flop-0.4', dur: 5.0, head: ['Play real pro hands.', 'Get coached.'], sub: 'Make each call, then see why', accent: BLUE, glow: ['rgba(37,87,214,.65)', 'rgba(245,183,0,.18)'], size: 84 },
  { clip: '10-hand', from: 'end+1.2', dur: 4.2, speed: 1.6, head: ['Play real pro hands.', 'Get coached.'], sub: 'Every street explained. Every decision scored.', accent: BLUE, glow: ['rgba(37,87,214,.65)', 'rgba(245,183,0,.18)'], size: 84, fresh: false },
  // Theory: every chapter scrolled past at twice the speed, then one chapter's worked examples under the same headline.
  { clip: '11-theory', from: 1.4, dur: 5.0, speed: 2, head: ['A full', 'poker course.'], sub: '56 chapters, from the basics to the pros', accent: GOLD, glow: ['rgba(37,87,214,.6)', 'rgba(245,183,0,.22)'] },
  { clip: '11-theory', from: 12.2, dur: 3.6, speed: 1.6, head: ['A full', 'poker course.'], sub: 'Worked examples in every section', accent: GOLD, glow: ['rgba(37,87,214,.6)', 'rgba(245,183,0,.22)'], fresh: false },
  { clip: '12-stats', from: 0.2, dur: 4.4, speed: 1.6, head: ['Track', 'every hand.'], sub: 'Your style, all-ins, streaks and more', accent: GREEN, glow: ['rgba(37,87,214,.6)', glowOf('#1fa463', 0.3)] },
  { still: 'compare', dur: 5.5 },
  { still: 'online', dur: 3.6 },
  { still: 'end', dur: 3.8 },
];
// Other trainers' cheapest monthly prices (US), as each app's own App Store listing showed them on 30 Dec 2026; GTO
// Wizard's from poker reviews of its Starter plan billed yearly (its own pricing page needs a sign-in), the lowest
// figure any of them gave. Offsuit and PokerRank are left out: Offsuit's Premium costs less than ours, and PokerRank's
// listing doesn't say which price is monthly. Check them again before posting a new cut.
const RIVALS = [
  ['GTO Wizard', 'from $39'],
  ['Runout', '$19.99'],
  ['Poker Trainer', '$14.99'],
];
// Premium's prices as set in App Store Connect (US dollars); the saving is worked out as the app does (yearlySaving()).
const MONTHLY = 6.99, YEARLY = 49.99;
const SAVE = Math.round((1 - YEARLY / (MONTHLY * 12)) * 100);
const CROWN = '<svg viewBox="0 0 24 24"><path d="M2.5 19.5 1.6 6.5l5.8 4.6L12 2.5l4.6 8.6 5.8-4.6-.9 13Z" fill="#3a2600"/></svg>';
// Cross-fades: between scenes, and a quicker one where a scene carries on under the same headline.
const XF = 0.45, XF_SAME = 0.25;

const CSS = `*{box-sizing:border-box;margin:0}
body{width:${W}px;height:${H}px;overflow:hidden;position:relative;font-family:'Inter Display',Inter,sans-serif;-webkit-font-smoothing:antialiased;background:transparent;color:#fff}
.bg{position:absolute;inset:0;background:#05060c}
.glow{position:absolute;inset:0}
h1{position:absolute;left:40px;right:40px;top:130px;text-align:center;font-weight:800;letter-spacing:-0.04em;line-height:1.0}
.pill{position:absolute;left:50%;top:70px;transform:translateX(-50%);padding:10px 26px;border-radius:999px;font-size:34px;font-weight:700;letter-spacing:.02em;white-space:nowrap;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.3)}
.sub{position:absolute;left:60px;right:60px;top:362px;text-align:center;font-size:38px;font-weight:600;line-height:1.2;color:rgba(255,255,255,.82)}
.phone{position:absolute;left:${SCREEN_X - BEZEL}px;top:${SCREEN_Y - BEZEL}px;width:${SCREEN_W + BEZEL * 2}px;height:${SCREEN_H + BEZEL * 2}px;border-radius:112px;background:linear-gradient(135deg,#8b8f97,#3a3d44 30%,#25272c 60%,#6d7178)}
.phone:before{content:'';position:absolute;inset:7px;border-radius:105px;background:#0a0a0b}
.hole{position:absolute;left:${SCREEN_X}px;top:${SCREEN_Y}px;width:${SCREEN_W}px;height:${SCREEN_H}px;border-radius:92px;background:#000}
.end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:36px}
.end img{width:300px;height:300px;border-radius:68px}
.end .name{font-size:120px;font-weight:800;letter-spacing:-.04em}
.end .line{font-size:46px;font-weight:600;color:rgba(255,255,255,.8)}
.prem{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;text-align:center;padding:0 70px}
.prem .crown{width:150px;height:150px;border-radius:42px;background:${GOLD};display:grid;place-items:center}.prem .crown svg{width:96px;height:96px}
.prem .kicker{font-size:44px;font-weight:600;color:rgba(255,255,255,.8)}
.prem h2{font-size:104px;font-weight:800;letter-spacing:-.04em;line-height:1}
.prem .price{font-size:84px;font-weight:800;letter-spacing:-.03em}.prem .price small{font-size:44px;font-weight:600;color:rgba(255,255,255,.75)}
.prem .first{padding:16px 40px;border-radius:999px;background:${GOLD};color:#3a2600;font-size:50px;font-weight:800}
.prem .year{margin-top:10px;padding:22px 36px;border-radius:36px;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.25);font-size:42px;font-weight:600}
.prem .year b{color:${GREEN}}
.rivals{width:100%;display:flex;flex-direction:column;gap:14px}
.rival{display:flex;justify-content:space-between;align-items:center;padding:22px 34px;border-radius:30px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.16);font-size:44px;font-weight:600}
.rival b{font-weight:800;color:rgba(255,255,255,.9)}
.rival.us{background:rgba(245,183,0,.16);border-color:${GOLD}}
.rival.us b{color:${GOLD};font-size:54px}
.fine{font-size:24px;color:rgba(255,255,255,.5);line-height:1.3}
.soon{padding:14px 34px;border-radius:999px;background:${GOLD};color:#3a2600;font-size:40px;font-weight:800}
.end .soon{padding:14px 34px;border-radius:999px;background:${GOLD};color:#3a2600;font-size:40px;font-weight:800}`;

// The cards between the clips: each a full frame on a soft glow.
const card = (glow, body) => `<div class="bg"></div><div class="glow" style="background:${glow}"></div>${body}`;
const CARDS = {
  both: () => card(
    'radial-gradient(900px 700px at 30% 30%, rgba(31,164,99,.42), transparent 70%),radial-gradient(900px 700px at 70% 80%, rgba(245,183,0,.3), transparent 70%)',
    `<div class="prem"><div class="kicker">Other poker apps make you pick one</div>
     <h2 style="font-size:96px">Study like<br><span style="color:${GOLD}">a pro.</span></h2>
     <h2 style="font-size:96px">Play like it's<br><span style="color:${GREEN}">poker night.</span></h2>
     <div class="kicker" style="color:#fff">FlipUp does both.</div></div>`,
  ),
  premium: () => card(
    'radial-gradient(900px 800px at 50% 40%, rgba(245,183,0,.38), transparent 70%),radial-gradient(900px 700px at 50% 100%, rgba(37,87,214,.5), transparent 70%)',
    `<div class="prem"><div class="crown">${CROWN}</div><div class="kicker">Everything you're about to see</div><h2>Unlock it all<br><span style="color:${GOLD}">with Premium</span></h2>
     <div class="price">Only $${MONTHLY}<small> a month</small></div><div class="first">First month just $1</div>
     <div class="year">Or $${YEARLY} a year · <b>save ${SAVE}%</b></div></div>`,
  ),
  compare: () => card(
    'radial-gradient(900px 800px at 50% 30%, rgba(37,87,214,.6), transparent 70%),radial-gradient(900px 700px at 50% 100%, rgba(245,183,0,.25), transparent 70%)',
    `<div class="prem" style="gap:28px"><h2 style="font-size:92px">Get better.<br><span style="color:${GOLD}">Have fun doing it.</span></h2>
     <div class="kicker">Other poker trainers charge, a month</div>
     <div class="rivals">${RIVALS.map(([n, p]) => `<div class="rival"><span>${n}</span><b>${p}</b></div>`).join('')}
     <div class="rival us"><span>FlipUp Premium</span><b>$${MONTHLY}</b></div></div>
     <div class="kicker" style="color:#fff">Plus 13 games to play with friends.</div>
     <div class="fine">Cheapest monthly plan of each, US prices, December 2026. GTO Wizard: Starter, billed yearly.</div></div>`,
  ),
  online: () => card(
    'radial-gradient(900px 800px at 50% 45%, rgba(123,87,201,.5), transparent 70%),radial-gradient(900px 700px at 50% 100%, rgba(37,87,214,.5), transparent 70%)',
    `<div class="prem"><div class="soon" style="font-size:44px">Coming soon</div><h2>Online play<br><span style="color:${BLUE}">and tournaments.</span></h2>
     <div class="kicker">Take on players from around the world.</div></div>`,
  ),
  end: (icon) => card(
    'radial-gradient(900px 800px at 50% 45%, rgba(37,87,214,.7), transparent 70%)',
    `<div class="end"><img src="${icon}"><div class="name">FlipUp</div><div class="line">Learn poker. Play poker night.</div><div class="line" style="font-size:38px">No ads · No sign-ups</div><div class="soon">Free · Coming soon</div></div>`,
  ),
};

async function stills() {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const p = await b.newPage({ viewport: { width: W, height: H } });
  const shot = async (body, file, transparent = false) => {
    await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`);
    await p.waitForTimeout(100);
    await p.screenshot({ path: path.join(work, file), omitBackground: transparent });
  };
  const icon = `data:image/png;base64,${fs.readFileSync(path.join(__dirname, '..', '..', 'native', 'assets', 'images', 'icon.png')).toString('base64')}`;
  for (const [name, html] of Object.entries(CARDS)) await shot(html(icon), `${name}.png`);
  for (const [i, s] of SCENES.entries()) {
    if (s.still) continue;
    const glow = `<div class="glow" style="background:radial-gradient(900px 760px at 50% 26%, ${s.glow[0]}, transparent 70%),radial-gradient(900px 700px at 50% 100%, ${s.glow[1]}, transparent 70%)"></div>`;
    await shot(`<div class="bg"></div>${glow}<div class="phone"></div>`, `bg-${i}.png`);
    const size = s.size ?? 104;
    await shot(`${s.pill ? `<div class="pill">${s.pill}</div>` : ''}<h1 style="font-size:${size}px">${s.head[0]}<br><span style="color:${s.accent}">${s.head[1]}</span></h1>${s.sub ? `<p class="sub">${s.sub}</p>` : ''}`, `head-${i}.png`, true);
  }
  // The screen's rounded corners, as a mask.
  await shot(`<div class="hole" style="left:0;top:0;background:#fff"></div>`, 'mask-full.png', true);
  await b.close();
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(work, 'mask-full.png'), '-vf', `crop=${SCREEN_W}:${SCREEN_H}:0:0,format=gray`, path.join(work, 'mask.png')]);
}

const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });
// Parts are kept near-lossless until the one final encode, so nothing is compressed twice.
const PART = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '6', '-pix_fmt', 'yuv420p'];

function scene(i) {
  const s = SCENES[i];
  const out = path.join(work, `scene-${i}.mp4`);
  if (s.still) {
    // A card fades its words up over a still glow: no zoom, which steps a pixel at a time and reads as a shake.
    ff(['-loop', '1', '-t', String(s.dur), '-i', path.join(work, `${s.still}.png`), '-vf', `fps=${FPS},format=yuv420p`, '-r', String(FPS), ...PART, out]);
    return out;
  }
  const clip = path.join(clipsDir, `${s.clip}.mp4`);
  const from = at(s.clip, s.from);
  const fresh = s.fresh !== false;
  // The headline rises 30px into place and fades in on a scene that starts it, eased; a carried one is just there.
  const head = fresh ? `[2:v]format=rgba,fade=in:st=0.1:d=0.4:alpha=1[h]` : `[2:v]format=rgba[h]`;
  const headY = fresh ? `'30*pow(max(0,1-max(0,t-0.1)/0.4),3)'` : '0';
  const speed = s.speed ?? 1;
  const filter = [
    // The simulator records only when the screen changes: make it a steady 60 a second before cutting.
    `[0:v]fps=${FPS},trim=start=${from}:duration=${s.dur * speed},setpts=(PTS-STARTPTS)/${speed},fps=${FPS},scale=${SCREEN_W}:${SCREEN_H}:flags=lanczos+accurate_rnd+full_chroma_int,format=rgba[c]`,
    `[3:v]format=gray,scale=${SCREEN_W}:${SCREEN_H}[m]`,
    `[c][m]alphamerge[cm]`,
    head,
    `[1:v][cm]overlay=${SCREEN_X}:${SCREEN_Y}[a]`,
    `[a][h]overlay=0:${headY}:eval=frame:format=auto,format=yuv420p[v]`,
  ].join(';');
  ff(['-i', clip, '-loop', '1', '-t', String(s.dur), '-i', path.join(work, `bg-${i}.png`), '-loop', '1', '-t', String(s.dur), '-i', path.join(work, `head-${i}.png`), '-loop', '1', '-t', String(s.dur), '-i', path.join(work, 'mask.png'),
    '-filter_complex', filter, '-map', '[v]', '-t', String(s.dur), '-r', String(FPS), ...PART, out]);
  return out;
}

(async () => {
  await stills();
  const parts = SCENES.map((_, i) => scene(i));
  // Every cut is a cross-fade: a quick one where a scene carries on under the same headline, a softer one between scenes.
  const inputs = parts.flatMap((p) => ['-i', p]);
  const steps = parts.map((_, i) => `[${i}:v]settb=AVTB,setpts=PTS-STARTPTS,fps=${FPS},format=yuv420p[n${i}]`);
  let last = '[n0]';
  let length = SCENES[0].dur;
  for (let i = 1; i < parts.length; i++) {
    const d = SCENES[i].fresh === false ? XF_SAME : XF;
    const out = `[j${i}]`;
    steps.push(`${last}[n${i}]xfade=transition=fade:duration=${d}:offset=${(length - d).toFixed(3)}${out}`);
    length += SCENES[i].dur - d;
    last = out;
  }
  // The end fades to black.
  steps.push(`${last}fade=out:st=${(length - 0.5).toFixed(3)}:d=0.5[out]`);
  ff([...inputs, '-filter_complex', steps.join(';'), '-map', '[out]', '-r', String(FPS), '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', outFile]);
  console.log(`${outFile}: ${length.toFixed(1)}s`);
})();
