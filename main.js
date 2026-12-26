(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const yen = n => n.toLocaleString("ja-JP");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 確認用: ?now=2027-01-09T10:00 を付けるとその日時の表示になる
  const forced = Date.parse(new URLSearchParams(location.search).get("now") || "");
  const offset = Number.isNaN(forced) ? 0 : forced - Date.now();
  const START = Date.parse(EVENT.start), END = Date.parse(EVENT.end) + 1000;

  const priceHtml = ({ price, sale, group }) => sale
    ? `<div class="pr"><p class="pr__old">通常価格 <s>${yen(price)}円</s></p><p class="pr__new"><span>1/9の価格</span><b>${yen(sale)}</b>円<small>税込</small></p></div>`
    : `<div class="pr"><p class="pr__old">通常価格 ${yen(price)}円（税込）</p>${group ? "<p class=\"pr__wait\">1/9は特別価格</p>" : "<p class=\"pr__wait\"><span>1/9の価格は</span><b>0:00に発表</b></p>"}</div>`;

  $$("[data-item]").forEach(el => {
    const id = el.dataset.item;
    $("[data-price]", el).innerHTML = priceHtml(ITEMS[id]);
    Object.assign($("[data-link]", el), { href: `${SHOP}${id}/`, target: "_blank", rel: "noopener" });
  });

  const card = ([id, it]) => `<a class="item" href="${SHOP}${id}/" target="_blank" rel="noopener">
    <img src="img/${it.img}" alt="${it.name} ${it.size}" loading="lazy" width="560" height="560">
    <h4>${it.name}<small>${it.size}</small></h4>${priceHtml(it)}<span class="item__go">商品を見る</span></a>`;
  const byGroup = g => Object.entries(ITEMS).filter(([, it]) => it.group === g).map(card).join("");
  $("#gridBeans").innerHTML = byGroup("beans");
  $("#gridDrip").innerHTML = byGroup("drip");

  const bean = f => `<svg viewBox="0 0 20 26" aria-hidden="true"><ellipse cx="10" cy="13" rx="8" ry="11.5" class="off"/>${f > 0 ? `<ellipse cx="10" cy="13" rx="8" ry="11.5" class="on"${f < 1 ? ' style="clip-path:inset(0 50% 0 0)"' : ""}/>` : ""}<path d="M12 2.5C7 9 14 16 8.500 23.500"/></svg>`;
  const meter = (label, v) => `<div><dt>${label}</dt><dd role="img" aria-label="5段階で${v}">${[0, 1, 2, 3, 4].map(i => bean(v - i)).join("")}</dd></div>`;
  $("#blends").innerHTML = BLENDS.map(b => `<li><img src="img/${b.img}" alt="" loading="lazy" width="300" height="360">
    <div><h3>${b.name}</h3><p>${b.text}</p><dl>${["香り", "コク", "酸味", "苦味"].map((l, i) => meter(l, b.v[i])).join("")}</dl><p class="blends__in">${b.in}</p></div></li>`).join("");

  // カウントダウン
  const pad = n => String(n).padStart(2, "0");
  const tick = () => {
    const now = Date.now() + offset;
    const state = now < START ? "before" : now < END ? "open" : "over";
    document.body.dataset.state = state;
    const left = Math.max(0, Math.floor(((state === "before" ? START : END) - now) / 1000));
    const [d, h, m, s] = [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];
    $("[data-d]").textContent = d; $("[data-h]").textContent = pad(h); $("[data-m]").textContent = pad(m); $("[data-s]").textContent = pad(s);
    $("#clockLabel").textContent = { before: "特別価格のスタートまで", open: "ただいま開催中　終了まで", over: "今年の記念日セールは終了しました" }[state];
    const t = d > 0 ? `あと${d}日` : `あと${h}:${pad(m)}:${pad(s)}`;
    const short = { before: `1/9まで${t}`, open: `終了まで${t}`, over: "終了しました" }[state];
    $$("[data-short]").forEach(e => { e.textContent = short; });
  };
  tick(); setInterval(tick, 1000);

  // 布が赤から青へ
  const turn = () => $("#cloth").classList.add("is-blue");
  const once = (el, fn, threshold) => new IntersectionObserver((es, o) => {
    if (es.some(e => e.isIntersecting)) { fn(); o.disconnect(); }
  }, { threshold }).observe(el);
  if (reduced) { turn(); $("#ship").classList.add("is-go"); }
  else { once($("#cloth"), () => setTimeout(turn, 900), .3); once($("#ship"), () => $("#ship").classList.add("is-go"), .6); }

  // 下部バーは最初と福袋の間は隠す
  const seen = new Map();
  const bar = new IntersectionObserver(es => {
    es.forEach(e => seen.set(e.target, e.isIntersecting));
    $(".bar").classList.toggle("is-on", ![...seen.values()].some(Boolean));
  });
  $$(".fv,.clock,.fuku,.end").forEach(e => bar.observe(e));
})();
