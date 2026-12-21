/*
  ===== 作品データ =====
  ここを書きかえるだけで、サイトの作品一覧が変わります。

  title    : 作品名
  price    : 価格（税込・円）。数字だけ。null なら「価格はお問い合わせください」と表示
  status   : "available"（販売中） / "sold"（SOLD OUT） / "reserved"（商談中）
  images   : 写真のファイル名（images フォルダに入れる）。1枚目が一覧に出ます
  size     : サイズ表記
  base     : ベースのヘルメット（メーカー・基準を満たさない旨など）
  text     : 作品の説明
  buyUrl   : BASE・STORES などの商品ページURL。空なら「お問い合わせで購入」になります
*/
const PRODUCTS = [
  {
    title: "YELLOW（仮）",
    price: 6600,
    status: "available",
    images: ["images/yellow-1.jpg", "images/yellow-2.jpg", "images/yellow-3.jpg", "images/yellow-4.jpg"],
    size: "フリー（頭囲 55–62cm 目安）（要確認）",
    base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
    text: "（仮の説明）黄色のヘルメットに、ねむる顔と赤・オレンジ・紫の木々。",
    buyUrl: ""
  },
  {
    title: "CHOCOLATE（仮）",
    price: 6600,
    status: "available",
    images: ["images/brown-1.jpg", "images/brown-2.jpg", "images/brown-3.jpg", "images/brown-4.jpg"],
    size: "フリー（頭囲 55–62cm 目安）（要確認）",
    base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
    text: "（仮の説明）こげ茶のヘルメットに、ねむる顔と青・緑・紫の茂み、小さな星。",
    buyUrl: ""
  },
  {
    title: "PINK（仮）",
    price: 6600,
    status: "available",
    images: ["images/pink-1.jpg", "images/pink-2.jpg", "images/pink-3.jpg", "images/pink-4.jpg"],
    size: "フリー（頭囲 55–62cm 目安）（要確認）",
    base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
    text: "（仮の説明）ピンクのヘルメットに、ねむる顔と赤・黄・紫の木々。",
    buyUrl: ""
  },
  {
    title: "BLUE（仮）",
    price: 6600,
    status: "available",
    images: ["images/blue-1.jpg", "images/blue-2.jpg", "images/blue-3.jpg", "images/blue-4.jpg"],
    size: "フリー（頭囲 55–62cm 目安）（要確認）",
    base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
    text: "（仮の説明）青のヘルメットに、ねむる顔と緑・紫・黄色のしましまの木々。",
    buyUrl: ""
  },
  {
    title: "GREEN（仮）",
    price: 6600,
    status: "available",
    images: ["images/green-1.jpg", "images/green-2.jpg", "images/green-3.jpg", "images/green-4.jpg"],
    size: "フリー（頭囲 55–62cm 目安）（要確認）",
    base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
    text: "（仮の説明）緑のヘルメットに、ねむる顔と紫・黄色・青の木々。",
    buyUrl: ""
  },
  {
    title: "RED（仮）",
    price: 6600,
    status: "available",
    images: ["images/red-1.jpg", "images/red-2.jpg", "images/red-3.jpg", "images/red-4.jpg"],
    size: "フリー（頭囲 55–62cm 目安）（要確認）",
    base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
    text: "（仮の説明）赤のヘルメットに、ねむる顔と紫・黄色・オレンジの木々。",
    buyUrl: ""
  }
];

/* 問い合わせ先（ここを本物に書きかえる） */
const SHOP = {
  email: "chihiro19800530@gmail.com", // 購入・問い合わせ用メール
  instagram: "",                    // 例: "art_studio_chipper"（@なし）。空なら非表示
  formUrl: "",                     // Googleフォームなど。空なら非表示
  heroImage: "images/all-1.jpg"     // トップの大きな写真
};
