import {bindSidebar, createIconButton, createTextCell, createSortButton} from "./controls.mjs";
import {
  normaliseOrdersWithProducts, syncProductSalesFromOrders,
  productHasLinkedOrders, calculateCategorySales
} from "./orders.mjs";

const byId = id => document.getElementById(id);
const dollars = new Intl.NumberFormat("en-US", {style: "currency", currency: "USD"});
const money = amount => dollars.format(amount);
const sample = [
  {prodID: "CAP", prodName: "Cap", prodPrice: 12, prodCat: "Hats"},
  {prodID: "MUG", prodName: "Mug", prodPrice: 8, prodCat: "Drinkware"},
  {prodID: "BAG", prodName: "Tote", prodPrice: 16, prodCat: "Bags"}
];
let products, orders, nextID, sortKey = "orderID", direction = 1;
const announce = message => { byId("message").textContent = message; };

function reset() {
  products = sample.slice();
  orders = [{orderID: 1001, itemName: "Cap", qtyBought: 2, shipping: 3, taxes: 1}];
  nextID = 1002;
  sortKey = "orderID";
  direction = 1;
  byId("add").reset();
  byId("product").replaceChildren();
  render();
  announce("Order 1001 links to the cap by its saved name.");
}

function row(parent, values, action, handler) {
  const tr = document.createElement("tr");
  tr.append(...values.map(value => createTextCell(value)));
  const cell = createTextCell("");
  cell.append(createIconButton(action, "remove", handler));
  tr.append(cell);
  parent.append(tr);
}

function render() {
  orders = normaliseOrdersWithProducts(orders, products);
  products = syncProductSalesFromOrders(products, orders);
  const categories = calculateCategorySales(products, orders);
  const amount = orders.reduce((s, order) => s + order.orderTotal, 0);
  const merchandise = Object.values(categories).reduce((s, v) => s + v, 0);
  byId("revenue").textContent = money(amount);
  byId("merch").textContent = money(merchandise);
  byId("extras").textContent = money(amount - merchandise);

  const select = byId("product");
  const selected = select.value;
  select.replaceChildren(...products.map(p => new Option(p.prodName + " · " + money(p.prodPrice), p.prodID)));
  if (products.some(p => p.prodID === selected)) select.value = selected;
  byId("submit").disabled = select.disabled = products.length === 0;

  const lines = byId("lines");
  lines.replaceChildren();
  for (const [id, key] of [["byID", "orderID"], ["byTotal", "orderTotal"]]) {
    const heading = byId(id);
    if (key === sortKey) heading.setAttribute("aria-sort", direction > 0 ? "ascending" : "descending");
    else heading.removeAttribute("aria-sort");
  }
  const sorted = orders.slice().sort((a, b) => direction * (a[sortKey] - b[sortKey]));
  for (const order of sorted) {
    row(lines, [order.orderID, order.itemName, order.qtyBought, money(order.orderTotal)],
      "Remove order " + order.orderID, () => {
        orders = orders.filter(o => o.orderID !== order.orderID);
        render();
        announce("Removed order " + order.orderID + ". Sales updated.");
        (lines.querySelector("button") || byId("submit")).focus();
      });
  }

  const stock = byId("stock");
  stock.replaceChildren();
  for (const p of products) {
    row(stock, [p.prodName, p.prodCat, p.prodSold, money(categories[p.prodCat] || 0)],
      "Delete " + p.prodName, () => {
        if (productHasLinkedOrders(p.prodID, orders)) {
          announce("An order still references " + p.prodName + ". Remove its orders first.");
          return;
        }
        products = products.filter(item => item.prodID !== p.prodID);
        render();
        announce(products.length ? "Deleted " + p.prodName + "." : "Catalog empty. Reset the sample to start over.");
        (stock.querySelector("button") || byId("reset")).focus();
      });
  }
}

for (const [id, label, key] of [["byID", "Order", "orderID"], ["byTotal", "Total", "orderTotal"]]) {
  byId(id).append(createSortButton(label, () => {
    direction = key === sortKey ? -direction : 1;
    sortKey = key;
    render();
  }));
}
bindSidebar(byId("help"), byId("guide"), byId("close"));
byId("reset").addEventListener("click", reset);
byId("add").addEventListener("submit", event => {
  event.preventDefault();
  if (!products.length) return;
  const orderID = nextID++;
  orders.push({orderID, productID: byId("product").value, qtyBought: byId("quantity").valueAsNumber,
    shipping: byId("shipping").valueAsNumber, taxes: byId("tax").valueAsNumber});
  render();
  announce("Added order " + orderID + ". Sales updated.");
});
reset();
