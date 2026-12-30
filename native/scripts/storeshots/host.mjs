// The Mac's half of the App Store screenshots: a small server the recorder in the app (on the iPhone simulator)
// calls at each screen. /shot takes a real iOS screenshot with `xcrun simctl io screenshot` and saves it as a JPEG
// (App Store Connect turns away PNGs with an alpha channel, and simctl's PNGs have one), at the simulator's own
// size: 1320 × 2868 on an iPhone 17 Pro Max (the 6.9" set), 1206 × 2622 on an iPhone 17 Pro (the 6.1"/6.3" set).
// /done stops it. For the trailer (trailer.tsx), /rec?action=start&name= starts `xcrun simctl io recordVideo` into
// <name>.mp4 and /rec?action=stop ends it; /mark?name= notes a moment's seconds into the clip, written to marks.json.
// See .github/workflows/store-shots.yml.
//
//   node scripts/storeshots/host.mjs <simulator udid> <folder> [screen ...]
// Needs Xcode's simctl and macOS's sips.
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';

const [udid, out, ...only] = process.argv.slice(2);
if (!udid || !out) {
  console.error('Usage: node scripts/storeshots/host.mjs <simulator udid> <folder> [screen ...]');
  process.exit(1);
}
mkdirSync(out, { recursive: true });
const started = Date.now();
const stamp = () => `${Math.round((Date.now() - started) / 1000)}s`;
const safe = (s) => String(s ?? '').replace(/[^a-z0-9-]/gi, '');

let recording = null;
// Kept across the app's relaunches (one launch a scene), so every clip's moments end up in one file.
const marksFile = join(out, 'marks.json');
const marks = existsSync(marksFile) ? JSON.parse(readFileSync(marksFile, 'utf8')) : {};
function stopRecording() {
  if (!recording) return Promise.resolve();
  const { child, name, at } = recording;
  recording = null;
  return new Promise((done) => {
    if (child.exitCode !== null || child.signalCode !== null) return done();
    child.on('exit', async () => {
      // xcrun can exit before the simctl under it has finished writing the file: wait until no recorder is left
      // writing this clip and the file is there, or a fresh launch can cut it off (a whole clip went missing so).
      const file = join(out, `${name}.mp4`);
      for (let i = 0; i < 60; i++) {
        let busy = false;
        try {
          execFileSync('pgrep', ['-f', `recordVideo.*${name}\\.mp4`]);
          busy = true;
        } catch {}
        if (!busy && existsSync(file)) break;
        await new Promise((ok) => setTimeout(ok, 500));
      }
      const size = existsSync(file) ? statSync(file).size : 0;
      console.log(`[${stamp()}] stopped ${name} (${((Date.now() - at) / 1000).toFixed(1)}s, ${size} bytes)`);
      writeFileSync(marksFile, JSON.stringify(marks, null, 2));
      done();
    });
    // SIGINT to the whole group (xcrun and the simctl under it), so the clip is finished and the recorder lets go
    // of the screen; a recording that hasn't ended in 15s is killed.
    const signal = (sig) => {
      try {
        process.kill(-child.pid, sig);
      } catch {}
    };
    signal('SIGINT');
    setTimeout(() => signal('SIGKILL'), 15000);
  });
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const q = Object.fromEntries(url.searchParams);
  let answer = 'ok';
  try {
    switch (url.pathname) {
      case '/only':
        answer = only.join(',');
        break;
      case '/log':
        console.log(`[${stamp()}] ${q.msg}`);
        break;
      case '/shot': {
        const png = join(out, `${safe(q.name)}.png`);
        execFileSync('xcrun', ['simctl', 'io', udid, 'screenshot', '--type=png', png], { stdio: 'ignore' });
        execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '92', png, '--out', join(out, `${safe(q.name)}.jpg`)], { stdio: 'ignore' });
        rmSync(png, { force: true });
        console.log(`[${stamp()}] shot ${q.name}`);
        break;
      }
      case '/rec': {
        if (q.action === 'start') {
          await stopRecording();
          const name = safe(q.name);
          const child = spawn('xcrun', ['simctl', 'io', udid, 'recordVideo', '--codec=h264', '--force', join(out, `${name}.mp4`)], { stdio: ['ignore', 'ignore', 'pipe'], detached: true });
          // recordVideo takes several seconds before its first frame and says "Recording started" when it has one:
          // answer the app only then, so a scene never plays before the camera is rolling, and marks count from it.
          await new Promise((ok) => {
            const timer = setTimeout(ok, 20_000);
            child.stderr.on('data', (d) => {
              if (/Recording started/i.test(String(d))) {
                clearTimeout(timer);
                ok();
              }
            });
            child.on('exit', () => {
              clearTimeout(timer);
              ok();
            });
          });
          recording = { child, name, at: Date.now() };
          marks[name] = { start: 0 };
          console.log(`[${stamp()}] recording ${name}`);
        } else await stopRecording();
        break;
      }
      case '/mark':
        if (recording) {
          marks[recording.name][safe(q.name)] = Math.round((Date.now() - recording.at) / 100) / 10;
          console.log(`[${stamp()}] mark ${recording.name} ${q.name}`);
        }
        break;
      case '/done':
        await stopRecording();
        console.log(`[${stamp()}] done`);
        setTimeout(() => process.exit(0), 200);
        break;
      default:
        answer = 'unknown';
    }
  } catch (e) {
    console.log(`[${stamp()}] ${url.pathname} failed: ${e.message}`);
    answer = 'error';
  }
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end(answer);
});
server.listen(8124, '127.0.0.1', () => console.log('App Store screenshots host listening on 127.0.0.1:8124'));
