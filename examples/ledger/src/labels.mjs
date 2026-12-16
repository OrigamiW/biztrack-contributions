const en = {
  skip: "Skip to orders", closeNav: "Close sidebar", menu: "Toggle sidebar", help: "Help",
  guide: "Keyboard guide", close: "Close", searchOrders: "Search orders", search: "Search",
  instructions: "Use Tab to move between controls. Press Enter or Space to sort a column. Edit an order to see how the totals and units sold change. Escape closes the form or this guide.",
  orders: "Orders", products: "Products", product: "Product", add: "Add Order",
  reset: "Reset Sample", save: "Save", cancel: "Cancel", action: "Action",
  orderID: "Order ID", orderDate: "Order Date", itemName: "Item Name", itemPrice: "Item Price",
  qtyBought: "Qty", shipping: "Shipping fee", taxes: "Taxes", orderTotal: "Order Total",
  orderStatus: "Order Status", pending: "Pending", revenue: "Total Revenue",
  merch: "Merchandise", extras: "Shipping & Tax",
  prodID: "Product ID", prodName: "Product Name", prodCat: "Category", prodPrice: "Price",
  prodSold: "Units Sold", sales: "Product Sales", sort: "Sort by ",
  editOrder: "Edit order ", deleteOrder: "Delete order ", deleteItem: "Delete ",
  empty: "No orders", noMatch: "No matching orders", emptyCatalog: "No products. Reset the sample to start again.",
  changed: id => "Order " + id + " updated.",
  created: id => "Order " + id + " added.",
  removed: id => "Order " + id + " removed.",
  blocked: item => "Remove the orders for " + item + " before deleting this product.",
  deleted: item => item + " removed.",
  restored: "Sample restored."
};

const zh = {
  skip: "跳到订单", closeNav: "关闭侧栏", menu: "切换侧栏", help: "帮助",
  guide: "键盘操作", close: "关闭", searchOrders: "搜索订单", search: "搜索",
  instructions: "按 Tab 键移动焦点。选中表头后，按回车键或空格键排序。编辑订单可以查看金额和销量的变化。按 Esc 键关闭表单或帮助。",
  orders: "订单", products: "商品", product: "商品", add: "添加订单",
  reset: "重置示例", save: "保存", cancel: "取消", action: "操作",
  orderID: "订单编号", orderDate: "订单日期", itemName: "商品名称", itemPrice: "商品价格",
  qtyBought: "数量", shipping: "运费", taxes: "税费", orderTotal: "订单总额",
  orderStatus: "订单状态", pending: "待处理", revenue: "总收入",
  merch: "商品销售额", extras: "运费与税费",
  prodID: "商品编号", prodName: "商品名称", prodCat: "类别", prodPrice: "单价",
  prodSold: "销量", sales: "商品销售额", sort: "按此列排序，",
  editOrder: "编辑订单 ", deleteOrder: "删除订单 ", deleteItem: "删除商品",
  empty: "暂无订单", noMatch: "没有匹配的订单", emptyCatalog: "商品已清空，请重置示例。",
  changed: id => "已更新订单 " + id + "。",
  created: id => "已添加订单 " + id + "。",
  removed: id => "已删除订单 " + id + "。",
  blocked: item => "请先移除关联订单，再删除商品“" + item + "”。",
  deleted: item => "已移除商品“" + item + "”。",
  restored: "已恢复示例数据。",
  "Baseball caps": "棒球帽", "Water bottles": "水瓶", "Sweatshirts": "卫衣",
  Hats: "帽子", Drinkware: "饮具", Clothing: "服装"
};

export const labels = {en, "zh-CN": zh};
