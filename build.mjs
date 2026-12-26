// node build.mjs: writes vinted-fees.csv, docs/index.html, one page for each language and docs/sitemap.xml.
import { mkdirSync, writeFileSync } from "node:fs";
import { FEES, fee } from "./docs/fees.js";
import { T } from "./texts.mjs";
const SITE = "https://disable-0001.github.io/vinted-fee-calculator/", REPO = "https://github.com/disable-0001/vinted-fee-calculator", R = "https://restock.gg/";
const TLD = { GB: "co.uk", US: "com" }, src = (c) => `https://www.vinted.${TLD[c] || c.toLowerCase()}/help/342`;
writeFileSync("vinted-fees.csv", "country,currency,percent_low,percent_high,fixed_low,fixed_high,source,read\n" + Object.entries(FEES).map(([c, f]) => [c, f.cur, ...f.pct, ...f.fix, src(c), "2026-12-26"].join(",")).join("\n") + "\n");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const alts = Object.entries(T).map(([l, t]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${t.dir}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${SITE}">`;
for (const [l, t] of Object.entries(T)) {
  const up = t.dir ? "../" : "", name = new Intl.DisplayNames(l === "pt" ? "pt-PT" : l, { type: "region" });
  const loc = l === "pt" ? "pt-PT" : l;
  const money = (x, cur, d = 2) => new Intl.NumberFormat(loc, { style: "currency", currency: cur, minimumFractionDigits: d, maximumFractionDigits: 2 }).format(x);
  const pc = (x, d = 0) => new Intl.NumberFormat(loc, { style: "percent", maximumFractionDigits: d }).format(x);
  const range = (a, f) => (a[0] === a[1] ? f(a[0]) : `${f(a[0])} – ${f(a[1])}`);
  const countries = Object.keys(FEES).sort((a, b) => name.of(a).localeCompare(name.of(b), l));
  const table = (head, body) => `<div class="scroll"><table><tr>${head.map((x, i) => `<th${i ? ' class="h"' : ""}>${esc(x)}</th>`).join("")}</tr>${body.map((r) => `<tr>${r.map((x, i) => `<td${i ? ' class="n"' : ""}>${x}</td>`).join("")}</tr>`).join("")}</table></div>`;
  const local = `${R}${l === "en" ? "" : l + "/"}`;
  const ld = [{ "@context": "https://schema.org", "@type": "WebApplication", name: t.title, url: SITE + t.dir, description: t.description, inLanguage: l, applicationCategory: "FinanceApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, creator: { "@type": "Organization", name: "RestocksAIO", url: R } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  mkdirSync("docs/" + t.dir, { recursive: true });
  writeFileSync(`docs/${t.dir}index.html`, `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${SITE}${t.dir}">
${alts}
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<nav>${Object.entries(T).map(([k, o]) => k === l ? `<b>${o.name}</b>` : `<a href="${up}${o.dir || "./"}" lang="${k}" hreflang="${k}">${o.name}</a>`).join(" ")}</nav>
<main>
<h1>${esc(t.h1)}</h1>
<p>${esc(t.short)}</p>
<form id="f" onsubmit="return false">
<label class="wide">${esc(t.know)}<select name="mode"><option value="price">${esc(t.m1)}</option><option value="total">${esc(t.m2)}</option></select></label>
<label><span id="amountLabel">${esc(t.price)}</span><input name="amount" inputmode="decimal" value="20"></label>
<label>${esc(t.country)}<select name="country">${countries.map((c) => `<option value="${c}"${c === t.home ? " selected" : ""}>${esc(name.of(c))}</option>`).join("")}</select></label>
<label>${esc(t.ship)}<input name="ship" inputmode="decimal" value=""></label>
<label>${esc(t.cost)}<input name="cost" inputmode="decimal" value=""></label>
</form>
<dl id="out" aria-live="polite"></dl>
<p class="note">${esc(t.note)}</p>
<h2>${esc(t.smallT)}</h2>
<p>${esc(t.small)}</p>
${table(t.sh, [5, 10, 20, 50, 100, 200].map((p) => { const [x] = fee(p, "ES"); return [money(p, "EUR", 0), money(x, "EUR"), money(p + x, "EUR"), pc(x / p, 1)]; }))}
<h2>${esc(t.allT)}</h2>
<p>${esc(t.all)}</p>
${table(t.ah, countries.map((c) => [`<a href="${src(c)}">${esc(name.of(c))}</a>`, `${range(FEES[c].pct, (x) => pc(x / 100))} + ${range(FEES[c].fix, (x) => money(x, FEES[c].cur, x % 1 ? 2 : 0))}`]))}
<h2>${esc(t.faqT)}</h2>
${t.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join("\n")}
<ul><li><a href="${local}tools/vinted-fee-calculator">${esc(t.l1)}</a></li><li><a href="${local}tools/marketplace-fee-index">${esc(t.l2)}</a></li><li><a href="${local}platforms/vinted">${esc(t.l3)}</a></li><li><a href="https://github.com/disable-0001/reseller-inventory-tracker${["de", "es", "fr", "it", "pl"].includes(l) ? `/blob/main/README.${l}.md` : ""}">${esc(t.l4)}</a></li><li><a href="${REPO}/blob/main/vinted-fees.csv">${esc(t.l5)}</a></li></ul>
</main>
<footer><p>${esc(t.who).replace("RestocksAIO", `<a href="${l === "en" ? R : R + l}">RestocksAIO</a>`)} <a href="${REPO}">GitHub</a></p></footer>
<script type="module">
import { FEES, fee, priceFor } from "${up || "./"}fees.js";
const f = document.getElementById("f"), out = document.getElementById("out"), w = ${json(t.w)}, labels = ${json({ price: t.price, total: t.total })};
const num = (x) => Number(x.replace(/\\s/g, "").replace(/[.,](?=\\d{3}(\\D|$))/g, "").replace(",", "."));
function show() {
  const c = f.country.value, money = (x) => new Intl.NumberFormat("${loc}", { style: "currency", currency: FEES[c].cur }).format(x), two = (a) => a[0] === a[1] ? money(a[0]) : money(a[0]) + " – " + money(a[1]);
  const amount = num(f.amount.value), ship = num(f.ship.value), cost = num(f.cost.value);
  document.getElementById("amountLabel").textContent = labels[f.mode.value];
  if (!(amount > 0) || !(ship >= 0) || !(cost >= 0)) return out.replaceChildren();
  const price = f.mode.value === "price" ? amount : priceFor(amount, c, ship);
  const rows = price > 0 ? [[w.price, money(price)], [w.fee, two(fee(price, c))], [ship ? w.totalShip : w.total, two(fee(price, c).map((x) => price + x + ship))], [w.you, money(price)]] : [[w.low, ""]];
  if (cost && price > 0) rows.push([w.profit, money(price - cost)]);
  out.replaceChildren(...rows.flatMap(([a, b]) => { const dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = a; dd.textContent = b; return [dt, dd]; }));
}
f.addEventListener("input", show); show();
</script>
</body>
</html>
`);
}
writeFileSync("docs/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(T).map((t) => `<url><loc>${SITE}${t.dir}</loc></url>`).join("\n")}\n</urlset>\n`);
