// The Vinted fee that the buyer pays: percent of the item price plus a fixed amount.
// Read on the page /help/342 of each Vinted site on 26 December 2026. The United Kingdom has a range: [low, high].
const euro = { cur: "EUR", pct: [5, 5], fix: [0.7, 0.7] };
const m = (cur, fix) => ({ cur, pct: [5, 5], fix: [fix, fix] });
export const FEES = {
  AT: euro, BE: euro, CZ: m("CZK", 8), DE: euro, DK: m("DKK", 5), EE: euro, ES: euro, FI: euro, FR: euro,
  GB: { cur: "GBP", pct: [3, 8], fix: [0.3, 0.8] },
  GR: euro, HR: euro, HU: m("HUF", 280), IE: euro, IT: euro, LT: euro, LU: euro, LV: euro, NL: euro, PL: m("PLN", 2.9), PT: euro, RO: m("RON", 3.5), SE: m("SEK", 7.5), SI: euro, SK: euro, US: m("USD", 0.7),
};
const cents = (x) => Math.round(x * 100 + 1e-6) / 100;
// [fee, fee]: the lowest and the highest Vinted fee for an item price.
export const fee = (price, country) => [0, 1].map((i) => cents((price * FEES[country].pct[i]) / 100 + FEES[country].fix[i]));
// The highest item price for which price + fee + shipping stays within the total of the buyer. It uses the highest fee.
export function priceFor(total, country, shipping = 0) {
  const { pct, fix } = FEES[country];
  let p = Math.floor(((total - shipping - fix[1]) / (1 + pct[1] / 100)) * 100 + 1) / 100;
  while (p > 0 && cents(p + fee(p, country)[1] + shipping) > total) p = cents(p - 0.01);
  return Math.max(0, p);
}
