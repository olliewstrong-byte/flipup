// FlipUp's App Store listing in App Store Connect. `read` prints what is there now (changes nothing).
//   ASC_KEY_PATH=AuthKey.p8 ASC_KEY_ID=... ASC_ISSUER_ID=... node scripts/asc/listing.mjs read
import { all, get } from './client.mjs';

export const APP_ID = '6852742004';
const mode = process.argv[2] ?? 'read';

const show = (title, x) => console.log(`\n== ${title}\n${JSON.stringify(x, null, 1)}`);
const attrs = (d) => ({ id: d.id, type: d.type, ...d.attributes });

async function read() {
  const app = await get(`/v1/apps/${APP_ID}`);
  show('app', attrs(app.data));
  const infos = await get(`/v1/apps/${APP_ID}/appInfos?include=primaryCategory,ageRatingDeclaration,appInfoLocalizations`);
  for (const i of infos.data) show('appInfo', { ...attrs(i), rel: Object.fromEntries(Object.entries(i.relationships).map(([k, v]) => [k, v.data ?? null])) });
  for (const x of infos.included ?? []) show(`appInfo included ${x.type}`, attrs(x));
  const versions = await get(`/v1/apps/${APP_ID}/appStoreVersions?include=appStoreVersionLocalizations,appStoreReviewDetail,build`);
  for (const v of versions.data) show('version', { ...attrs(v), rel: Object.fromEntries(Object.entries(v.relationships).map(([k, r]) => [k, r.data ?? null])) });
  for (const x of versions.included ?? []) show(`version included ${x.type}`, attrs(x));
  const builds = await get(`/v1/builds?filter[app]=${APP_ID}&sort=-uploadedDate&limit=5`);
  for (const b of builds.data) show('build', attrs(b));
  for (const v of versions.data) {
    const locs = await get(`/v1/appStoreVersions/${v.id}/appStoreVersionLocalizations`);
    for (const l of locs.data) {
      const sets = await get(`/v1/appStoreVersionLocalizations/${l.id}/appScreenshotSets?include=appScreenshots`);
      show(`screenshot sets for ${l.attributes.locale}`, sets.data.map((s) => ({ id: s.id, type: s.attributes.screenshotDisplayType, n: s.relationships.appScreenshots?.data?.length })));
    }
  }
  const cats = await all('/v1/appCategories?filter[platforms]=IOS&limit=200&include=subcategories');
  show('categories', cats.data.map((c) => c.id).join(', '));
  show('game subcategories', cats.included.filter((c) => c.id.startsWith('GAMES')).map((c) => c.id).join(', '));
  const groups = await get(`/v1/apps/${APP_ID}/subscriptionGroups?include=subscriptions,subscriptionGroupLocalizations`);
  show('subscription groups', groups.data.map(attrs));
  for (const x of groups.included ?? []) show(`group included ${x.type}`, attrs(x));
  for (const p of ['appAvailabilityV2', 'appPriceSchedule']) {
    try {
      show(p, attrs((await get(`/v1/apps/${APP_ID}/${p}`)).data));
    } catch (e) {
      show(p, String(e.message));
    }
  }
  try {
    const terr = await all('/v1/territories?limit=200');
    show('territories', terr.data.length);
  } catch (e) {
    show('territories', String(e.message));
  }
}

if (mode === 'read') await read();
else {
  console.error(`Unknown mode ${mode}`);
  process.exit(2);
}
