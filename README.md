# BizTrack · Orders and inventory

[Simplified Chinese](README.zh-CN.md) · [Team repository](https://github.com/OrigamiW/biztrack)

An old order could share an ID with a sample order but refer to a different product. I changed how BizTrack matches orders to products so the saved product name takes precedence over sample data. The app then recalculates units sold from the matched orders.

![BizTrack Orders page showing order 1001 with a total of $61.50](images/orders-en.png)

This is the [team application after PR #9](https://github.com/OrigamiW/biztrack/tree/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0). Order 1001 contains two caps at \$25 each. Shipping adds \$2.50 and tax adds \$9, bringing the order total to **\$61.50**. The [dashboard](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/script.js#L146-L165) counts **\$50** toward merchandise sales by category.

## My four merged pull requests

Each PR links to the changes I submitted to our course team's fork of BizTrack.

| PR | What I changed | Patch and base commit |
| --- | --- | --- |
| [#1](https://github.com/OrigamiW/biztrack/pull/1/files) | Built [table cells](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/orders.js#L306-L333) with DOM methods and displayed user input through `textContent`. | [Patch](patches/pr-01.patch) · [dd4839b](https://github.com/OrigamiW/biztrack/tree/dd4839b89deaabc8a33a7e191f9a8d514a5e073e) |
| [#2](https://github.com/OrigamiW/biztrack/pull/2/files) | Made column sorting accessible by keyboard, added visible focus styles and returned focus to the menu button when the [sidebar](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/orders.js#L1-L30) closes. | [Patch](patches/pr-02.patch) · [1a98a9b](https://github.com/OrigamiW/biztrack/tree/1a98a9b588e0cb3a81cc17aecc427f8f4da8627d) |
| [#8](https://github.com/OrigamiW/biztrack/pull/8/files) | [Recalculated units sold](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/orders.js#L161-L201) from order lines and [blocked deletion](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/products.js#L326-L339) of products with linked orders. | [Patch](patches/pr-08.patch) · [2cd84a7](https://github.com/OrigamiW/biztrack/tree/2cd84a79d45dff755d0d98b13243f69027bd562d) |
| [#9](https://github.com/OrigamiW/biztrack/pull/9/files) | [Matched orders](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/orders.js#L141-L159) by product ID, then saved name, then sample mapping. [Reset units sold](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/products.js#L111-L130) when the last order is deleted. | [Patch](patches/pr-09.patch) · [e889ee9](https://github.com/OrigamiW/biztrack/tree/e889ee9fe8d5fee74bd529509a8f144fbe1c1828) |

## Inspect a change locally

Apply each patch to its listed base commit. To inspect PR #9, run these commands from the root of this repository.

```sh
git clone https://github.com/OrigamiW/biztrack.git ../biztrack-pr9
git -C ../biztrack-pr9 switch --detach e889ee9fe8d5fee74bd529509a8f144fbe1c1828
git -C ../biztrack-pr9 apply --index "$PWD/patches/pr-09.patch"
git -C ../biztrack-pr9 diff --cached --stat
```

Open `../biztrack-pr9/orders.html` to see the orders page. The [standalone ledger example](examples/ledger/) uses an in-memory catalog to illustrate how deleting an order changes the sales counts.
