![Clean URL｜乾淨連結：移除追蹤參數，在本機分享乾淨連結](browser-extension/store-assets/readme-banner.png)

# Clean URL｜乾淨連結

**繁體中文** | [English](README.en.md)

[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-%E5%AE%89%E8%A3%9D-1d9a82?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/clean-url%EF%BD%9C%E4%B9%BE%E6%B7%A8%E9%80%A3%E7%B5%90/ecfnblelamnokaknaepkjbhbckmakkka)
[![GitHub release](https://img.shields.io/github/v/release/bruce-yang-422/clean-url-extension?color=1d9a82)](https://github.com/bruce-yang-422/clean-url-extension/releases)
[![網頁版](https://img.shields.io/badge/%E7%B6%B2%E9%A0%81%E7%89%88-cleanlink.stack--base.com-2ec4a5)](https://cleanlink.stack-base.com/)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-555)
![No dependencies](https://img.shields.io/badge/dependencies-none-555)
[![License: MIT](https://img.shields.io/badge/license-MIT-555)](LICENSE)

Clean URL 會移除網址中的追蹤參數，產生乾淨、簡短的連結供你複製分享。整個過程都在你的裝置上完成。

分享連結時，網址常夾帶廣告點擊 ID、分享者帳號、行銷活動來源等資訊，不但又長又亂，也可能透露你不想公開的內容。Clean URL 只移除已確認是追蹤用途的參數，商品編號、搜尋條件、影片時間點等功能參數都會保留，避免把連結清壞。

本專案提供 **Chrome／Edge 擴充功能**與**可離線使用的網頁版（PWA）**，兩者共用同一套清理規則。

**[安裝擴充功能](https://chromewebstore.google.com/detail/clean-url%EF%BD%9C%E4%B9%BE%E6%B7%A8%E9%80%A3%E7%B5%90/ecfnblelamnokaknaepkjbhbckmakkka)** ·
**[開啟網頁版](https://cleanlink.stack-base.com/)** ·
**[下載 v0.2.2 ZIP](https://github.com/bruce-yang-422/clean-url-extension/releases/download/v0.2.2/clean-url-extension-v0.2.2.zip)** ·
**[隱私權政策](https://cleanlink.stack-base.com/privacy.html)**

```text
https://shopee.tw/商品名稱-i.123.456?sp_atk=…&utm_source=line   →   https://shopee.tw/product/123/456
https://youtu.be/abcdefghijk?si=AbCdEf&t=42                       →   https://youtu.be/abcdefghijk?t=42
https://example.com/article?utm_source=x#intro:~:text=hello       →   https://example.com/article#intro
```

## 功能特色

- **通用追蹤清理**：移除 UTM、廣告點擊 ID、電子報與行銷自動化參數，以及 `#:~:text=` 文字醒目標示片段。
- **網站專屬規則**：涵蓋台灣常見電商與主流社群平台，例如把蝦皮、酷澎、Amazon 的商品網址縮短成只指向商品本身。
- **不把連結清壞**：保留搜尋條件、商品編號、未知參數與錨點。含雲端儲存簽章的連結會整條保留。
- **右鍵選單**：在網頁或任一連結上按右鍵，就能直接複製乾淨網址，不必開啟彈窗。
- **可編輯結果**：在彈窗中可以先修改乾淨連結，再複製。
- **7 種介面語言**：繁體中文、簡體中文、英文、日文、韓文、西班牙文、法文，依瀏覽器語言自動切換。
- **網頁版／PWA**：可安裝、可離線使用。在 Android 上，可從其他 App 的分享選單直接傳入網址。
- **完全本機處理**：沒有伺服器，不收集資料，不保存瀏覽紀錄，也沒有第三方相依套件。

## 快速開始

### 從 Chrome 線上應用程式商店安裝（建議）

1. 開啟 [Clean URL｜乾淨連結商店頁面](https://chromewebstore.google.com/detail/clean-url%EF%BD%9C%E4%B9%BE%E6%B7%A8%E9%80%A3%E7%B5%90/ecfnblelamnokaknaepkjbhbckmakkka)，點選「加到 Chrome」。
2. Edge 使用者請開啟同一頁面，依提示允許安裝其他商店的擴充功能。

### 手動安裝

1. 下載 [clean-url-extension-v0.2.2.zip](https://github.com/bruce-yang-422/clean-url-extension/releases/download/v0.2.2/clean-url-extension-v0.2.2.zip) 並解壓縮。這一版的變更請見 [v0.2.2 發布說明](https://github.com/bruce-yang-422/clean-url-extension/releases/tag/v0.2.2)。
2. 開啟 `chrome://extensions`（Edge 為 `edge://extensions`），啟用「開發人員模式」。
3. 點選「載入未封裝項目」，選取解壓縮後含有 `manifest.json` 的資料夾。

### 使用網頁版

直接開啟 [cleanlink.stack-base.com](https://cleanlink.stack-base.com/) 即可使用。你也可以從瀏覽器選單選擇「安裝應用程式」或「加入主畫面」。第一次連線完成後，就能離線清理網址。

### 使用方式

| 方式 | 操作 |
| --- | --- |
| 工具列彈窗 | 點選工具列的 Clean URL 圖示，確認或編輯乾淨連結後，按「複製乾淨連結」。 |
| 右鍵選單（頁面） | 在網頁上按右鍵，選擇「複製此頁的乾淨連結」。完成後圖示會短暫顯示 ✓。 |
| 右鍵選單（連結） | 在任一連結上按右鍵，選擇「複製連結的乾淨網址」，不必先點開連結。 |
| 網頁版 | 貼上網址，按「複製乾淨連結」。 |
| 分享選單（Android） | 安裝 PWA 後，在其他 App 的分享選單選取 Clean URL。 |

介面語言跟隨 Chrome 的顯示語言（`chrome://settings/languages`），變更後重新啟動 Chrome 即可。iPhone／iPad 上的 PWA 無法接收分享內容，請改為貼上網址。

## 清理規則

所有規則集中在 [`url-cleaner.js`](shared/url-cleaner.js)，擴充功能與網頁版共用。

### 通用規則

套用於所有網站，參數名稱不分大小寫。名單參考 [AdGuard URL Tracking filter](https://github.com/AdguardTeam/AdguardFilters/tree/master/TrackParamFilter)。

| 類別 | 參數 |
| --- | --- |
| UTM | `utm_*` |
| 廣告點擊 ID | `gclid` `gbraid` `wbraid` `dclid` `gclsrc` `gad_source` `gad_campaignid` `fbclid` `msclkid` `ttclid` `twclid` `igshid` `yclid` `ysclid` `li_fat_id` `epik` `irclickid` `rdt_cid` `sccid` `tblci` `dicbo` 等 |
| 購物來源 | `srsltid`（Google 購物） |
| LINE 使用者 ID | `luid`（值為 LINE 使用者 ID 格式時）、`line_uid` |
| 分析 | `_ga` `_gl` `mtm_*` `pk_*` `piwik_*` `s_cid` `s_kwcid` `ef_id` `xtor` `at_*` `wt_mc` |
| 電子報與行銷自動化 | `mc_cid` `mc_eid` `mc_tc` `mkt_tok` `_hsenc` `_hsmi` `__hs*` `hsa_*` `hsctatracking` `elq*` `_kx` `vero_*` `oly_*` `ml_subscriber*` `bsft_*` `ck_subscriber_id` `vgo_ee` |
| 聯盟行銷與 App 歸因 | `cjevent` `sscid` `tduid` `ranmid` `raneaid` `ransiteid` `_branch_*` `adjust_*` `adj_*` |
| 文字片段 | `#:~:text=…`（保留前方的一般錨點） |

### 網站專屬規則

只在指定網域生效。網址帶有帳號密碼或使用非標準連接埠時不會套用。

| 網站 | 規則 |
| --- | --- |
| 蝦皮 | 商品網址縮短為 `/product/賣場ID/商品ID`，分類縮短為 `c-cat.分類ID`。移除 `sp_atk` `xptdk` `publish_id` `uls_trackid` `incoming_source` `smtt` `deep_and_web`、圖片選取 `image_ids` 與規格預選 `extraParams`。從商品頁進入賣場時，移除 `entryPoint=ShopByPDP`。商品頁另移除 `gads_t_sig`、`mmp_pid` 與 `exp_group=rollout`。 |
| momo | 商品頁（含手機版 `m.momoshop.com.tw/goods.momo`）移除廣告導流與搜尋入口版位，例如已知格式的 `osm` `mdiv` `Area` `oid` `cid` `kw`。活動頁保留 `lpn`，品牌搜尋條件與購物台品號也會保留。 |
| PChome 24h | 商品頁 `/prod/…` 移除全部查詢參數，優先於簽章保護。 |
| 酷澎 | 商品網址縮短為 `/products/商品ID`，移除規格、賣家與搜尋歸因參數。 |
| 博客來／樂天（台灣・日本）／Yahoo 購物 | `loc` `sloc`／`l-id` `s-id` `scid`／`co_servername` `co_servername2` `hpp` |
| Amazon | 商品網址縮短為 `/dp/商品編號`，移除 `ref` `pd_rd_*` `pf_rd_*` `tag` `spLa` `social_share` 等，保留規格參數 `th` `psc`。 |
| eBay | 商品網址縮短為 `/itm/商品編號`，移除 `itmmeta` `itmprp` `amdata` `mkcid` `trksid` `hash` 等，保留規格 `var` 與搜尋條件 `_nkw`。 |
| AliExpress／淘寶／天貓 | `spm` `scm` `pvid` `algo_pvid` `aff_*` `ali_trackid` `abbucket` `sp_tk` 等 |
| Google 搜尋 | 移除 `ved` `ei` `sei` `sca_esv` `oq` `pq` `gs_lp` 等，保留 `q` `tbm`。 |
| Facebook | `mibextid` `rdid` `__cft__` `__tn__` `eav` `paipv` `fref` `hc_ref` `notif_id` `notif_t` `acontext` 等 |
| Instagram／Threads | `igsh` 等。Threads 貼文另移除 `xmt` `slof`。 |
| X（Twitter） | `s` `ref_src`。貼文頁（含 `/i/web/status/…`）另移除 `t`。 |
| YouTube／Spotify | `si` `pp` `feature`。保留時間點 `t` 與播放清單 `list`。 |
| TikTok／Reddit／LinkedIn／Bilibili | `_r` `_t` `is_from_webapp`／`share_id`／`trk*` `rcm` `lici`／`spm_id_from` `vd_source` 等 |
| Steam／Medium／Substack／Twitch／GitHub | `snr` `curator_clanid`／`source`（保留 `sk`）／`r` `triedRedirect`／`tt_medium` `tt_content`／`notification_referrer_id` |
| Apple 服務／Netflix | `itscg` `itsct`（保留曲目 `i` 與語系 `l`）／影片頁移除 `trackId` `tctx`（保留 `jbv`） |

PTT、Dcard 等其他網站套用通用規則。

### 保留原則與限制

- 剩餘參數維持原本的順序、重複值與編碼，不會重新組合整段網址。已經乾淨的網址維持原樣。
- 偵測到 `X-Amz-Signature`、`X-Goog-Signature`、`X-Oss-Signature`、`q-signature`、`Signature` 或 `sig` 時，整條連結保留不動（PChome 商品頁除外）。這項檢查無法辨識所有簽章格式。
- 只支援 HTTP／HTTPS。不展開短網址、不追蹤轉址、不清理網址中夾帶的其他網址，也不會改動目前分頁。

## 權限與隱私

| 權限 | 用途 |
| --- | --- |
| `activeTab` | 開啟彈窗時讀取目前分頁的網址。 |
| `clipboardWrite` | 按下複製時寫入剪貼簿，不讀取剪貼簿內容。 |
| `contextMenus` | 提供右鍵選單，只在點選時讀取該頁面或連結的網址。 |
| `offscreen` | 從右鍵選單複製時，透過不可見的內部頁面寫入剪貼簿。 |

安裝時不會出現額外的權限警告。擴充功能不注入網頁內容、不存取所有網站、沒有分析追蹤，也不儲存任何網址或瀏覽紀錄。詳情請參閱[隱私權政策](https://cleanlink.stack-base.com/privacy.html)。

## 開發

需要 Node.js 22 以上。本專案沒有第三方相依套件，也沒有建置步驟，原始碼就是實際執行的檔案。

| 指令 | 說明 |
| --- | --- |
| `npm test` | 執行單元測試與網站矩陣測試。 |
| `npm run check` | 檢查所有腳本的語法。 |
| `npm run package` | 先執行檢查與測試，再產生 `browser-extension/dist/` 與 `browser-extension/release/clean-url-extension-v版本.zip`，並刪除舊版 ZIP。不會推送或發布。 |
| `npm run build:web` | 將網頁版靜態檔輸出到 `web-dist/`。 |
| `npm run test:web` | 以真實瀏覽器測試網頁版，需先執行 `build:web`。 |

```powershell
npm test
npm run package

# 網頁版瀏覽器測試
npm run build:web
$env:BROWSER_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
npm run test:web                             # GitHub Pages 子路徑
$env:WEB_BASE_PATH = '/'; npm run test:web   # 自訂網域根路徑
```

擴充功能的真實瀏覽器測試 [`scripts/browser-check.mjs`](scripts/browser-check.mjs) 需要支援 `--load-extension` 的 Chromium 測試版本。一般版 Chrome 從 137 版起已不支援這個參數。

```powershell
$env:BROWSER_PATH = 'C:\path\to\chromium\chrome.exe'
$env:EXTENSION_PATH = (Resolve-Path browser-extension/dist).Path
node scripts/browser-check.mjs
```

### 測試範圍

- **核心**：中文與原始編碼、重複與空值參數、長網址、片段、簽章，以及不支援的協定。
- **網站矩陣** [`tests/fixtures/site-matrix.json`](tests/fixtures/site-matrix.json)：38 組網站／服務與 4 類通用規則，共 89 種情境。每種情境都會驗證預期結果、通用參數清理、簽章保護，以及重複清理後結果不變。
- **多語系**：7 種語言的介面文字與 `_locales` 完整性。
- **PWA**：Service Worker 快取範圍、離線載入與分享接收。

### 部署網頁版

GitHub Pages 從 `main` 分支的根目錄發布（Settings → Pages → Deploy from a branch → `main`／`(root)`），`.nojekyll` 讓檔案以原樣提供。自訂網域 `cleanlink.stack-base.com` 以 DNS CNAME 指向 `bruce-yang-422.github.io`，並啟用 HTTPS。所有資源都使用相對路徑，因此 GitHub Pages 的專案子路徑也能正常運作。離線與安裝功能需要 HTTPS 或 localhost。

### 專案結構

```text
├── browser-extension/
│   ├── src/                       Manifest、彈窗、背景程式、語系與專用圖示
│   ├── dist/                      建置後供瀏覽器載入的擴充功能
│   ├── release/                   發布用 ZIP
│   └── store-assets/              商店徽章、宣傳圖與多語系截圖
├── docs/                          隱私權政策與規則更新 SOP
├── shared/url-cleaner.js          共用網址清理核心
├── index.html, privacy.html       網站頁面入口
├── web/                           網頁 JS、CSS 與 PWA manifest
├── sw.js                          網站根範圍的離線快取與分享接收
├── icons/                         網頁版與共用圖示
├── scripts/                       打包、建置與瀏覽器測試
└── tests/                         自動化測試
```

## 問題回報與貢獻

- **回報問題或建議規則**：請到 [Issues](https://github.com/bruce-yang-422/clean-url-extension/issues) 提出，並附上原始網址與預期結果。請先把個人識別碼、權杖等敏感資料換成假值。
- **新增或調整清理規則**：請先閱讀 [清理規則更新 SOP](docs/rules-update-sop.md)。每條規則都要附上應清理與應保留的測試案例，並在送出前通過 `npm run check` 與 `npm test`。
- **版本紀錄**：各版變更請見 [Releases](https://github.com/bruce-yang-422/clean-url-extension/releases)。

本專案由 [Bruce Yang](https://github.com/bruce-yang-422) 開發與維護。

## 授權

本專案採用 [MIT 授權條款](LICENSE)。你可以自由使用、修改與散布，但須保留原始的著作權聲明與授權條款。
