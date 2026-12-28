// Puts the App Store screenshots' recorder into this checkout for the shooting build only
// (.github/workflows/store-shots.yml): copies recorder.tsx into src/ and mounts it on the root layout. Never
// committed; the app that ships has none of it.
//
//   node scripts/storeshots/install.mjs
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
copyFileSync(join(here, 'recorder.tsx'), join(root, 'src', 'store-recorder.tsx'));

const layout = join(root, 'src', 'app', '_layout.tsx');
let src = readFileSync(layout, 'utf8');
if (!src.includes('StoreRecorder')) {
  src = src.replace("import { LaunchCover } from '@/components/launch-cover';", "import { LaunchCover } from '@/components/launch-cover';\nimport { StoreRecorder } from '@/store-recorder';");
  src = src.replace('<LaunchCover />', '<LaunchCover />\n      <StoreRecorder />');
  if (!src.includes('<StoreRecorder />') || !src.includes("from '@/store-recorder'")) throw new Error('Could not mount the recorder on _layout.tsx');
  writeFileSync(layout, src);
}
// Small hooks the recorder needs, in this shooting build only: Play the hand's moves (the recorder answers like a
// person would tap), the first Theory example's answer open, and a starting scroll position on a Theory page.
const patch = (file, from, to) => {
  const f = join(root, 'src', file);
  const text = readFileSync(f, 'utf8');
  if (text.includes(to)) return;
  if (!text.includes(from)) throw new Error(`Could not patch ${file}: its code changed`);
  writeFileSync(f, text.replace(from, to));
};
patch(
  'components/hands/hand-player.tsx',
  '  // The table is drawn at the height the screen leaves above the choices',
  '  (globalThis as { __storeHand?: unknown }).__storeHand = { phase, decision, start, choose, carryOn };\n\n  // The table is drawn at the height the screen leaves above the choices',
);
patch('components/theory/example-card.tsx', 'const [open, setOpen] = useState(false);', 'const [open, setOpen] = useState(number === 1);');
patch(
  'components/theory/theory-page.tsx',
  '            key={page}\n            onScroll={onScroll}',
  '            key={page}\n            contentOffset={(globalThis as { __storeOffset?: { x: number; y: number } }).__storeOffset}\n            onScroll={onScroll}',
);
// A simulator has no App Store: the Premium page would say it can't reach it. Show the prices being set up in App
// Store Connect instead (US dollars, the $1 first month), for the subscriptions' review screenshot.
patch(
  'state/purchase.ts',
  '  ready = (async () => {\n    try {\n      await initConnection();',
  "  ready = (async () => {\n    const plan = (price: string, amount: number) => ({ price, amount, intro: '$1.00', introDays: 30, introLength: '1 month', introFree: false });\n    publish({ plans: { monthly: plan('$6.99', 6.99), yearly: plan('$49.99', 49.99) }, error: null, storefront: 'USA' });\n    if (Date.now() > 0) return true;\n    try {\n      await initConnection();",
);
console.log('App Store screenshots recorder installed.');
