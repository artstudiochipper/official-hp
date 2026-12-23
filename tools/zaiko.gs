/*
  ヘルメット在庫表 → サイト の受け口（読むだけ。表は書きかえません）
  在庫表の「拡張機能 → Apps Script」に貼りつけて、ウェブアプリとしてデプロイします。

  列：番号 / 色 / 名前 / 購入日 / 購入者
    購入日あり          → sold（SOLD OUT）
    購入者だけあり      → reserved（商談中）
    どちらも空          → available（販売中）
  サイトに渡すのは番号と状態だけ。購入日と購入者は渡しません。
*/
function doGet() {
  var out;
  try {
    var v = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].getDataRange().getDisplayValues();
    var head = v[0].map(function (x) { return x.trim(); });
    var cNo = head.indexOf("番号"), cDate = head.indexOf("購入日"), cWho = head.indexOf("購入者");
    if (cNo < 0 || cDate < 0 || cWho < 0) throw new Error("見出しがありません");
    var stock = {};
    for (var i = 1; i < v.length; i++) {
      var no = parseInt(v[i][cNo], 10);
      if (!no) continue;
      stock[no] = v[i][cDate].trim() ? "sold" : v[i][cWho].trim() ? "reserved" : "available";
    }
    out = { ok: true, stock: stock };
  } catch (e) {
    out = { ok: false };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
