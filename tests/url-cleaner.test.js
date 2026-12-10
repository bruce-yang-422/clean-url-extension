import test from "node:test";
import assert from "node:assert/strict";
import { cleanUrl } from "../shared/url-cleaner.js";

// All identifiers and values below are synthetic fixtures.
const cases = [
  ["通用追蹤參數不受網域限制", "https://example.com/?id=42&utm_source=mail&gad_source=1&gad_campaignid=7&srsltid=test", "https://example.com/?id=42", 4],
  ["大小寫與編碼名稱", "https://example.com/?UTM_Source=x&%66bclid=y&Keep=Yes", "https://example.com/?Keep=Yes", 2],
  ["重複參數逐項清理", "https://example.com/?utm_source=a&id=1&utm_source=b&id=2&fbclid=c", "https://example.com/?id=1&id=2", 3],
  ["空值追蹤參數", "https://example.com/?utm_source&x=&utm_medium=", "https://example.com/?x=", 2],
  ["未知參數不誤刪", "https://example.com/?ref=a&source=b&spm=c&id=1&keyword=tea&utm_term=x", "https://example.com/?ref=a&source=b&spm=c&id=1&keyword=tea", 1],
  ["原始編碼與順序不變", "https://EXAMPLE.com:443/a%2fb?q=a%20b&x=~&q=a+b#part", "https://EXAMPLE.com:443/a%2fb?q=a%20b&x=~&q=a+b#part", 0],
  ["中文與編碼不變", "https://example.com/商品?q=測試%20資料&fbclid=test&token=a%2Fb%3D#規格", "https://example.com/商品?q=測試%20資料&token=a%2Fb%3D#規格", 1],
  ["片段內參數不清理", "https://example.com/#/search?utm_source=keep", "https://example.com/#/search?utm_source=keep", 0],
  ["query 清理後完整保留片段", "https://example.com/?gclid=x#/?utm_source=keep", "https://example.com/#/?utm_source=keep", 1],
  ["空查詢保持原樣", "https://example.com/?#", "https://example.com/?#", 0],
  ["空白 query 項目保留", "https://example.com/?a=1&&utm_source=x&b=2&", "https://example.com/?a=1&&b=2&", 1],
  ["蝦皮大整數 ID 不失真", "https://shopee.tw/title-i.90071992547409931.90071992547409933", "https://shopee.tw/product/90071992547409931/90071992547409933", 0],
  ["蝦皮 www 與尾端斜線", "https://www.shopee.tw/title-i.123.456/", "https://www.shopee.tw/product/123/456", 0],
  ["蝦皮不完整商品 ID 不改路徑", "https://shopee.tw/title-i.123.456extra", "https://shopee.tw/title-i.123.456extra", 0],
  ["蝦皮非商品路徑不改寫", "https://shopee.tw/blog/title-i.123.456", "https://shopee.tw/blog/title-i.123.456", 0],
  ["蝦皮仿冒網域不套用", "https://shopee.tw.example.com/title-i.123.456", "https://shopee.tw.example.com/title-i.123.456", 0],
  ["蝦皮非標準連接埠不改寫", "https://shopee.tw:444/title-i.123.456", "https://shopee.tw:444/title-i.123.456", 0],
  ["蝦皮空查詢與片段保留", "https://shopee.tw/title-i.123.456?#", "https://shopee.tw/product/123/456?#", 0],
  ["蝦皮單層分類", "https://shopee.tw/title-cat.1", "https://shopee.tw/c-cat.1", 0],
  ["蝦皮雙層分類", "https://shopee.tw/title-cat.1.2/", "https://shopee.tw/c-cat.1.2", 0],
  ["蝦皮無效分類 ID 保留", "https://shopee.tw/title-cat.1.bad", "https://shopee.tw/title-cat.1.bad", 0],
  ["蝦皮未知分類層級保留", "https://shopee.tw/title-cat.1.2.3.4", "https://shopee.tw/title-cat.1.2.3.4", 0],
  ["蝦皮商品規格包裝清理", 'https://shopee.tw/product/123/456?extraParams={"display_model_id":789}', "https://shopee.tw/product/123/456", 1],
  ["蝦皮規格選取邏輯清理", 'https://shopee.tw/title-i.123.456?extraParams={"model_selection_logic":3,"display_model_id":"789"}&page=2', "https://shopee.tw/product/123/456?page=2", 1],
  ["規格包裝未知欄位保留", 'https://shopee.tw/product/123/456?extraParams={"display_model_id":789,"other":1}', 'https://shopee.tw/product/123/456?extraParams={"display_model_id":789,"other":1}', 0],
  ["規格包裝無效 JSON 保留", "https://shopee.tw/product/123/456?extraParams=invalid", "https://shopee.tw/product/123/456?extraParams=invalid", 0],
  ["規格 ID 無效值保留", 'https://shopee.tw/product/123/456?extraParams={"display_model_id":null}', 'https://shopee.tw/product/123/456?extraParams={"display_model_id":null}', 0],
  ["缺少規格 ID 不清理", 'https://shopee.tw/product/123/456?extraParams={"model_selection_logic":3}', 'https://shopee.tw/product/123/456?extraParams={"model_selection_logic":3}', 0],
  ["無效選取邏輯保留", 'https://shopee.tw/product/123/456?extraParams={"display_model_id":789,"model_selection_logic":null}', 'https://shopee.tw/product/123/456?extraParams={"display_model_id":789,"model_selection_logic":null}', 0],
  ["非商品頁不清理規格包裝", 'https://shopee.tw/search?extraParams={"display_model_id":789}', 'https://shopee.tw/search?extraParams={"display_model_id":789}', 0],
  ["其他網站不清理規格包裝", 'https://example.com/product/123?extraParams={"display_model_id":789}', 'https://example.com/product/123?extraParams={"display_model_id":789}', 0],
  ["賣場未知入口保留", "https://shopee.tw/test_shop?categoryId=1&entryPoint=Other&itemId=2", "https://shopee.tw/test_shop?categoryId=1&entryPoint=Other&itemId=2", 0],
  ["搜尋頁不套用賣場規則", "https://shopee.tw/search?categoryId=1&entryPoint=ShopByPDP&itemId=2", "https://shopee.tw/search?categoryId=1&entryPoint=ShopByPDP&itemId=2", 0],
  ["momo 商品廣告來源", "https://www.momoshop.com.tw/product/123?osm=Ad01&content=personallist01&mdiv=category&cc1=", "https://www.momoshop.com.tw/product/123", 4],
  ["momo 搜尋來源清理", "https://www.momoshop.com.tw/product/123?Area=search&mdiv=100&oid=1_2&cid=index&kw=test&ecTagNos=", "https://www.momoshop.com.tw/product/123", 6],
  ["momo 未知參數與活動標記保留", "https://www.momoshop.com.tw/product/123?Area=search&kw=test&ecTagNos=42&sku=a%20b#spec", "https://www.momoshop.com.tw/product/123?ecTagNos=42&sku=a%20b#spec", 2],
  ["momo 商品未知來源值保留", "https://www.momoshop.com.tw/product/123?osm=other&content=description&mdiv=unknown&cc1=42", "https://www.momoshop.com.tw/product/123?osm=other&content=description&mdiv=unknown&cc1=42", 0],
  ["momo 非商品頁保留來源參數", "https://www.momoshop.com.tw/search/test?Area=search&mdiv=100&oid=1_2&cid=index&kw=test&ecTagNos=", "https://www.momoshop.com.tw/search/test?Area=search&mdiv=100&oid=1_2&cid=index&kw=test&ecTagNos=", 0],
  ["momo 活動頁缺少活動碼不改", "https://www.momoshop.com.tw/edm/cmmedm.jsp?n=1&mdiv=banner&ctype=B", "https://www.momoshop.com.tw/edm/cmmedm.jsp?n=1&mdiv=banner&ctype=B", 0],
  ["其他網站不套用 momo 規則", "https://example.com/product/123?osm=Ad01&content=personallist01&mdiv=category&cc1=", "https://example.com/product/123?osm=Ad01&content=personallist01&mdiv=category&cc1=", 0],
  ["酷澎純商品入口", "https://www.tw.coupang.com/products/123?itemId=456&vendorItemId=789", "https://www.tw.coupang.com/products/123", 2],
  ["酷澎未知參數保留原始編碼", "https://www.tw.coupang.com/products/123?pid=test&unknown=a%20b&af_custom=keep#spec", "https://www.tw.coupang.com/products/123?unknown=a%20b&af_custom=keep#spec", 1],
  ["酷澎未知轉址與頁面類型保留", "https://www.tw.coupang.com/products/123?pageType=OTHER&pageValue=456&redirect=custom", "https://www.tw.coupang.com/products/123?pageType=OTHER&pageValue=456&redirect=custom", 0],
  ["酷澎非商品路徑不套用", "https://www.tw.coupang.com/products/123/other?pid=keep&src=keep", "https://www.tw.coupang.com/products/123/other?pid=keep&src=keep", 0],
  ["其他網站規格 ID 保留", "https://example.com/products/123?itemId=456&vendorItemId=789&pid=keep&src=keep", "https://example.com/products/123?itemId=456&vendorItemId=789&pid=keep&src=keep", 0],
  ["新增通用追蹤參數", "https://example.com/?id=1&rdt_cid=a&ScCid=b&tblci=c&dicbo=d&ck_subscriber_id=e&vgo_ee=f&hsCtaTracking=g&ef_id=h&s_kwcid=i&ranMID=j&ranEAID=k&ranSiteID=l", "https://example.com/?id=1", 12],
  ["momo 手機版商品清理來源並保留品號", "https://m.momoshop.com.tw/goods.momo?i_code=123456&osm=Ad07&mdiv=100&oid=1_3&cid=index", "https://m.momoshop.com.tw/goods.momo?i_code=123456", 4],
  ["momo 手機版缺少品號不套用商品規則", "https://m.momoshop.com.tw/goods.momo?osm=Ad07&mdiv=100", "https://m.momoshop.com.tw/goods.momo?osm=Ad07&mdiv=100", 0],
  ["eBay 商品縮短並保留規格", "https://www.ebay.com/itm/Sample-Item/123456789012?itmmeta=a&hash=item123&mkcid=1&var=456", "https://www.ebay.com/itm/123456789012?var=456", 3],
  ["eBay 非商品路徑不移除 hash 且不縮短", "https://www.ebay.com/sch/i.html?_nkw=tea&hash=keep&mkcid=1", "https://www.ebay.com/sch/i.html?_nkw=tea&hash=keep", 1],
  ["eBay 非數字商品 ID 不縮短", "https://www.ebay.com/itm/not-a-number?hash=keep", "https://www.ebay.com/itm/not-a-number?hash=keep", 0],
  ["eBay 仿冒網域不套用", "https://www.ebay.com.example.com/itm/Sample/123456789012?mkcid=1&hash=keep", "https://www.ebay.com.example.com/itm/Sample/123456789012?mkcid=1&hash=keep", 0],
  ["Amazon 愛爾蘭站與贊助參數清理", "https://www.amazon.ie/Sample/dp/B0ABCDEFGH?spLa=xyz&social_share=1&th=1", "https://www.amazon.ie/dp/B0ABCDEFGH?th=1", 2],
  ["Amazon 搜尋頁保留商品頁專屬參數", "https://www.amazon.com/s?k=tea&spLa=keep&social_share=keep", "https://www.amazon.com/s?k=tea&spLa=keep&social_share=keep", 0],
  ["Steam 移除導覽來源並保留語系", "https://store.steampowered.com/app/12345/Game/?snr=1_4_4__118&curator_clanid=99&l=tchinese", "https://store.steampowered.com/app/12345/Game/?l=tchinese", 2],
  ["非 Steam 商店網域保留 snr", "https://steamcommunity.com/app/12345?snr=keep", "https://steamcommunity.com/app/12345?snr=keep", 0],
  ["Medium 移除 source 並保留親友連結權杖 sk", "https://medium.com/@author/post-123?source=friends_link&sk=secret123", "https://medium.com/@author/post-123?sk=secret123", 1],
  ["其他網站保留 source", "https://example.com/post?source=keep", "https://example.com/post?source=keep", 0],
  ["Apple 服務移除活動追蹤並保留曲目與語系", "https://music.apple.com/tw/album/sample/123?i=456&l=en-GB&itscg=30200&itsct=music_box", "https://music.apple.com/tw/album/sample/123?i=456&l=en-GB", 2],
  ["非指定 Apple 子網域保留 itscg", "https://www.apple.com/tw/?itscg=keep&itsct=keep", "https://www.apple.com/tw/?itscg=keep&itsct=keep", 0],
  ["Netflix 影片頁含語系前綴移除追蹤參數", "https://www.netflix.com/tw/title/80057281?trackId=14170286&tctx=0%2C0%2Cabc", "https://www.netflix.com/tw/title/80057281", 2],
  ["Netflix 非影片頁保留預覽與參數", "https://www.netflix.com/browse?jbv=80057281&trackId=keep", "https://www.netflix.com/browse?jbv=80057281&trackId=keep", 0],
  ["Substack 移除分享者參數", "https://sample.substack.com/p/hello?r=abc123&triedRedirect=true&sort=new", "https://sample.substack.com/p/hello?sort=new", 2],
  ["其他網站保留 r 與 triedRedirect", "https://example.com/p/hello?r=keep&triedRedirect=true", "https://example.com/p/hello?r=keep&triedRedirect=true", 0],
  ["Twitch 移除信件追蹤並保留時間戳", "https://www.twitch.tv/videos/12345?tt_medium=email&tt_content=vod&tt_email_id=9&t=01h02m03s", "https://www.twitch.tv/videos/12345?t=01h02m03s", 3],
  ["其他網站保留 Twitch 參數", "https://example.com/videos/12345?tt_medium=keep&tt_content=keep", "https://example.com/videos/12345?tt_medium=keep&tt_content=keep", 0],
  ["GitHub 移除通知來源並保留功能參數", "https://github.com/org/repo/issues/1?notification_referrer_id=NT_abc&w=1", "https://github.com/org/repo/issues/1?w=1", 1],
  ["其他網站保留 notification_referrer_id", "https://example.com/issues/1?notification_referrer_id=keep", "https://example.com/issues/1?notification_referrer_id=keep", 0],
  ["X i/web 貼文路徑移除 t", "https://x.com/i/web/status/123456?t=AbC&s=20", "https://x.com/i/web/status/123456", 2],
  ["X 非貼文路徑保留 t", "https://x.com/search?q=tea&t=keep", "https://x.com/search?q=tea&t=keep", 0],
];

for (const [name, input, expected, count] of cases) {
  test(name, () => {
    const result = cleanUrl(input);
    assert.equal(result.originalUrl, input);
    assert.equal(result.cleanedUrl, expected);
    assert.equal(result.removedCount, count);
    assert.equal(cleanUrl(expected).cleanedUrl, expected);
  });
}

test("PChome 商品移除全部查詢參數", () => {
  assert.equal(cleanUrl("https://24h.pchome.com.tw/prod/DBCC0K-1900JZJFA?prid=OR7255102&prt=order-event").cleanedUrl,
    "https://24h.pchome.com.tw/prod/DBCC0K-1900JZJFA");
  const base = "https://24h.pchome.com.tw/prod/DEBYFT-A900J0QDA";
  assert.equal(cleanUrl(`${base}?recommend_id=recapi-568575bff5-6mc2l_test01_1794422694_20570022`).cleanedUrl, base);
  assert.equal(cleanUrl(`${base}?unknown=1&sig=2#spec`).cleanedUrl, `${base}#spec`);
  assert.equal(cleanUrl(`${base}?`).cleanedUrl, base);
  for (const other of ["https://24h.pchome.com.tw/search", "https://24h.pchome.com.tw.example.com/prod/DEBYFT-A900J0QDA"]) {
    assert.equal(cleanUrl(`${other}?recommend_id=keep`).cleanedUrl, `${other}?recommend_id=keep`);
  }
});

test("長網址完整保留", () => {
  const query = "中文%20a+".repeat(4000);
  assert.equal(cleanUrl(`https://example.com/?q=${query}&utm_source=test#end`).cleanedUrl, `https://example.com/?q=${query}#end`);
});

test("所有支援簽章保護一般網址與網站專屬路徑", () => {
  for (const name of ["X-Amz-Signature", "X-Goog-Signature", "X-Oss-Signature", "q-signature", "Signature", "sig"]) {
    for (const base of ["https://example.com/", "https://shopee.tw/title-i.123.456", "https://www.momoshop.com.tw/product/123", "https://www.tw.coupang.com/products/title-123", "https://www.ebay.com/itm/title/123456789012"]) {
      const input = `${base}?utm_source=test&${name}=synthetic`;
      assert.deepEqual(cleanUrl(input), { originalUrl: input, cleanedUrl: input, removedCount: 0, signed: true });
    }
  }
});

test("拒絕無效輸入與不支援協定", () => {
  for (const input of [null, undefined, 123, "", "invalid", "/relative", " https://example.com/", "chrome://extensions/", "edge://settings/", "about:blank", "file:///test", "javascript:alert(1)", "data:text/plain,test", "ftp://example.com/"]) {
    assert.throws(() => cleanUrl(input));
  }
});
