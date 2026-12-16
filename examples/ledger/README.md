# Supplementary example · Order ledger

[Back to BizTrack](../../README.md) · [Simplified Chinese](README.zh-CN.md)

This single-page example uses an in-memory catalog to illustrate [product matching and sales calculations](src/orders.mjs) and [keyboard controls](src/controls.mjs).

A customer orders two caps at \$12 each, pays \$3 for shipping and \$1 in tax. The order brings in **\$28**, while hats account for **\$24** in merchandise sales. The ledger keeps those totals separate and recalculates units sold whenever an order changes.

![Order 1001 with two caps, \$28 in revenue and \$24 in category sales](images/ledger.png)

## Run locally

From the repository root, run the following commands with Node.js 18 or later and Python 3.

```sh
cd examples/ledger
node --test
python3 -m http.server 8000 --bind 127.0.0.1
```

Open the [ledger](http://127.0.0.1:8000/). Try deleting the cap while order 1001 still references it. Remove the order, check that the quantity falls to zero, then delete the cap. Reset the sample to start again.

Use Tab to reach the **Order** and **Total** buttons. Enter or Space changes the sort order. Opening the keyboard guide moves focus inside it. Escape closes the guide and returns focus to the button.
