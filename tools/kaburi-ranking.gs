/**
 * ヘルメットかぶりゲーム「あめポイント」ランキングの受け口
 * 使い方：
 *  1. script.google.com で新しいプロジェクトを作り、これを全部貼り付けて保存
 *  2. 関数「setup」を実行して許可 → 記録用のスプレッドシートができ、実行ログに URL が出ます
 *  3. 「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」
 *     次のユーザーとして実行：自分 ／ アクセスできるユーザー：全員
 *  4. 出てきた URL（https://script.google.com/macros/s/…/exec）を kaburi.html の RANK_URL に入れる
 * 名前を消したいとき：スプレッドシートのその行を削除するだけ
 */
const TOP = 10;
const NAME_MAX = 8;

function setup() {
  Logger.log(SpreadsheetApp.openById(sheet_().getParent().getId()).getUrl());
}

function sheet_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id).getSheets()[0];
  const ss = SpreadsheetApp.create('ヘルメットかぶりゲーム ランキング');
  props.setProperty('SHEET_ID', ss.getId());
  const sh = ss.getSheets()[0];
  sh.appendRow(['日時', '名前', 'あめポイント', '記録ID']);
  return sh;
}

// 点の高い順。同じ点なら先に出した人が上
function all_(sh) {
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, 4).getValues()
    .map((r, i) => ({ name: String(r[1]), pts: Number(r[2]), id: String(r[3]), i: i }))
    .filter(r => r.name && r.pts > 0)
    .sort((a, b) => b.pts - a.pts || a.i - b.i);
}
const public_ = list => list.slice(0, TOP).map(r => ({ name: r.name, pts: r.pts }));
const json_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function cleanName_(v) {
  const s = String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, '')
    .replace(/^[\s=+\-@']+/, '').trim();       // 表計算の式として動かないように
  return Array.from(s).slice(0, NAME_MAX).join('');
}

function doGet() {
  return json_({ ok: true, list: public_(all_(sheet_())) });
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad' }); }
  if (!d) return json_({ ok: false, error: 'bad' });
  const name = cleanName_(d.name), pts = Number(d.pts), sec = Number(d.sec), id = String(d.id || '');
  if (!name) return json_({ ok: false, error: 'name' });
  // ありえない点数は受け付けない（多くても1秒に平均2ポイントくらい）
  if (!Number.isInteger(pts) || pts < 1 || !(sec > 0) || pts > sec * 4 + 10 || !/^[a-z0-9-]{8,40}$/.test(id)) return json_({ ok: false, error: 'bad' });

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json_({ ok: false, error: 'busy' });
  try {
    const sh = sheet_();
    let list = all_(sh);
    if (!list.some(r => r.id === id)) {          // 同じ記録を2回送っても1回だけ
      if (list.length >= TOP && pts <= list[TOP - 1].pts) return json_({ ok: true, rank: 0, list: public_(list) });
      sh.appendRow([new Date(), name, pts, id]);
      SpreadsheetApp.flush();
      list = all_(sh);
    }
    const rank = list.findIndex(r => r.id === id) + 1;
    return json_({ ok: true, rank: rank <= TOP ? rank : 0, list: public_(list) });
  } finally { lock.releaseLock(); }
}
