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
    title: "YELLOW",
    ja: "イエロー",   // 申し込みフォームの「希望のヘルメット」と同じ名前
    hand: "images/lettering/c-yellow-black.webp", // 手書きの名前
    price: 6600,
    status: "available",
    images: ["images/cutout/yellow-1.webp?v=5", "images/cutout/yellow-2.webp?v=5", "images/cutout/yellow-3.webp?v=5", "images/cutout/yellow-4.webp?v=5"],
    size: "フリー（頭囲 55–62cm 目安）（要確認）",
    base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
    text: "（仮の説明）黄色のヘルメットに、ねむる顔と赤・オレンジ・紫の木々。",
    buyUrl: ""
  },
  {
    title: "CHOCOLATE",
    ja: "チョコレート",   // 申し込みフォームの「希望のヘルメット」と同じ名前
    hand: "images/lettering/c-chocolate-black.webp", // 手書きの名前
    price: 6600,
    status: "available",
    images: ["images/cutout/brown-1.webp?v=4", "images/cutout/brown-2.webp?v=4", "images/cutout/brown-3.webp?v=4", "images/cutout/brown-4.webp?v=4"],
    size: "フリー（頭囲 55–62cm 目安）（要確認）",
    base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
    text: "（仮の説明）こげ茶のヘルメットに、ねむる顔と青・緑・紫の茂み、小さな星。",
    buyUrl: ""
  },
  {
    title: "PINK",
    ja: "ピンク",   // 申し込みフォームの「希望のヘルメット」と同じ名前
    hand: "images/lettering/c-pink-black.webp", // 手書きの名前
    price: 6600,
    status: "available",
    images: ["images/cutout/pink-4.webp?v=4", "images/cutout/pink-2.webp?v=4", "images/cutout/pink-1.webp?v=4", "images/cutout/pink-3.webp?v=4"],
    size: "フリー（頭囲 55–62cm 目安）（要確認）",
    base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
    text: "（仮の説明）ピンクのヘルメットに、ねむる顔と赤・黄・紫の木々。",
    buyUrl: ""
  },
  {
    title: "BLUE",
    ja: "ブルー",   // 申し込みフォームの「希望のヘルメット」と同じ名前
    hand: "images/lettering/c-blue-black.webp", // 手書きの名前
    price: 6600,
    status: "available",
    images: ["images/cutout/blue-1.webp?v=4", "images/cutout/blue-2.webp?v=4", "images/cutout/blue-3.webp?v=4", "images/cutout/blue-4.webp?v=4"],
    size: "フリー（頭囲 55–62cm 目安）（要確認）",
    base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
    text: "（仮の説明）青のヘルメットに、ねむる顔と緑・紫・黄色のしましまの木々。",
    buyUrl: ""
  },
  {
    title: "GREEN",
    ja: "グリーン",   // 申し込みフォームの「希望のヘルメット」と同じ名前
    hand: "images/lettering/c-green-black.webp", // 手書きの名前
    price: 6600,
    status: "available",
    images: ["images/cutout/green-1.webp?v=4", "images/cutout/green-2.webp?v=4", "images/cutout/green-3.webp?v=4", "images/cutout/green-4.webp?v=4"],
    size: "フリー（頭囲 55–62cm 目安）（要確認）",
    base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
    text: "（仮の説明）緑のヘルメットに、ねむる顔と紫・黄色・青の木々。",
    buyUrl: ""
  },
  {
    title: "RED",
    ja: "レッド",   // 申し込みフォームの「希望のヘルメット」と同じ名前
    hand: "images/lettering/c-red-black.webp", // 手書きの名前
    price: 6600,
    status: "available",
    images: ["images/cutout/red-1.webp?v=4", "images/cutout/red-2.webp?v=4", "images/cutout/red-3.webp?v=4", "images/cutout/red-4.webp?v=4"],
    size: "フリー（頭囲 55–62cm 目安）（要確認）",
    base: "古いヘルメット（DICプラスチック製）に塗装。保護帽の基準は満たしていません",
    text: "（仮の説明）赤のヘルメットに、ねむる顔と紫・黄色・オレンジの木々。",
    buyUrl: ""
  }
];

/* 問い合わせ先（ここを本物に書きかえる） */
const SHOP = {
  email: "chihiro19800530@gmail.com", // 購入・問い合わせ用メール
  // 購入申し込みフォーム（Googleフォーム）。末尾に色の名前（ja）をつけて開く
  orderForm: "https://docs.google.com/forms/d/e/1FAIpQLSdC9K9kkgsHVHYO2guFfzK0tPFLA0rewA9z_qzppcWVR_BvYg/viewform?usp=pp_url&entry.2088234959=",
  instagram: "",                    // 例: "art_studio_chipper"（@なし）。空なら非表示
  formUrl: "",                     // Googleフォームなど。空なら非表示
  heroImage: "images/cutout/all-2.webp?v=5"     // トップの大きな写真
};
