// Puts the App Store screenshots' recorder into this checkout for the shooting build only
// (.github/workflows/store-shots.yml): copies recorder.tsx into src/ and mounts it on the root layout. With TRAILER=1
// it mounts the trailer's recorder instead (trailer.tsx, which records video clips; docs/TRAILER.md). Never
// committed; the app that ships has none of it.
//
//   node scripts/storeshots/install.mjs           TRAILER=1 node scripts/storeshots/install.mjs
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
copyFileSync(join(here, 'recorder.tsx'), join(root, 'src', 'store-recorder.tsx'));
const trailer = process.env.TRAILER === '1';
if (trailer) copyFileSync(join(here, 'trailer.tsx'), join(root, 'src', 'trailer-recorder.tsx'));
const [tag, from] = trailer ? ['TrailerRecorder', '@/trailer-recorder'] : ['StoreRecorder', '@/store-recorder'];

const layout = join(root, 'src', 'app', '_layout.tsx');
let src = readFileSync(layout, 'utf8');
if (!src.includes(tag)) {
  src = src.replace("import { LaunchCover } from '@/components/launch-cover';", `import { LaunchCover } from '@/components/launch-cover';\nimport { ${tag} } from '${from}';`);
  src = src.replace('<LaunchCover />', `<LaunchCover />\n      <${tag} />`);
  if (!src.includes(`<${tag} />`) || !src.includes(`from '${from}'`)) throw new Error('Could not mount the recorder on _layout.tsx');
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
// For the trailer: Home's swiper, Bot Lab's dials and the Theory and Stats pages' scroll, moved from the recorder.
if (trailer) patch('components/home/game-swiper.tsx', '  const to = (i: number) => settle(Math.max(0, Math.min(last, i)), 0);\n', '  const to = (i: number) => settle(Math.max(0, Math.min(last, i)), 0);\n  (globalThis as { __storeSwipe?: unknown }).__storeSwipe = to;\n');
if (trailer) patch('components/setup/friends-setup.tsx', '  const addBot = () => {\n    if (full) return;', '  (globalThis as { __storeAddBot?: unknown }).__storeAddBot = () => addBot();\n  const addBot = () => {\n    if (full) return;');
if (trailer) patch('app/bot-lab-edit.tsx', '  const dial = (patch: Partial<LabDials>) => setBot((b) => ({ ...b, dials: { ...b.dials, ...patch } }));\n', '  const dial = (patch: Partial<LabDials>) => setBot((b) => ({ ...b, dials: { ...b.dials, ...patch } }));\n  (globalThis as { __storeDial?: unknown }).__storeDial = dial;\n');
if (trailer) patch('components/theory/theory-page.tsx', '          <ScrollView\n            key={page}', '          <ScrollView\n            ref={(r) => {\n              (globalThis as { __storeScroll?: unknown }).__storeScroll = r;\n            }}\n            key={page}');
// The hand's end panel (the result, the street-by-street recap and the decisions count) scrolls inside the card.
if (trailer) patch('components/hands/hand-player.tsx', '              <ScrollView style={{ maxHeight: scrollMax }} contentContainerStyle={{ gap: spacing.sm }} showsVerticalScrollIndicator={false}>\n                <Label>{hand.theme}</Label>', '              <ScrollView\n                ref={(r) => {\n                  (globalThis as { __storeScroll?: unknown }).__storeScroll = r;\n                }}\n                style={{ maxHeight: scrollMax }}\n                contentContainerStyle={{ gap: spacing.sm }}\n                showsVerticalScrollIndicator={false}>\n                <Label>{hand.theme}</Label>');
if (trailer) patch('app/(tabs)/(you)/stats.tsx', '      <ScrollView contentInsetAdjustmentBehavior="automatic"', '      <ScrollView\n        ref={(r) => {\n          (globalThis as { __storeScroll?: unknown }).__storeScroll = r;\n        }}\n        contentInsetAdjustmentBehavior="automatic"');

// A simulator has no App Store: the Premium page would say it can't reach it. Show the prices being set up in App
// Store Connect instead (US dollars, the $1 first month), for the subscriptions' review screenshot.
patch(
  'state/purchase.ts',
  '  ready = (async () => {\n    try {\n      await initConnection();',
  "  ready = (async () => {\n    const plan = (price: string, amount: number) => ({ price, amount, intro: '$1.00', introDays: 30, introLength: '1 month', introFree: false });\n    publish({ plans: { monthly: plan('$6.99', 6.99), yearly: plan('$49.99', 49.99) }, error: null, storefront: 'USA' });\n    if (Date.now() > 0) return true;\n    try {\n      await initConnection();",
);
console.log('App Store screenshots recorder installed.');
