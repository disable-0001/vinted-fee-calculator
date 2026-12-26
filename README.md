# Vinted fee calculator and fee table for 26 countries

**Open the calculator:** [English](https://disable-0001.github.io/vinted-fee-calculator/) · [Français](https://disable-0001.github.io/vinted-fee-calculator/fr/) · [Deutsch](https://disable-0001.github.io/vinted-fee-calculator/de/) · [Italiano](https://disable-0001.github.io/vinted-fee-calculator/it/) · [Español](https://disable-0001.github.io/vinted-fee-calculator/es/) · [Nederlands](https://disable-0001.github.io/vinted-fee-calculator/nl/) · [Polski](https://disable-0001.github.io/vinted-fee-calculator/pl/) · [Português](https://disable-0001.github.io/vinted-fee-calculator/pt/)

On Vinted a private seller pays no fee. The buyer pays the item price, the Vinted fee and the shipping. The calculator works in two directions:

- You know the **item price**: it shows the Vinted fee and the total of the buyer.
- You know the **total that the buyer wants to pay**: it shows the item price that you can accept.

Enter your purchase price to see the profit. The page runs in the browser, needs no account and sends nothing.

![The calculator with an item price of 20 euros](docs/calculator.png)

## The fee table

[vinted-fees.csv](vinted-fees.csv) has one row for each country with the source page. We read all pages on 26 December 2026.

| Country of the buyer | Usual fee |
|---|---|
| Austria, Belgium, Croatia, Estonia, Finland, France, Germany, Greece, Ireland, Italy, Latvia, Lithuania, Luxembourg, Netherlands, Portugal, Slovakia, Slovenia, Spain | 5% + EUR 0.70 |
| Czechia | 5% + CZK 8 |
| Denmark | 5% + DKK 5 |
| Hungary | 5% + HUF 280 |
| Poland | 5% + PLN 2.90 |
| Romania | 5% + RON 3.50 |
| Sweden | 5% + SEK 7.50 |
| United States | 5% + USD 0.70 |
| United Kingdom | 3% to 8% + GBP 0.30 to 0.80 |

Vinted says that the fee can vary with the item, the order value and the order type. The checkout shows the exact amount.

The fixed amount weighs more on a low price: on an item of EUR 5 the fee is EUR 0.95, or 19% of the price. On an item of EUR 100 it is EUR 5.70, or 5.7%.

## Use it in your own code

```js
import { fee, priceFor } from "./docs/fees.js";
fee(20, "FR");          // [1.7, 1.7]: lowest and highest fee
fee(20, "GB");          // [0.9, 2.4]
priceFor(50, "FR");     // 46.95: the item price for a buyer total of 50
priceFor(50, "FR", 3);  // the same with 3 for shipping
```

`node build.mjs` writes the pages and the CSV file. `node test.mjs` checks the calculation.

## Who made this

[RestocksAIO](https://restock.gg/), software for resellers, made this calculator. There is also a [Vinted fee calculator on restock.gg](https://restock.gg/tools/vinted-fee-calculator) with sources and questions. This project is not part of Vinted, and Vinted did not check it. If a fee changed, open an issue.

Free to use with the name RestocksAIO and a link: [CC BY 4.0](LICENSE).
