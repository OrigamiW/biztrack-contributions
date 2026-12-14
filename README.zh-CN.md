# BizTrack · 订单与销售统计

[English](README.md) · [团队仓库](https://github.com/OrigamiW/biztrack)

顾客购买两顶单价 12 美元的帽子，另付 3 美元运费和 1 美元税款。订单收入是 **28 美元**，帽子品类的销售额是 **24 美元**。账本分别计算这两个金额，并在订单变化后重新统计商品销量。

[查看演示页面截图](images/ledger.png)

## 我负责的工作

我在课程团队中参与了 BizTrack 的开发。以下四个合并请求记录了我提交的改动。

| 工作内容 | 已合并的改动 |
| --- | --- |
| 表格渲染 | [#1](https://github.com/OrigamiW/biztrack/pull/1) · 用 DOM 方法创建单元格，通过 `textContent` 显示用户输入。 |
| 键盘操作 | [#2](https://github.com/OrigamiW/biztrack/pull/2) · 增加键盘排序、焦点样式和侧栏开关时的焦点管理。 |
| 订单一致性 | [#8](https://github.com/OrigamiW/biztrack/pull/8) · 补全历史订单与商品的匹配逻辑，按订单明细重算销量，防止误删仍有关联订单的商品。 |
| 边界情况与回归测试 | [#9](https://github.com/OrigamiW/biztrack/pull/9) · 优先按历史订单中的商品名匹配，再查示例映射表。删除最后一笔订单后，商品销量归零。 |

这个独立演示将[订单计算](src/orders.mjs)从浏览器存储中拆出，复用了[表格渲染与键盘操作](src/controls.mjs)的逻辑。[示例账本](src/ledger.mjs)和[自动化测试](tests/)通过一组保存在内存中的商品和订单展示这些功能。

## 本地运行

在仓库根目录使用 Node.js 18 或更高版本运行测试，再用 Python 3 启动本地服务。

```sh
node --test
python3 -m http.server 8000 --bind 127.0.0.1
```

打开[订单账本](http://127.0.0.1:8000/)，尝试删除订单 1001 关联的帽子。系统会提示先移除订单。移除订单后，检查销量是否归零，再删除商品。重置示例即可恢复初始数据。

用 Tab 键将焦点移到订单编号或总金额列的排序按钮，按回车键或空格键切换排序方向。打开键盘指南时，焦点移到指南内。按 Esc 键关闭指南后，焦点回到原按钮。
