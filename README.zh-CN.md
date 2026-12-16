# BizTrack · 订单与商品管理

[English](README.md) · [团队仓库](https://github.com/OrigamiW/biztrack)

有些旧订单缺少商品编号，订单号又恰好与示例订单相同，系统会把销量记到错误的商品上。我调整了匹配顺序，让系统先查找订单里保存的商品名，匹配成功后再重算销量。

![BizTrack 订单页，首笔订单总额为 61.50 美元](images/orders-zh.png)

上图来自[团队合并 PR #9 后的版本](https://github.com/OrigamiW/biztrack/tree/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0)。订单 1001 中的两顶帽子单价各为 25 美元，加上 2.50 美元运费和 9 美元税款，订单总额为 **61.50 美元**。[按品类统计销售额](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/script.js#L146-L165)时只计入 **50 美元**的商品金额。

## 我提交的四项改动

团队合并了以下四个请求。点击编号可以查看每次改动的完整代码。

| 合并请求 | 我的改动 | 补丁与对应的基础版本 |
| --- | --- | --- |
| [#1](https://github.com/OrigamiW/biztrack/pull/1/files) | 用 [DOM 方法](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/orders.js#L306-L333)创建表格单元格，通过 `textContent` 显示用户输入。 | [补丁](patches/pr-01.patch) · [dd4839b](https://github.com/OrigamiW/biztrack/tree/dd4839b89deaabc8a33a7e191f9a8d514a5e073e) |
| [#2](https://github.com/OrigamiW/biztrack/pull/2/files) | 支持用键盘按列排序，显示焦点位置，关闭[侧栏](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/orders.js#L1-L30)后将焦点移回菜单按钮。 | [补丁](patches/pr-02.patch) · [1a98a9b](https://github.com/OrigamiW/biztrack/tree/1a98a9b588e0cb3a81cc17aecc427f8f4da8627d) |
| [#8](https://github.com/OrigamiW/biztrack/pull/8/files) | 根据[订单明细](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/orders.js#L161-L201)重算销量，并[阻止删除](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/products.js#L326-L339)仍有关联订单的商品。 | [补丁](patches/pr-08.patch) · [2cd84a7](https://github.com/OrigamiW/biztrack/tree/2cd84a79d45dff755d0d98b13243f69027bd562d) |
| [#9](https://github.com/OrigamiW/biztrack/pull/9/files) | 按商品编号、订单里保存的商品名、示例订单对照表的顺序[匹配商品](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/orders.js#L141-L159)。删除最后一笔订单后，[销量归零](https://github.com/OrigamiW/biztrack/blob/6fe9b3100a5fd9efdbfa2e5dfbd5dfe7377075c0/products.js#L111-L130)。 | [补丁](patches/pr-09.patch) · [e889ee9](https://github.com/OrigamiW/biztrack/tree/e889ee9fe8d5fee74bd529509a8f144fbe1c1828) |

## 本地查看改动

每份补丁对应表中列出的基础版本。以PR #9为例，在本仓库根目录执行以下命令。

```sh
git clone https://github.com/OrigamiW/biztrack.git ../biztrack-pr9
git -C ../biztrack-pr9 switch --detach e889ee9fe8d5fee74bd529509a8f144fbe1c1828
git -C ../biztrack-pr9 apply --index "$PWD/patches/pr-09.patch"
git -C ../biztrack-pr9 diff --cached --stat
```

打开 `../biztrack-pr9/orders.html` 查看订单页。[独立账本示例](examples/ledger/README.zh-CN.md)用一组内存数据演示删除订单前后的销量变化。
