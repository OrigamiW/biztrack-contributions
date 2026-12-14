# BizTrack · Order ledger

[Simplified Chinese](README.zh-CN.md) · [Team repository](https://github.com/OrigamiW/biztrack)

A customer orders two caps at \$12 each, pays \$3 for shipping and \$1 in tax. The order brings in **\$28**, while hats account for **\$24** in merchandise sales. The ledger keeps those totals separate and recalculates units sold whenever an order changes.

![Order 1001 with two caps, \$28 in revenue and \$24 in category sales](images/ledger.png)

## My contributions

I worked on [BizTrack](https://github.com/OrigamiW/biztrack) as part of a course team. These four merged pull requests show my changes to the application.

| Work | Merged change |
| --- | --- |
| Table rendering | [#1](https://github.com/OrigamiW/biztrack/pull/1) · Built cells with DOM methods and assigned entered values through `textContent`. |
| Keyboard access | [#2](https://github.com/OrigamiW/biztrack/pull/2) · Added keyboard sorting, visible focus states and focus handling for the sidebar. |
| Order consistency | [#8](https://github.com/OrigamiW/biztrack/pull/8) · Strengthened product matching for existing orders, derived sales from order lines and blocked deletion of products still in use. |
| Regression cases | [#9](https://github.com/OrigamiW/biztrack/pull/9) · Gave saved product names priority over sample mappings and reset quantities when the final order disappears. |

For this standalone demo, I separated the [order calculations](src/orders.mjs) from browser storage and adapted the [table and keyboard controls](src/controls.mjs) for a single page. The [sample ledger](src/ledger.mjs) and [Node tests](tests/) exercise those changes with a small in-memory catalog.

## Run locally

From the repository root, run the tests with Node.js 18 or later and serve the page with Python 3.

```sh
node --test
python3 -m http.server 8000 --bind 127.0.0.1
```

Open the [ledger](http://127.0.0.1:8000/). Try deleting the cap while order 1001 still references it. Remove the order, check that the quantity falls to zero, then delete the cap. Reset the sample to start again.

Use Tab to reach the **Order** and **Total** buttons. Enter or Space changes the sort order. Opening the keyboard guide moves focus inside it. Escape closes the guide and returns focus to the button.
