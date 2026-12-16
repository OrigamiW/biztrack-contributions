import {bindSidebar, createIconButton, createTextCell, createSortButton} from "./controls.mjs";
import {
  normaliseOrdersWithProducts, syncProductSalesFromOrders,
  productHasLinkedOrders, calculateCategorySales
} from "./orders.mjs";
import {labels} from "./labels.mjs";

const byId = id => document.getElementById(id);
const money = new Intl.NumberFormat("en-US", {style: "currency", currency: "USD"}).format;
const sample = [
  {prodID: "PD001", prodName: "Baseball caps", prodPrice: 25, prodCat: "Hats"},
  {prodID: "PD002", prodName: "Water bottles", prodPrice: 48.50, prodCat: "Drinkware"},
  {prodID: "PD003", prodName: "Sweatshirts", prodPrice: 17.50, prodCat: "Clothing"}
];
const orderFields = ["orderID", "orderDate", "itemName", "itemPrice", "qtyBought",
  "shipping", "taxes", "orderTotal", "orderStatus"];
const productFields = ["prodID", "prodName", "prodCat", "prodPrice", "prodSold", "sales"];
const form = byId("add");
const search = byId("searchInput");
const picker = byId("product");
const message = byId("message");
const sort = {};
let products, orders, nextID, totals, previous, editing, opener;
let text = labels.en;

const translate = value => Object.hasOwn(text, value) ? text[value] : value;

function announce(value, warning = false) {
  message.classList.toggle("warning", warning);
  message.textContent = value;
}

// Keep the immediately preceding sales figures across searches and sorts.
function recalculate() {
  previous = totals;
  orders = normaliseOrdersWithProducts(orders, products);
  products = syncProductSalesFromOrders(products, orders);
  const categories = calculateCategorySales(products, orders);
  const revenue = orders.reduce((sum, o) => sum + o.orderTotal, 0);
  const merch = Object.values(categories).reduce((sum, value) => sum + value, 0);
  totals = {
    revenue, merch, extras: orders.reduce((sum, o) => sum + o.shipping + o.taxes, 0),
    sold: new Map(products.map(p => [p.prodID, p.prodSold]))
  };
}

function showChange(node, before, after, format = String) {
  const changed = before != null && format(before) !== format(after);
  node.classList.toggle("delta", changed);
  node.replaceChildren();
  if (changed) {
    const old = document.createElement("span");
    old.className = "before";
    old.textContent = format(before) + " → ";
    node.append(old);
  }
  node.append(format(after));
}

function action(label, icon, handler) {
  const button = createIconButton(label, icon, handler);
  button.querySelector("i").append(makeIcon(icon));
  return button;
}

function makeIcon(id) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS(svg.namespaceURI, "use");
  use.setAttribute("href", "#" + id);
  svg.append(use);
  return svg;
}

function columns(table, fields) {
  const header = byId(table + "-head");
  header.replaceChildren();
  for (const key of fields) {
    const th = document.createElement("th");
    th.scope = "col";
    th.dataset.key = key;
    const button = createSortButton(text[key], () => {
      sort[table] = {key, dir: sort[table]?.key === key ? -sort[table].dir : 1};
      render();
    });
    button.setAttribute("aria-label", text.sort + text[key]);
    th.append(button);
    header.append(th);
  }
  const last = document.createElement("th");
  last.scope = "col";
  last.textContent = text.action;
  header.append(last);
}

function sorted(table, rows) {
  const rule = sort[table];
  for (const cell of byId(table + "-head").children) {
    if (rule && cell.dataset.key === rule.key) {
      cell.setAttribute("aria-sort", rule.dir > 0 ? "ascending" : "descending");
    } else cell.removeAttribute("aria-sort");
  }
  if (!rule) return rows;
  const {key, dir} = rule;
  return rows.slice().sort((a, b) => {
    if (typeof a[key] === "number") return dir * (a[key] - b[key]);
    return dir * String(translate(a[key])).localeCompare(
      String(translate(b[key])), document.documentElement.lang, {numeric: true});
  });
}

function addRow(body, fields, values, buttons) {
  const row = body.insertRow();
  for (const key of fields) {
    const cell = createTextCell(values[key], key === "orderTotal" ? "order-total" : "");
    cell.dataset.label = text[key];
    row.append(cell);
  }
  const actions = createTextCell("", "action");
  actions.append(...buttons);
  row.append(actions);
  return row;
}

function emptyRow(body, count, label) {
  const cell = createTextCell(label, "empty");
  cell.colSpan = count + 1;
  body.insertRow().append(cell);
}

function render() {
  for (const key of ["revenue", "merch", "extras"]) {
    showChange(byId(key), previous?.[key], totals[key], money);
  }
  const selected = picker.value;
  picker.replaceChildren(...products.map(p =>
    new Option(translate(p.prodName) + " · " + money(p.prodPrice), p.prodID)));
  if (products.some(p => p.prodID === selected)) picker.value = selected;
  byId("new-order").disabled = picker.disabled = products.length === 0;

  const query = search.value.trim().toLowerCase();
  const lines = byId("lines");
  lines.replaceChildren();
  for (const o of sorted("order", orders)) {
    const values = {
      ...o, itemName: translate(o.itemName), itemPrice: money(o.itemPrice),
      shipping: money(o.shipping), taxes: money(o.taxes), orderTotal: money(o.orderTotal),
      orderStatus: text.pending
    };
    if (!orderFields.some(key => String(values[key]).toLowerCase().includes(query))) continue;
    const status = document.createElement("span");
    status.className = "status";
    status.textContent = text.pending;
    const row = addRow(lines, orderFields, values, [
      action(text.editOrder + o.orderID, "edit", event => openForm(o, event.currentTarget)),
      action(text.deleteOrder + o.orderID, "trash", () => removeOrder(o.orderID))
    ]);
    row.cells[orderFields.indexOf("orderStatus")].replaceChildren(status);
  }
  if (!lines.rows.length) emptyRow(lines, orderFields.length, orders.length ? text.noMatch : text.empty);

  const stock = byId("stock");
  stock.replaceChildren();
  const catalog = products.map(p => ({...p, sales: p.prodPrice * p.prodSold}));
  for (const p of sorted("product", catalog)) {
    const oldSold = previous?.sold.get(p.prodID);
    const row = addRow(stock, productFields, {
      ...p, prodName: translate(p.prodName), prodCat: translate(p.prodCat), prodPrice: money(p.prodPrice)
    }, [action(text.deleteItem + translate(p.prodName), "trash", () => removeProduct(p))]);
    showChange(row.cells[productFields.indexOf("prodSold")], oldSold, p.prodSold);
    showChange(row.cells[productFields.indexOf("sales")],
      oldSold == null ? null : oldSold * p.prodPrice, p.sales, money);
  }
  if (!products.length) emptyRow(stock, productFields.length, text.emptyCatalog);
}

function removeOrder(id) {
  closeForm();
  orders = orders.filter(o => o.orderID !== id);
  recalculate();
  render();
  announce(text.removed(id));
  (byId("lines").querySelector("button") || byId("new-order")).focus({preventScroll: true});
}

function removeProduct(product) {
  const name = translate(product.prodName);
  if (productHasLinkedOrders(product.prodID, orders)) {
    announce(text.blocked(name), true);
    message.scrollIntoView({block: "nearest"});
    return;
  }
  closeForm();
  products = products.filter(p => p.prodID !== product.prodID);
  recalculate();
  render();
  announce(text.deleted(name));
  (byId("stock").querySelector("button") || byId("reset")).focus({preventScroll: true});
}

function openForm(order, button) {
  editing = order;
  opener = button;
  form.reset();
  if (order) {
    picker.value = order.productID;
    byId("quantity").value = order.qtyBought;
    byId("shipping").value = order.shipping.toFixed(2);
    byId("tax").value = order.taxes.toFixed(2);
  }
  form.hidden = false;
  byId("submit").textContent = editing ? text.save : text.add;
  (editing ? byId("quantity") : picker).focus();
}

function closeForm(restoreFocus = false) {
  form.hidden = true;
  editing = null;
  if (restoreFocus) (opener?.isConnected ? opener : byId("new-order")).focus();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!products.length || !picker.value) return;
  const order = {
    orderID: editing?.orderID ?? String(nextID++),
    orderDate: editing?.orderDate ?? new Date().toLocaleDateString("sv-SE"),
    productID: picker.value, qtyBought: byId("quantity").valueAsNumber,
    shipping: byId("shipping").valueAsNumber, taxes: byId("tax").valueAsNumber,
    orderStatus: "Pending"
  };
  if (editing) orders = orders.map(o => o.orderID === order.orderID ? order : o);
  else orders.push(order);
  announce(editing ? text.changed(order.orderID) : text.created(order.orderID));
  closeForm();
  search.value = "";
  recalculate();
  render();
  byId("new-order").focus({preventScroll: true});
});

function reset() {
  closeForm();
  products = sample.slice();
  orders = [{orderID: "1001", orderDate: "2024-01-05", itemName: "Baseball caps",
    qtyBought: 2, shipping: 2.50, taxes: 9, orderStatus: "Pending"}];
  nextID = 1002;
  totals = null;
  sort.order = sort.product = null;
  search.value = "";
  picker.replaceChildren();
  recalculate();
  render();
}

function setLanguage(lang) {
  text = labels[lang];
  document.documentElement.lang = lang;
  document.title = text.orders + " · BizTrack";
  document.querySelectorAll("[data-text]").forEach(el => el.textContent = text[el.dataset.text]);
  document.querySelectorAll("button[data-label], input[data-label]").forEach(el => el.setAttribute("aria-label", text[el.dataset.label]));
  const chinese = lang === "zh-CN";
  byId("language").lang = chinese ? "en" : "zh-CN";
  byId("language").textContent = chinese ? "English" : "中文";
  search.placeholder = text.search;
  columns("order", orderFields);
  columns("product", productFields);
  announce("");
}

const narrow = matchMedia("(max-width: 1180px)");
const sidebar = byId("sidebar");
const toggle = byId("toggle");
function showMenu(open) {
  sidebar.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
}
function selectSection(section) {
  for (const link of sidebar.querySelectorAll(".menu a")) {
    if (link.hash === "#" + section) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
showMenu(!narrow.matches);
narrow.addEventListener("change", () => showMenu(!narrow.matches));
toggle.addEventListener("click", () => {
  showMenu(sidebar.hidden);
  if (!sidebar.hidden && narrow.matches) byId("hide-nav").focus();
});
byId("hide-nav").addEventListener("click", () => {
  showMenu(false);
  toggle.focus();
});
for (const link of sidebar.querySelectorAll("a")) {
  link.addEventListener("click", () => {
    if (narrow.matches) showMenu(false);
    byId(link.hash.slice(1)).focus();
  });
}
for (const id of ["orders", "products"]) {
  byId(id).addEventListener("focusin", () => selectSection(id));
}
bindSidebar(byId("help"), byId("guide"), byId("close"));
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || event.defaultPrevented) return;
  if (narrow.matches && !sidebar.hidden) byId("hide-nav").click();
  else if (!form.hidden) closeForm(true);
});
byId("language").addEventListener("click", () => {
  setLanguage(byId("language").lang);
  if (!form.hidden) byId("submit").textContent = editing ? text.save : text.add;
  render();
  if (narrow.matches) byId("hide-nav").click();
});
byId("new-order").addEventListener("click", event => openForm(null, event.currentTarget));
byId("reset").addEventListener("click", () => {
  reset();
  announce(text.restored);
});
byId("cancel").addEventListener("click", () => closeForm(true));
search.addEventListener("input", render);
setLanguage("en");
reset();
