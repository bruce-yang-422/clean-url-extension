![Clean URL — remove tracking parameters and share clean links locally](browser-extension/store-assets/readme-banner.png)

# Clean URL｜乾淨連結

[繁體中文](README.md) | **English**

[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-install-1d9a82?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/clean-url%EF%BD%9C%E4%B9%BE%E6%B7%A8%E9%80%A3%E7%B5%90/ecfnblelamnokaknaepkjbhbckmakkka)
[![GitHub release](https://img.shields.io/github/v/release/bruce-yang-422/clean-url-extension?color=1d9a82)](https://github.com/bruce-yang-422/clean-url-extension/releases)
[![Web App](https://img.shields.io/badge/Web%20App-cleanlink.stack--base.com-2ec4a5)](https://cleanlink.stack-base.com/)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-555)
![No dependencies](https://img.shields.io/badge/dependencies-none-555)
[![License: MIT](https://img.shields.io/badge/license-MIT-555)](LICENSE)

Clean URL removes tracking parameters from URLs so you can copy and share a clean, short link. Everything happens on your device.

Shared links often carry ad click IDs, the sharer's account ID and campaign sources. That makes them long and messy, and can reveal more than you meant to share. Clean URL removes only parameters confirmed to be used for tracking. Product IDs, search filters, video timestamps and other functional parameters stay, so links keep working.

The project ships as a **Chrome/Edge extension** and an **offline-capable web app (PWA)**, both using the same cleaning rules.

**[Install extension](https://chromewebstore.google.com/detail/clean-url%EF%BD%9C%E4%B9%BE%E6%B7%A8%E9%80%A3%E7%B5%90/ecfnblelamnokaknaepkjbhbckmakkka)** ·
**[Open web app](https://cleanlink.stack-base.com/)** ·
**[Download v0.2.2 ZIP](https://github.com/bruce-yang-422/clean-url-extension/releases/download/v0.2.2/clean-url-extension-v0.2.2.zip)** ·
**[Privacy policy](https://cleanlink.stack-base.com/privacy.html)**

```text
https://shopee.tw/product-name-i.123.456?sp_atk=…&utm_source=line   →   https://shopee.tw/product/123/456
https://youtu.be/abcdefghijk?si=AbCdEf&t=42                          →   https://youtu.be/abcdefghijk?t=42
https://example.com/article?utm_source=x#intro:~:text=hello          →   https://example.com/article#intro
```

## Features

- **General tracking cleanup**: removes UTM tags, ad click IDs, newsletter and marketing-automation parameters, and `#:~:text=` text-highlight fragments.
- **Site-specific rules**: covers popular Taiwanese shopping sites and major social platforms, for example shortening Shopee, Coupang and Amazon product URLs so they point only to the product.
- **Keeps links working**: keeps search filters, product IDs, unknown parameters and anchors. Signed cloud-storage URLs are left untouched.
- **Context menu**: right-click a page or any link to copy its clean URL without opening the popup.
- **Editable result**: edit the clean link in the popup before copying it.
- **7 UI languages**: Traditional Chinese, Simplified Chinese, English, Japanese, Korean, Spanish and French, following the browser language.
- **Web app / PWA**: installable and works offline. On Android it can receive URLs from other apps' share menus.
- **Fully local**: no server, no data collection, no browsing history and no third-party dependencies.

## Getting started

### Install from the Chrome Web Store (recommended)

1. Open the [Chrome Web Store listing](https://chromewebstore.google.com/detail/clean-url%EF%BD%9C%E4%B9%BE%E6%B7%A8%E9%80%A3%E7%B5%90/ecfnblelamnokaknaepkjbhbckmakkka) and click **Add to Chrome**.
2. Edge users can open the same page and allow extensions from other stores when prompted.

### Install manually

1. Download [clean-url-extension-v0.2.2.zip](https://github.com/bruce-yang-422/clean-url-extension/releases/download/v0.2.2/clean-url-extension-v0.2.2.zip) and unzip it. See the [v0.2.2 release notes](https://github.com/bruce-yang-422/clean-url-extension/releases/tag/v0.2.2) for changes.
2. Open `chrome://extensions` (or `edge://extensions`) and turn on **Developer mode**.
3. Click **Load unpacked** and select the unzipped folder that contains `manifest.json`.

### Use the web app

Open [cleanlink.stack-base.com](https://cleanlink.stack-base.com/) to use it right away, or install it with **Install app** or **Add to Home Screen** from the browser menu. After the first online visit, it works offline.

### Usage

| Method | How |
| --- | --- |
| Toolbar popup | Click the Clean URL icon, review or edit the clean link, then click **Copy clean link**. |
| Context menu (page) | Right-click a page and choose **Copy clean link of this page**. The icon briefly shows ✓. |
| Context menu (link) | Right-click any link and choose **Copy clean link address**, without opening the link. |
| Web app | Paste a URL and click **Copy clean link**. |
| Share menu (Android) | After installing the PWA, choose Clean URL from another app's share menu. |

The UI follows Chrome's display language (`chrome://settings/languages`); restart Chrome after changing it. PWAs on iPhone and iPad cannot receive shared content, so paste the URL instead.

## Cleaning rules

All rules live in [`url-cleaner.js`](shared/url-cleaner.js), shared by the extension and the web app.

### General rules

Applied to every site. Parameter names are case-insensitive. The list is based on the [AdGuard URL Tracking filter](https://github.com/AdguardTeam/AdguardFilters/tree/master/TrackParamFilter).

| Category | Parameters |
| --- | --- |
| UTM | `utm_*` |
| Ad click IDs | `gclid` `gbraid` `wbraid` `dclid` `gclsrc` `gad_source` `gad_campaignid` `fbclid` `msclkid` `ttclid` `twclid` `igshid` `yclid` `ysclid` `li_fat_id` `epik` `irclickid` `rdt_cid` `sccid` `tblci` `dicbo` and more |
| Shopping source | `srsltid` (Google Shopping) |
| LINE user ID | `luid` (when the value is a LINE user ID), `line_uid` |
| Analytics | `_ga` `_gl` `mtm_*` `pk_*` `piwik_*` `s_cid` `s_kwcid` `ef_id` `xtor` `at_*` `wt_mc` |
| Email & marketing automation | `mc_cid` `mc_eid` `mc_tc` `mkt_tok` `_hsenc` `_hsmi` `__hs*` `hsa_*` `hsctatracking` `elq*` `_kx` `vero_*` `oly_*` `ml_subscriber*` `bsft_*` `ck_subscriber_id` `vgo_ee` |
| Affiliate & app attribution | `cjevent` `sscid` `tduid` `ranmid` `raneaid` `ransiteid` `_branch_*` `adjust_*` `adj_*` |
| Text fragment | `#:~:text=…` (a preceding anchor is kept) |

### Site-specific rules

Applied only on the listed domains, and never to URLs that contain credentials or use a non-standard port.

| Site | Rule |
| --- | --- |
| Shopee | Product URLs become `/product/<shop>/<item>` and categories become `c-cat.<id>`. Removes `sp_atk` `xptdk` `publish_id` `uls_trackid` `incoming_source` `smtt` `deep_and_web`, image selection `image_ids` and preselected variants `extraParams`. Drops `entryPoint=ShopByPDP` on shop pages opened from a product. Product pages also drop `gads_t_sig`, `mmp_pid` and `exp_group=rollout`. |
| momo | Product pages (including mobile `m.momoshop.com.tw/goods.momo`) drop known ad and search entry markers such as `osm` `mdiv` `Area` `oid` `cid` `kw` in known formats. Keeps campaign codes `lpn`, brand search filters and TV product codes. |
| PChome 24h | Product pages `/prod/…` drop the entire query string. This takes precedence over signature protection. |
| Coupang | Product URLs become `/products/<id>`. Removes variant, vendor and search attribution parameters. |
| Books.com.tw / Rakuten (TW & JP) / Yahoo Shopping | `loc` `sloc` / `l-id` `s-id` `scid` / `co_servername` `co_servername2` `hpp` |
| Amazon | Product URLs become `/dp/<ASIN>`. Removes `ref` `pd_rd_*` `pf_rd_*` `tag` `spLa` `social_share` and more; keeps variant parameters `th` and `psc`. |
| eBay | Product URLs become `/itm/<id>`. Removes `itmmeta` `itmprp` `amdata` `mkcid` `trksid` `hash` and more; keeps variant `var` and search `_nkw`. |
| AliExpress / Taobao / Tmall | `spm` `scm` `pvid` `algo_pvid` `aff_*` `ali_trackid` `abbucket` `sp_tk` and more |
| Google Search | Removes `ved` `ei` `sei` `sca_esv` `oq` `pq` `gs_lp` and more; keeps `q` and `tbm`. |
| Facebook | `mibextid` `rdid` `__cft__` `__tn__` `eav` `paipv` `fref` `hc_ref` `notif_id` `notif_t` `acontext` and more |
| Instagram / Threads | `igsh` and more. Threads posts also drop `xmt` and `slof`. |
| X (Twitter) | `s` `ref_src`. Status pages (including `/i/web/status/…`) also drop `t`. |
| YouTube / Spotify | `si` `pp` `feature`. Keeps timestamp `t` and playlist `list`. |
| TikTok / Reddit / LinkedIn / Bilibili | `_r` `_t` `is_from_webapp` / `share_id` / `trk*` `rcm` `lici` / `spm_id_from` `vd_source` and more |
| Steam / Medium / Substack / Twitch / GitHub | `snr` `curator_clanid` / `source` (keeps `sk`) / `r` `triedRedirect` / `tt_medium` `tt_content` / `notification_referrer_id` |
| Apple services / Netflix | `itscg` `itsct` (keeps track `i` and locale `l`) / title and watch pages drop `trackId` `tctx` (keeps `jbv`) |

Other sites, such as PTT and Dcard, use the general rules.

### What is kept, and limitations

- Remaining parameters keep their original order, duplicates and encoding. The URL is never rebuilt, and already-clean URLs stay unchanged.
- URLs containing `X-Amz-Signature`, `X-Goog-Signature`, `X-Oss-Signature`, `q-signature`, `Signature` or `sig` are left intact (except PChome product pages). This check does not recognize every signature format.
- HTTP and HTTPS only. Short links are not expanded, redirects are not followed, URLs nested inside other URLs are not cleaned, and the current tab is never changed.

## Permissions & privacy

| Permission | Purpose |
| --- | --- |
| `activeTab` | Read the current tab's URL when the popup opens. |
| `clipboardWrite` | Write the result to the clipboard when you copy. The clipboard is never read. |
| `contextMenus` | Provide context menu items. A page or link URL is read only when you click one. |
| `offscreen` | Write to the clipboard from the context menu through a hidden internal page. |

Installing shows no extra permission warnings. The extension injects no content scripts, has no access to all sites, runs no analytics and stores no URLs or history. See the [privacy policy](https://cleanlink.stack-base.com/privacy.html) for details.

## Development

Requires Node.js 22 or later. There are no third-party dependencies and no build step: the source files are what ships.

| Command | Description |
| --- | --- |
| `npm test` | Run unit and site-matrix tests. |
| `npm run check` | Syntax-check every script. |
| `npm run package` | Run checks and tests, then build `browser-extension/dist/` and `browser-extension/release/clean-url-extension-v<version>.zip` and delete older ZIPs. Never pushes or publishes. |
| `npm run build:web` | Build the static web app into `web-dist/`. |
| `npm run test:web` | Test the web app in a real browser. Run `build:web` first. |

```powershell
npm test
npm run package

# Web app browser test
npm run build:web
$env:BROWSER_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
npm run test:web                             # GitHub Pages project subpath
$env:WEB_BASE_PATH = '/'; npm run test:web   # custom-domain root
```

The extension browser test [`scripts/browser-check.mjs`](scripts/browser-check.mjs) needs a Chromium build that supports `--load-extension`. Stable Chrome dropped support for it in version 137.

```powershell
$env:BROWSER_PATH = 'C:\path\to\chromium\chrome.exe'
$env:EXTENSION_PATH = (Resolve-Path browser-extension/dist).Path
node scripts/browser-check.mjs
```

### Test coverage

- **Core**: Unicode and raw encoding, duplicate and empty parameters, long URLs, fragments, signatures and unsupported schemes.
- **Site matrix** [`tests/fixtures/site-matrix.json`](tests/fixtures/site-matrix.json): 38 sites and services plus 4 general categories, 89 scenarios in all. Each scenario checks the expected result, general cleanup, signature protection, and that cleaning twice gives the same result.
- **i18n**: completeness of UI strings and `_locales` for all 7 languages.
- **PWA**: service worker cache scope, offline reload and share target.

### Deploying the web app

GitHub Pages serves the root of `main` (Settings → Pages → Deploy from a branch → `main` / `(root)`), and `.nojekyll` serves files as they are. The custom domain `cleanlink.stack-base.com` is a DNS CNAME to `bruce-yang-422.github.io` with HTTPS enabled. All assets use relative paths, so GitHub Pages project subpaths work too. Offline and install features require HTTPS or localhost.

### Project structure

```text
├── browser-extension/
│   ├── src/                       Manifest, popup, background, locales and extension icons
│   ├── dist/                      Built extension for loading in the browser
│   ├── release/                   Release ZIPs
│   └── store-assets/              Store badge, promo images and localized screenshots
├── docs/                          Privacy policy and rule update SOP
├── shared/url-cleaner.js          Shared URL cleaning core
├── index.html, privacy.html       Website entry pages
├── web/                           Website JS, CSS and PWA manifest
├── sw.js                          Root-scoped offline cache and share target
├── icons/                         Web app and shared icons
├── scripts/                       Packaging, build and browser tests
└── tests/                         Automated tests
```

## Getting help & contributing

- **Report a problem or suggest a rule**: open an [issue](https://github.com/bruce-yang-422/clean-url-extension/issues) with the original URL and the result you expected. Replace personal identifiers, tokens and other sensitive values with fake ones first.
- **Add or change a cleaning rule**: read the [rule update SOP](docs/rules-update-sop.md) (in Traditional Chinese) first. Each rule needs test cases for what should be removed and what should be kept, and must pass `npm run check` and `npm test` before you submit it.
- **Changelog**: see [Releases](https://github.com/bruce-yang-422/clean-url-extension/releases) for the changes in each version.

Clean URL is developed and maintained by [Bruce Yang](https://github.com/bruce-yang-422).

## License

This project is licensed under the [MIT License](LICENSE). You are free to use, modify and distribute it, provided you keep the original copyright notice and license.
