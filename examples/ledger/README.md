# BizTrack · How an order edit changes sales

[Back to BizTrack](../../README.md) · [Simplified Chinese](README.zh-CN.md)

This interactive example puts the order and product tables on one screen. It starts with [sample order 1001 from BizTrack](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/orders.js#L61-L101), so you can see how [recalculating units sold](../../patches/pr-08.patch) affects a single product.

Change the quantity from **2 to 3** and save. At \$25 per cap, merchandise sales rise from **\$50 to \$75**. Shipping stays at \$2.50 and tax at \$9, so the order total rises from **\$61.50 to \$86.50**.

![Order 1001 after the edit. The product row shows sales rising from two caps to three.](images/ledger.png)

## Try the example

Run these commands from the repository root. The tests use Node.js 18 or later. Python 3 serves the page locally.

```sh
cd examples/ledger
node --test
python3 -m http.server 8000 --bind 127.0.0.1
```

1. Open the [local demo](http://127.0.0.1:8000/). Click the pencil next to order **1001**, set **Qty** to **3** and select **Save**. The arrows show the previous and current values.
2. Try deleting **Baseball caps** from **Products**. The app keeps the product while order 1001 refers to it.
3. Delete the order. Units sold and sales both return to zero. You can now delete the product. Open **Help** and select **Reset Sample** to start again.

Select **Export to CSV** to save all current orders. **Dashboard** shows their revenue and sales by category. **Expenses** lists the five sample expenses from the team project.

The [sales calculations](src/orders.mjs) run in memory. To try the [keyboard controls](src/controls.mjs), press Tab to reach a column heading, then Enter or Space to sort. Escape closes the editor or help panel and returns focus to the button that opened it.
