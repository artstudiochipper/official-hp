/*
  ===== 作品データ =====
  ここを書きかえるだけで、サイトの作品一覧が変わります。

  title    : 作品名
  price    : 価格（税込・円）。数字だけ
  status   : "available"（販売中） / "sold"（SOLD OUT） / "reserved"（商談中）
  images   : 写真のファイル名（images フォルダに入れる）。1枚目が一覧に出ます
  size     : サイズ表記
  base     : ベースのヘルメット（メーカー・型番・検定の有無など）
  text     : 作品の説明
  buyUrl   : BASE・STORES などの商品ページURL。空なら「お問い合わせで購入」になります
*/
const PRODUCTS = [
  {
    title: "SUNNY CHIP",
    price: 38000,
    status: "available",
    images: ["images/sample-1.svg"],
    size: "フリー（頭囲 55–62cm 目安）",
    base: "防災用安全ヘルメット",
    text: "（仮の説明）太陽と点々をモチーフに、手描きで仕上げた一点もの。",
    buyUrl: ""
  },
  {
    title: "BLUE WAVE",
    price: 42000,
    status: "available",
    images: ["images/sample-2.svg"],
    size: "フリー（頭囲 55–62cm 目安）",
    base: "防災用安全ヘルメット",
    text: "（仮の説明）",
    buyUrl: ""
  },
  {
    title: "NIGHT PINK",
    price: 45000,
    status: "reserved",
    images: ["images/sample-3.svg"],
    size: "フリー（頭囲 55–62cm 目安）",
    base: "防災用安全ヘルメット",
    text: "（仮の説明）",
    buyUrl: ""
  },
  {
    title: "GREEN FIELD",
    price: 36000,
    status: "available",
    images: ["images/sample-4.svg"],
    size: "フリー（頭囲 55–62cm 目安）",
    base: "防災用安全ヘルメット",
    text: "（仮の説明）",
    buyUrl: ""
  },
  {
    title: "PURPLE MOON",
    price: 40000,
    status: "sold",
    images: ["images/sample-5.svg"],
    size: "フリー（頭囲 55–62cm 目安）",
    base: "防災用安全ヘルメット",
    text: "（仮の説明）",
    buyUrl: ""
  },
  {
    title: "WHITE CHIP",
    price: 38000,
    status: "available",
    images: ["images/sample-6.svg"],
    size: "フリー（頭囲 55–62cm 目安）",
    base: "防災用安全ヘルメット",
    text: "（仮の説明）",
    buyUrl: ""
  }
];

/* 問い合わせ先（ここを本物に書きかえる） */
const SHOP = {
  email: "info@example.com",        // 購入・問い合わせ用メール
  instagram: "",                    // 例: "art_studio_chipper"（@なし）。空なら非表示
  formUrl: ""                       // Googleフォームなど。空なら非表示
};
