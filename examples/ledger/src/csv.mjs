// Keep the column order and decimal formatting of BizTrack's order export.
const columns = [
  ["orderID", "Order ID"], ["orderDate", "Order Date"], ["itemName", "Item Name"],
  ["itemPrice", "Item Price"], ["qtyBought", "Quantity Bought"], ["shipping", "Shipping"],
  ["taxes", "Taxes"], ["orderTotal", "Order Total"], ["orderStatus", "Order Status"]
];
const currency = new Set(["itemPrice", "shipping", "taxes", "orderTotal"]);

function cell(value) {
  let text = String(value ?? "");
  if (/^\s*[=+\-@]/.test(text)) text = "'" + text;
  return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

export function orderCsv(orders) {
  const header = columns.map(([, title]) => title).join(",");
  const lines = orders.map(order => columns.map(([key]) =>
    cell(currency.has(key) ? order[key].toFixed(2) : order[key])).join(","));
  return "\uFEFF" + header + "\r\n" + lines.join("\r\n");
}

export function downloadOrders(orders) {
  const file = new Blob([orderCsv(orders)], {type: "text/csv;charset=utf-8"});
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "biztrack_order_table.csv";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
