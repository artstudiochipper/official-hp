/*
  ===== 作品データ =====
  ヘルメット1個につき1つ。番号（no）は、実物の番号シールと在庫表の番号と同じです。

  no       : 番号
  name     : 名前
  color    : 色
  price    : 価格（税込・円）。数字だけ。null なら「価格はお問い合わせください」と表示
  status   : "available"（販売中） / "sold"（SOLD OUT） / "reserved"（商談中）
             在庫表とつながっているときは、在庫表の内容が優先されます
  text     : 作品の説明（空なら出ません）
  buyUrl   : BASE・STORES などの商品ページURL。なければ申し込みフォームが開きます

  写真は images/helmet/ の「番号2けた-1〜4.webp」（1枚目が一覧に出ます）
*/
const PRODUCTS = [
  { no: 1, name: "ほし", color: "イエロー", price: 6600, status: "available",
    text: "（仮の説明）黄色のヘルメットに、ねむる顔と赤・オレンジ・紫の木々。" },
  { no: 2, name: "あおまん", color: "ブルー", price: 6600, status: "available",
    text: "（仮の説明）青のヘルメットに、ねむる顔と緑・紫・黄色のしましまの木々。" },
  { no: 3, name: "らぶ", color: "チョコレート", price: 6600, status: "available",
    text: "（仮の説明）こげ茶のヘルメットに、ねむる顔と青・緑・紫の茂み、小さな星。" },
  { no: 4, name: "りんご", color: "レッド", price: 6600, status: "available",
    text: "（仮の説明）赤のヘルメットに、ねむる顔と紫・黄色・オレンジの木々。" },
  { no: 5, name: "やま", color: "グリーン", price: 6600, status: "available",
    text: "（仮の説明）緑のヘルメットに、ねむる顔と紫・黄色・青の木々。" },
  { no: 6, name: "あられ", color: "ピンク", price: 6600, status: "available",
    text: "（仮の説明）ピンクのヘルメットに、ねむる顔と赤・黄・紫の木々。" },
  { no: 7, name: "たかし", color: "グリーン", price: 6600, status: "available",
    text: "" },
  { no: 8, name: "たろう", color: "フジイロ", price: 6600, status: "available",
    text: "" },
  { no: 9, name: "わらび", color: "ライトグリーン", price: 6600, status: "available",
    text: "" },
  { no: 10, name: "ふらの", color: "ラベンダー", price: 6600, status: "available",
    text: "" },
  { no: 11, name: "れもん", color: "イエロー", price: 6600, status: "available",
    text: "" },
  { no: 12, name: "ぷーる", color: "ライトブルー", price: 6600, status: "available",
    text: "" },
  { no: 13, name: "きみ", color: "イエロー", price: 6600, status: "available",
    text: "" },
  { no: 14, name: "もも", color: "ピンク", price: 6600, status: "available",
    text: "" },
  { no: 15, name: "ぜり", color: "レッド", price: 6600, status: "available",
    text: "" },
  { no: 16, name: "ぶどう", color: "パープル", price: 6600, status: "available",
    text: "" },
  { no: 17, name: "ありた", color: "オレンジ", price: 6600, status: "available",
    text: "" },
  { no: 18, name: "そら", color: "ライトブルー", price: 6600, status: "available",
    text: "" },
  { no: 19, name: "よる", color: "群青", price: 6600, status: "available",
    text: "" }
].map(p => ({
  size: "フリー（頭囲 55–62cm 目安）（要確認）",
  base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
  buyUrl: "",
  ...p,
  title: `${p.no} ${p.name}`,
  ja: `${p.no} ${p.name}（${p.color}）`,   // 申し込みフォームの「希望のヘルメット」と同じ書き方
  images: [1,2,3,4].map(k => `images/helmet/${String(p.no).padStart(2,"0")}-${k}.webp`)
}));

/* 問い合わせ先（ここを本物に書きかえる） */
const SHOP = {
  email: "chihiro19800530@gmail.com", // 購入・問い合わせ用メール
  // 購入申し込みフォーム（Googleフォーム）。末尾に「番号 名前（色）」（ja）をつけて開く
  orderForm: "https://docs.google.com/forms/d/e/1FAIpQLSdC9K9kkgsHVHYO2guFfzK0tPFLA0rewA9z_qzppcWVR_BvYg/viewform?usp=pp_url&entry.2088234959=",
  // 在庫表の受け口（tools/zaiko.gs のウェブアプリURL）。空なら上の status をそのまま使う
  stockUrl: "https://script.google.com/macros/s/AKfycbyGaV2LAb8p2JM_8HJITg8tFHAyl_yEjBIKZf7SZB96sOc9VEIXY9noCacpMDiFoTL6DA/exec",
  instagram: "",                    // 例: "art_studio_chipper"（@なし）。空なら非表示
  formUrl: "",                     // Googleフォームなど。空なら非表示
  heroImage: "images/hero-1676.webp"     // トップの大きな写真
};
