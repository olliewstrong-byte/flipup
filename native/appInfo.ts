// Every name, id and link the iPhone app needs, in one place. app.config.ts reads this file and so
// does the app, so a change here reaches the build, the store listing notes and the screens at once.
// Nothing in here is a secret: keys and tokens live in GitHub and EAS secrets, never in the repo.

export const APP_INFO = {
  /** The name under the icon on the home screen. */
  displayName: 'FlipUp',
  /** The App Store name (30 characters at most). */
  storeName: 'FlipUp: Poker with Friends',
  /** The App Store subtitle (30 characters at most). */
  storeSubtitle: 'Variants and party nights',

  /** The bundle ID in Clodex Studios' Apple Developer account (27 Dec 2026; the TestFlight builds before it were `com.goodwin.flipup` on another team). */
  bundleId: 'com.clodexstudios.flipup',

  /** The EAS project ID on the owner's own Expo account. Made by the first build on the clodex-studios Expo account, 27 Dec 2026. */
  easProjectId: '014db41e-4c91-4cf3-931c-4b5a3e36941e',

  /** The App Store id (App Store Connect > General > App Information), for the share link and the rating page. */
  appStoreId: '6852742004',

  /** The old one-time Premium purchase. No longer sold; people who bought it keep Premium for good. */
  premiumProductId: 'flipup.premium.unlock',
  /**
   * FlipUp Premium as auto-renewing subscriptions, one subscription group ("FlipUp Premium") in App Store Connect:
   * monthly at $7.00 and yearly at $50.00. Each has an introductory offer: pay up front, $1.00 for the first month (the owner's call, 15 Nov 2026: App Store Connect's shortest pay-up-front offer is a month, so the planned 14 days can't be set). The prices on screen always come from the App Store. TODO(owner): make both in App Store
   * Connect with these ids and offers before the next build (docs/APP_STORE.md).
   */
  premiumMonthlyId: 'flipup.premium.monthly',
  premiumYearlyId: 'flipup.premium.yearly',

  /** The server the app talks to (the Cloudflare Worker that also serves playflipup.com). */
  apiOrigin: 'https://playflipup.com',
  /** Public pages the store listing and the app link to. */
  privacyUrl: 'https://playflipup.com/privacy',
  supportUrl: 'https://playflipup.com/support',
  /** Terms of use for the subscriptions: Apple's standard licence agreement (App Store Review 3.1.2 asks for a link). */
  termsUrl: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',

  supportEmail: 'support@playflipup.com',

  /** The oldest iOS the app runs on. */
  iosDeploymentTarget: '18.0',
} as const;
