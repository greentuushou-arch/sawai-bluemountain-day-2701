/* ここだけ直せばページ全体に反映されます
   sale に1/9の税込価格を数字で入れると、価格欄が切り替わります（例: sale: 4980）
   null の間は、福袋は「0:00に発表」、ほかの商品は「1/9は特別価格」と表示します */
const EVENT = { start: "2027-01-09T00:00:00+09:00", end: "2027-01-09T23:59:59+09:00" };
const SHOP = "https://item.rakuten.co.jp/sawaicoffee-tea/";

const ITEMS = {
  "bluem3set":                 { price: 9760,  sale: null },
  "dp-bmbassort30":            { price: 5960,  sale: null },

  "171789":                    { group: "beans", name: "ブルーマウンテン No.1", size: "200g",      img: "p-no1-200.jpg",    price: 6478,  sale: null },
  "171790":                    { group: "beans", name: "ブルーマウンテン No.1", size: "500g",      img: "p-no1-500.jpg",    price: 15100, sale: null },
  "premiunebluemountainb-200": { group: "beans", name: "プレミアムブルマン",    size: "500g×2袋", img: "p-premium500.jpg", price: 7774,  sale: null },
  "bmrich":                    { group: "beans", name: "ブルマンリッチ",        size: "400g×2袋", img: "p-bmrich.jpg",     price: 4290,  sale: null },

  "dp-blmno1b30":              { group: "drip", name: "ブルマンNo.1ブレンド",  size: "30袋",          img: "p-no1-30.jpg",    price: 5960, sale: null },
  "dp-bmgold":                 { group: "drip", name: "ブルマンゴールド",      size: "30袋",          img: "p-gold30.jpg",    price: 3965, sale: null },
  "dp-premiunebluemountainb25":{ group: "drip", name: "プレミアムブルマン",    size: "20袋",          img: "p-premium20.jpg", price: 4600, sale: null },
  "3daidripset30p":            { group: "drip", name: "三大銘柄 飲み比べ",     size: "3種・30袋",     img: "p-3dai.jpg",      price: 7620, sale: null }
};

/* 味の数字は商品ページの表と同じ（5段階） */
const BLENDS = [
  { img: "bag-no1.webp",  name: "No.1ブレンド",   text: "気品ある香り。まずはここから",     in: "豆・ドリップの福袋に", v: [3, 1, 3, .5] },
  { img: "bag-pre.webp",  name: "プレミアム",     text: "コクと旨みをしっかり",   in: "豆・ドリップの福袋に", v: [4, 3, 2, 1] },
  { img: "bag-gold.webp", name: "ゴールド",       text: "やさしく繊細な味わい",   in: "ドリップの福袋に",     v: [3, 2, 1, 1] },
  { img: "bag-red.webp",  name: "ビンテージ",     text: "一杯の満足感で選ぶなら",               in: "豆の福袋に",           v: [2, 3, 3, 3] }
];
