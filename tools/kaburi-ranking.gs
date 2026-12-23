/**
 * ゲームのランキング（ヘルメットかぶりゲーム＝あめポイント／ヘルメット神経衰弱＝時間）と、来場者カウンターの受け口
 * 使い方：
 *  1. script.google.com で新しいプロジェクトを作り、これを全部貼り付けて保存
 *  2. 関数「setup」を実行して許可 → 記録用のスプレッドシートができ、実行ログに URL が出ます
 *  3. 「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」
 *     次のユーザーとして実行：自分 ／ アクセスできるユーザー：全員
 *  4. 出てきた URL（https://script.google.com/macros/s/…/exec）を kaburi.html と memory.html の RANK_URL に入れる
 * 直したとき：「デプロイを管理」→ 鉛筆 →「新バージョン」でデプロイ（URL は変わらない）
 * 名前を消したいとき：スプレッドシートのその行を削除するだけ
 */
const TOP = 10;
const NAME_MAX = 8;

// 神経衰弱はむずかしさごとにシートを分ける（memory＝やさしい6組、normal＝むずかしい10組、hard＝たいへん19組）
const MEMORY = { 'memory': '神経衰弱', 'memory-normal': '神経衰弱 10組', 'memory-hard': '神経衰弱 19組' };
const VISIT_SHEET = '来場者';                     // 来場者カウンター。B1 の数字を書きかえると、その続きから数える
const isMem_ = game => Object.prototype.hasOwnProperty.call(MEMORY, game);

function setup() {
  Object.keys(MEMORY).forEach(sheet_);
  Logger.log(sheet_('kaburi').getParent().getUrl());
}

function book_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  const ss = SpreadsheetApp.create('ヘルメットかぶりゲーム ランキング');
  props.setProperty('SHEET_ID', ss.getId());
  ss.getSheets()[0].appendRow(['日時', '名前', 'あめポイント', '記録ID']);
  return ss;
}

// ゲームごとに記録するシートを分ける
function sheet_(game) {
  const ss = book_();
  if (!isMem_(game)) return ss.getSheets().filter(s => s.getName() !== VISIT_SHEET && !Object.values(MEMORY).includes(s.getName()))[0];
  let sh = ss.getSheetByName(MEMORY[game]);
  if (!sh) {
    sh = ss.insertSheet(MEMORY[game], ss.getSheets().length);
    sh.appendRow(['日時', '名前', '時間（0.1秒）', '記録ID']);
  }
  return sh;
}

// かぶりゲームは点の高い順、神経衰弱は時間の短い順。同じなら先に出した人が上
function all_(sh, game) {
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  const dir = isMem_(game) ? 1 : -1;
  return sh.getRange(2, 1, n, 4).getValues()
    .map((r, i) => ({ name: String(r[1]), v: Number(r[2]), id: String(r[3]), i: i }))
    .filter(r => r.name && r.v > 0)
    .sort((a, b) => dir * (a.v - b.v) || a.i - b.i);
}
const public_ = (list, game) => list.slice(0, TOP).map(r => isMem_(game) ? { name: r.name, time: r.v } : { name: r.name, pts: r.v });
const json_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function cleanName_(v) {
  const s = String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, '')
    .replace(/^[\s=+\-@']+/, '').trim();       // 表計算の式として動かないように
  return Array.from(s).slice(0, NAME_MAX).join('');
}

// 来場者カウンター：add が 1 なら1人ふやす。0 なら今の人数を見るだけ
function visit_(add) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json_({ ok: false, error: 'busy' });
  try {
    const ss = book_();
    let sh = ss.getSheetByName(VISIT_SHEET);
    if (!sh) {
      sh = ss.insertSheet(VISIT_SHEET, ss.getSheets().length);
      sh.appendRow(['来場者の数', 0]);
    }
    const cell = sh.getRange(1, 2), n = Math.max(0, Math.floor(Number(cell.getValue())) || 0) + add;
    if (add) { cell.setValue(n); SpreadsheetApp.flush(); }
    return json_({ ok: true, game: 'visit', n: n });
  } finally { lock.releaseLock(); }
}

function doGet(e) {
  if (e && e.parameter && e.parameter.game === 'visit') return visit_(0);
  const game = e && e.parameter && isMem_(e.parameter.game) ? e.parameter.game : 'kaburi';
  return json_({ ok: true, game: game, list: public_(all_(sheet_(game), game), game) });
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad' }); }
  if (!d) return json_({ ok: false, error: 'bad' });
  if (d.game === 'visit') return visit_(1);
  const game = isMem_(d.game) ? d.game : 'kaburi';
  const name = cleanName_(d.name), id = String(d.id || '');
  if (!name) return json_({ ok: false, error: 'name' });
  // ありえない記録は受け付けない
  let v, good;
  if (isMem_(game)) {                       // 時間（0.1秒単位）。3秒〜1時間
    v = Number(d.time); good = v >= 30 && v <= 36000;
  } else {                                       // 点は多くても1秒に平均2ポイントくらい
    v = Number(d.pts); const sec = Number(d.sec); good = v >= 1 && sec > 0 && v <= sec * 4 + 10;
  }
  if (!good || !Number.isInteger(v) || !/^[a-z0-9-]{8,40}$/.test(id)) return json_({ ok: false, error: 'bad' });

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json_({ ok: false, error: 'busy' });
  try {
    const sh = sheet_(game);
    let list = all_(sh, game);
    if (!list.some(r => r.id === id)) {          // 同じ記録を2回送っても1回だけ
      const last = list[TOP - 1];
      if (last && (isMem_(game) ? v >= last.v : v <= last.v)) return json_({ ok: true, game: game, rank: 0, list: public_(list, game) });
      sh.appendRow([new Date(), name, v, id]);
      SpreadsheetApp.flush();
      list = all_(sh, game);
    }
    const rank = list.findIndex(r => r.id === id) + 1;
    return json_({ ok: true, game: game, rank: rank <= TOP ? rank : 0, list: public_(list, game) });
  } finally { lock.releaseLock(); }
}
