// FlipUp's App Store listing in App Store Connect. `read` prints what is there now (changes nothing); `apply` writes
// the listing from scripts/asc/text.mjs and the screenshots in store/screenshots/6.9 (ONLY="info age ..." for some
// parts). Every part looks first and only creates what's missing, so running it again is safe.
//   ASC_KEY_PATH=AuthKey.p8 ASC_KEY_ID=... ASC_ISSUER_ID=... node scripts/asc/listing.mjs read
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { all, api, get } from './client.mjs';
import * as T from './text.mjs';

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

const BUNDLE_BUILD = process.env.BUILD ?? '';
const rel = (type, id) => ({ data: { type, id } });
const log = (...x) => console.log('  ', ...x);

async function app() {
  return (await get(`/v1/apps/${APP_ID}`)).data;
}
async function version() {
  const v = await get(`/v1/apps/${APP_ID}/appStoreVersions?filter[platform]=IOS&limit=5`);
  const open = v.data.find((x) => ['PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED'].includes(x.attributes.appStoreState ?? x.attributes.appVersionState));
  if (!open) throw new Error('No version open for editing');
  return open;
}

/** The app's name, subtitle and privacy link; categories; the content rights answer; the subscription notification URLs. */
async function info() {
  const infos = await get(`/v1/apps/${APP_ID}/appInfos?include=appInfoLocalizations`);
  const i = infos.data.find((x) => x.attributes.appStoreState !== 'READY_FOR_SALE') ?? infos.data[0];
  for (const l of (infos.included ?? []).filter((x) => x.type === 'appInfoLocalizations')) {
    await api('PATCH', `/v1/appInfoLocalizations/${l.id}`, { data: { type: 'appInfoLocalizations', id: l.id, attributes: { subtitle: T.SUBTITLE, privacyPolicyUrl: T.URLS.privacy } } });
    log(`subtitle and privacy link set (${l.attributes.locale}, name "${l.attributes.name}")`);
  }
  await api('PATCH', `/v1/appInfos/${i.id}`, {
    data: {
      type: 'appInfos',
      id: i.id,
      relationships: {
        primaryCategory: rel('appCategories', 'GAMES'),
        primarySubcategoryOne: rel('appCategories', 'GAMES_CARD'),
        primarySubcategoryTwo: rel('appCategories', 'GAMES_STRATEGY'),
        secondaryCategory: rel('appCategories', 'ENTERTAINMENT'),
      },
    },
  });
  log('categories: Games (Card, Strategy), then Entertainment');
  await api('PATCH', `/v1/apps/${APP_ID}`, {
    data: {
      type: 'apps',
      id: APP_ID,
      attributes: {
        contentRightsDeclaration: 'USES_THIRD_PARTY_CONTENT',
        subscriptionStatusUrl: T.URLS.notifications,
        subscriptionStatusUrlVersion: 'V2',
        subscriptionStatusUrlForSandbox: T.URLS.notifications,
        subscriptionStatusUrlVersionForSandbox: 'V2',
      },
    },
  });
  log('content rights: uses third-party content (with the rights); subscription notifications V2 for live and sandbox');
}

/**
 * The age rating questions (docs/SUBMISSION.md): simulated gambling and contests frequent, user-generated content
 * (the fixed quick messages and names people choose) yes, everything else none or no. Apple names the answer
 * levels differently in older and newer versions of the API, so a refused value is tried in its other spelling.
 */
async function age() {
  const infos = await get(`/v1/apps/${APP_ID}/appInfos?include=ageRatingDeclaration`);
  const decl = (infos.included ?? []).find((x) => x.type === 'ageRatingDeclarations');
  if (!decl) throw new Error('No age rating declaration');
  const levels = {
    alcoholTobaccoOrDrugUseOrReferences: 'NONE',
    contests: 'FREQUENT_OR_INTENSE',
    gamblingSimulated: 'FREQUENT_OR_INTENSE',
    gunsOrOtherWeapons: 'NONE',
    horrorOrFearThemes: 'NONE',
    matureOrSuggestiveThemes: 'NONE',
    medicalOrTreatmentInformation: 'NONE',
    profanityOrCrudeHumor: 'NONE',
    sexualContentGraphicAndNudity: 'NONE',
    sexualContentOrNudity: 'NONE',
    violenceCartoonOrFantasy: 'NONE',
    violenceRealistic: 'NONE',
    violenceRealisticProlongedGraphicOrSadistic: 'NONE',
  };
  const yesNo = {
    advertising: false,
    ageAssurance: false,
    gambling: false,
    healthOrWellnessTopics: false,
    lootBox: false,
    messagingAndChat: false,
    parentalControls: false,
    unrestrictedWebAccess: false,
    userGeneratedContent: true,
    socialMedia: false,
    sharedLocation: false,
    datingAndRelationships: false,
  };
  const OTHER = { FREQUENT_OR_INTENSE: 'FREQUENT', FREQUENT: 'FREQUENT_OR_INTENSE', INFREQUENT_OR_MILD: 'INFREQUENT', INFREQUENT: 'INFREQUENT_OR_MILD' };
  const known = new Set(Object.keys(decl.attributes));
  const attributes = Object.fromEntries([...Object.entries(levels), ...Object.entries(yesNo)].filter(([k]) => known.has(k)));
  const tried = new Set();
  for (let tries = 0; tries < 30; tries++) {
    try {
      await api('PATCH', `/v1/ageRatingDeclarations/${decl.id}`, { data: { type: 'ageRatingDeclarations', id: decl.id, attributes } });
      log('age rating answered:', JSON.stringify(attributes));
      return;
    } catch (e) {
      const field = /\/data\/attributes\/(\w+)/.exec(e.message)?.[1];
      if (!field || !(field in attributes)) throw e;
      const v = attributes[field];
      const again = tried.has(field);
      tried.add(field);
      if (typeof v === 'string' && OTHER[v] && !again) attributes[field] = OTHER[v];
      else if (typeof v === 'string' && !again) attributes[field] = v !== 'NONE';
      else if (typeof v === 'boolean' && !again) attributes[field] = v ? 'FREQUENT' : 'NONE';
      else delete attributes[field];
      log(`age rating: ${field} refused (${e.message.slice(0, 160)}), trying ${JSON.stringify(attributes[field])}`);
    }
  }
  throw new Error('Age rating: too many refusals');
}

/** The version's text: description, keywords, promotional text, links, copyright, manual release. */
async function text() {
  const v = await version();
  await api('PATCH', `/v1/appStoreVersions/${v.id}`, { data: { type: 'appStoreVersions', id: v.id, attributes: { copyright: T.COPYRIGHT, releaseType: 'MANUAL' } } });
  log(`version ${v.attributes.versionString}: copyright "${T.COPYRIGHT}", released by hand after approval`);
  const locs = await get(`/v1/appStoreVersions/${v.id}/appStoreVersionLocalizations`);
  for (const l of locs.data) {
    await api('PATCH', `/v1/appStoreVersionLocalizations/${l.id}`, {
      data: { type: 'appStoreVersionLocalizations', id: l.id, attributes: { description: T.DESCRIPTION, keywords: T.KEYWORDS, promotionalText: T.PROMO, supportUrl: T.URLS.support, marketingUrl: T.URLS.marketing } },
    });
    log(`${l.attributes.locale}: description (${T.DESCRIPTION.length} characters), keywords, promotional text, support and marketing links`);
  }
}

/**
 * The newest valid build attached to the version, then App Review's notes (no sign-in needed). Apple needs a contact
 * name and phone before it keeps the notes; the owner types those into App Store Connect, and the notes are added
 * to them here.
 */
async function review() {
  const v = await version();
  const builds = await get(`/v1/builds?filter[app]=${APP_ID}&filter[processingState]=VALID&sort=-uploadedDate&limit=10`);
  const b = builds.data.find((x) => !BUNDLE_BUILD || x.attributes.version === BUNDLE_BUILD);
  if (!b) throw new Error('No valid build to attach');
  await api('PATCH', `/v1/appStoreVersions/${v.id}/relationships/build`, { data: { type: 'builds', id: b.id } });
  log(`build ${b.attributes.version} attached`);
  const has = await get(`/v1/appStoreVersions/${v.id}/appStoreReviewDetail`).catch(() => ({ data: null }));
  const { REVIEW_FIRST, REVIEW_LAST, REVIEW_PHONE, REVIEW_EMAIL } = process.env;
  const contact = REVIEW_FIRST && REVIEW_LAST && REVIEW_PHONE && REVIEW_EMAIL ? { contactFirstName: REVIEW_FIRST, contactLastName: REVIEW_LAST, contactPhone: REVIEW_PHONE, contactEmail: REVIEW_EMAIL } : {};
  if (!has.data && contact.contactPhone) {
    await api('POST', '/v1/appStoreReviewDetails', { data: { type: 'appStoreReviewDetails', attributes: { ...contact, notes: T.REVIEW_NOTES, demoAccountRequired: false }, relationships: { appStoreVersion: rel('appStoreVersions', v.id) } } });
    log('review contact and notes set, no demo account needed');
    return;
  }
  if (!has.data) {
    console.log('::warning::App Review contact missing: type a name, phone and email into App Review Information, then run "review" again for the notes');
    return;
  }
  await api('PATCH', `/v1/appStoreReviewDetails/${has.data.id}`, { data: { type: 'appStoreReviewDetails', id: has.data.id, attributes: { ...contact, notes: T.REVIEW_NOTES, demoAccountRequired: false } } });
  log('review notes set, no demo account needed');
}

/** Free, in every country but China mainland and South Korea. */
async function price() {
  const points = await all(`/v1/apps/${APP_ID}/appPricePoints?filter[territory]=USA&limit=200`);
  const free = points.data.find((p) => Number(p.attributes.customerPrice) === 0);
  if (!free) throw new Error('No free price point');
  await api('POST', '/v1/appPriceSchedules', {
    data: { type: 'appPriceSchedules', relationships: { app: rel('apps', APP_ID), baseTerritory: rel('territories', 'USA'), manualPrices: { data: [{ type: 'appPrices', id: '${p0}' }] } } },
    included: [{ type: 'appPrices', id: '${p0}', attributes: { startDate: null }, relationships: { appPricePoint: rel('appPricePoints', free.id) } }],
  });
  log('price: free');
  const terr = (await all('/v1/territories?limit=200')).data.map((t) => t.id);
  let have = null;
  try {
    have = (await get(`/v1/apps/${APP_ID}/appAvailabilityV2`)).data;
  } catch {}
  if (have) {
    const list = await all(`/v2/appAvailabilities/${have.id}/territoryAvailabilities?limit=200&include=territory`);
    for (const t of list.data) {
      const id = t.relationships?.territory?.data?.id;
      const want = !T.LEFT_OUT.includes(id);
      if (t.attributes.available !== want) await api('PATCH', `/v1/territoryAvailabilities/${t.id}`, { data: { type: 'territoryAvailabilities', id: t.id, attributes: { available: want } } });
    }
  } else {
    await api('POST', '/v2/appAvailabilities', {
      data: { type: 'appAvailabilities', attributes: { availableInNewTerritories: true }, relationships: { app: rel('apps', APP_ID), territoryAvailabilities: { data: terr.map((t) => ({ type: 'territoryAvailabilities', id: `\${${t}}` })) } } },
      included: terr.map((t) => ({ type: 'territoryAvailabilities', id: `\${${t}}`, attributes: { available: !T.LEFT_OUT.includes(t) }, relationships: { territory: rel('territories', t) } })),
    });
  }
  log(`available in ${terr.length - T.LEFT_OUT.length} of ${terr.length} countries and regions (not ${T.LEFT_OUT.join(', ')}), and new ones as Apple adds them`);
}

/** Uploads a file to Apple's upload operations and returns its MD5. */
async function upload(ops, bytes) {
  for (const op of ops) {
    const res = await fetch(op.url, {
      method: op.method,
      headers: Object.fromEntries((op.requestHeaders ?? []).map((h) => [h.name, h.value])),
      body: bytes.subarray(op.offset, op.offset + op.length),
    });
    if (!res.ok) throw new Error(`Upload ${res.status}: ${(await res.text()).slice(0, 200)}`);
  }
  return createHash('md5').update(bytes).digest('hex');
}

/** USA price point for a dollar price and its equalized price in every other territory. */
async function pricePoints(subId, usd) {
  const usa = await all(`/v1/subscriptions/${subId}/pricePoints?filter[territory]=USA&limit=200`);
  const base = usa.data.find((p) => p.attributes.customerPrice === usd || Number(p.attributes.customerPrice) === Number(usd));
  if (!base) throw new Error(`No USA price point at $${usd}`);
  const eq = await all(`/v1/subscriptionPricePoints/${base.id}/equalizations?limit=200&include=territory`);
  return [{ id: base.id, territory: 'USA' }, ...eq.data.map((p) => ({ id: p.id, territory: p.relationships.territory.data.id }))].filter((p) => !T.LEFT_OUT.includes(p.territory));
}

/** FlipUp Premium: the group, both plans with their text, prices, the $1 first month and a review screenshot. */
async function subs() {
  const S = T.SUBSCRIPTIONS;
  const groups = await get(`/v1/apps/${APP_ID}/subscriptionGroups?include=subscriptionGroupLocalizations`);
  let group = groups.data.find((g) => g.attributes.referenceName === S.group.referenceName);
  if (!group) {
    group = (await api('POST', '/v1/subscriptionGroups', { data: { type: 'subscriptionGroups', attributes: { referenceName: S.group.referenceName }, relationships: { app: rel('apps', APP_ID) } } })).data;
    log('group "FlipUp Premium" made');
  }
  const gl = await get(`/v1/subscriptionGroups/${group.id}/subscriptionGroupLocalizations`);
  if (!gl.data.some((l) => l.attributes.locale === 'en-US'))
    await api('POST', '/v1/subscriptionGroupLocalizations', { data: { type: 'subscriptionGroupLocalizations', attributes: { locale: 'en-US', name: S.group.name, customAppName: S.group.customAppName }, relationships: { subscriptionGroup: rel('subscriptionGroups', group.id) } } });
  const terr = (await all('/v1/territories?limit=200')).data.map((t) => t.id).filter((t) => !T.LEFT_OUT.includes(t));
  const shotFile = 'store/screenshots/review/premium.jpg';
  for (const plan of S.plans) {
    const existing = (await all(`/v1/subscriptionGroups/${group.id}/subscriptions?limit=50`)).data;
    let sub = existing.find((x) => x.attributes.productId === plan.productId);
    const attributes = { name: plan.name, familySharable: false, reviewNote: S.reviewNote, groupLevel: plan.level };
    if (!sub) {
      sub = (await api('POST', '/v1/subscriptions', { data: { type: 'subscriptions', attributes: { ...attributes, productId: plan.productId, subscriptionPeriod: plan.period }, relationships: { group: rel('subscriptionGroups', group.id) } } })).data;
      log(`${plan.productId} made`);
    } else {
      await api('PATCH', `/v1/subscriptions/${sub.id}`, { data: { type: 'subscriptions', id: sub.id, attributes } }).catch((e) => log(`${plan.productId}: ${e.message.slice(0, 160)}`));
    }
    const locs = await get(`/v1/subscriptions/${sub.id}/subscriptionLocalizations`);
    const loc = locs.data.find((l) => l.attributes.locale === 'en-US');
    if (loc) await api('PATCH', `/v1/subscriptionLocalizations/${loc.id}`, { data: { type: 'subscriptionLocalizations', id: loc.id, attributes: { name: plan.display, description: plan.about } } });
    else await api('POST', '/v1/subscriptionLocalizations', { data: { type: 'subscriptionLocalizations', attributes: { locale: 'en-US', name: plan.display, description: plan.about }, relationships: { subscription: rel('subscriptions', sub.id) } } });
    log(`${plan.productId}: shown as "${plan.display}", "${plan.about}"`);
    try {
      await api('POST', '/v1/subscriptionAvailabilities', { data: { type: 'subscriptionAvailabilities', attributes: { availableInNewTerritories: true }, relationships: { subscription: rel('subscriptions', sub.id), availableTerritories: { data: terr.map((t) => ({ type: 'territories', id: t })) } } } });
    } catch (e) {
      if (!/409|already/i.test(e.message)) throw e;
    }
    const priced = await all(`/v1/subscriptions/${sub.id}/prices?limit=200&include=territory`);
    const done = new Set(priced.data.map((p) => p.relationships?.territory?.data?.id));
    let n = 0;
    for (const p of await pricePoints(sub.id, plan.usd)) {
      if (done.has(p.territory)) continue;
      await api('POST', '/v1/subscriptionPrices', { data: { type: 'subscriptionPrices', attributes: { startDate: null, preserveCurrentPrice: false }, relationships: { subscription: rel('subscriptions', sub.id), subscriptionPricePoint: rel('subscriptionPricePoints', p.id), territory: rel('territories', p.territory) } } });
      n++;
    }
    log(`${plan.productId}: $${plan.usd} in the US and Apple's matching price in ${n} more places`);
    const offers = await all(`/v1/subscriptions/${sub.id}/introductoryOffers?limit=200&include=territory`);
    const offered = new Set(offers.data.map((o) => o.relationships?.territory?.data?.id));
    let m = 0;
    for (const p of await pricePoints(sub.id, S.intro.usd)) {
      if (offered.has(p.territory)) continue;
      await api('POST', '/v1/subscriptionIntroductoryOffers', {
        data: { type: 'subscriptionIntroductoryOffers', attributes: { duration: S.intro.duration, offerMode: S.intro.mode, numberOfPeriods: S.intro.periods, startDate: null }, relationships: { subscription: rel('subscriptions', sub.id), territory: rel('territories', p.territory), subscriptionPricePoint: rel('subscriptionPricePoints', p.id) } },
      });
      m++;
    }
    log(`${plan.productId}: first month for $${S.intro.usd} (or the local equal) in ${m} places`);
    const shot = await get(`/v1/subscriptions/${sub.id}/appStoreReviewScreenshot`).catch(() => ({ data: null }));
    if (!shot.data && !existsSync(shotFile)) log(`${plan.productId}: no review screenshot yet (${shotFile})`);
    else if (!shot.data) {
      const bytes = readFileSync(shotFile);
      const made = (await api('POST', '/v1/subscriptionAppStoreReviewScreenshots', { data: { type: 'subscriptionAppStoreReviewScreenshots', attributes: { fileName: 'premium.jpg', fileSize: bytes.length }, relationships: { subscription: rel('subscriptions', sub.id) } } })).data;
      const md5 = await upload(made.attributes.uploadOperations, bytes);
      await api('PATCH', `/v1/subscriptionAppStoreReviewScreenshots/${made.id}`, { data: { type: 'subscriptionAppStoreReviewScreenshots', id: made.id, attributes: { uploaded: true, sourceFileChecksum: md5 } } });
      log(`${plan.productId}: review screenshot uploaded`);
    }
  }
}

/** The screenshots in store/screenshots/6.9, in name order, replacing whatever the 6.9" set had. */
async function shots() {
  const dir = 'store/screenshots/6.9';
  const files = readdirSync(dir).filter((f) => f.endsWith('.jpg')).sort();
  if (!files.length) throw new Error(`No screenshots in ${dir}`);
  const v = await version();
  const locs = await get(`/v1/appStoreVersions/${v.id}/appStoreVersionLocalizations`);
  for (const l of locs.data) {
    const sets = await get(`/v1/appStoreVersionLocalizations/${l.id}/appScreenshotSets?include=appScreenshots`);
    let set = sets.data.find((x) => x.attributes.screenshotDisplayType === 'APP_IPHONE_67');
    if (!set) set = (await api('POST', '/v1/appScreenshotSets', { data: { type: 'appScreenshotSets', attributes: { screenshotDisplayType: 'APP_IPHONE_67' }, relationships: { appStoreVersionLocalization: rel('appStoreVersionLocalizations', l.id) } } })).data;
    for (const old of set.relationships?.appScreenshots?.data ?? []) await api('DELETE', `/v1/appScreenshots/${old.id}`);
    const ids = [];
    for (const f of files) {
      const bytes = readFileSync(join(dir, f));
      const made = (await api('POST', '/v1/appScreenshots', { data: { type: 'appScreenshots', attributes: { fileName: f, fileSize: statSync(join(dir, f)).size }, relationships: { appScreenshotSet: rel('appScreenshotSets', set.id) } } })).data;
      const md5 = await upload(made.attributes.uploadOperations, bytes);
      await api('PATCH', `/v1/appScreenshots/${made.id}`, { data: { type: 'appScreenshots', id: made.id, attributes: { uploaded: true, sourceFileChecksum: md5 } } });
      ids.push(made.id);
      log(`${l.attributes.locale}: ${f} uploaded`);
    }
    await api('PATCH', `/v1/appScreenshotSets/${set.id}/relationships/appScreenshots`, { data: ids.map((id) => ({ type: 'appScreenshots', id })) });
  }
}

const PARTS = { info, age, text, review, price, subs, shots };
async function apply() {
  const only = (process.env.ONLY ?? '').split(/\s+/).filter(Boolean);
  let failed = 0;
  for (const [name, part] of Object.entries(PARTS)) {
    if (only.length && !only.includes(name)) continue;
    console.log(`\n== ${name}`);
    try {
      await part();
    } catch (e) {
      failed++;
      console.log(`::error::${name}: ${e.message}`);
    }
  }
  if (failed) process.exit(1);
}

if (mode === 'read') await read();
else if (mode === 'apply') await apply();
else {
  console.error(`Unknown mode ${mode}`);
  process.exit(2);
}
