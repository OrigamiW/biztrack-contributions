import test from "node:test";
import assert from "node:assert/strict";
import {
  bindSidebar, createIconButton, createSortButton, createTextCell
} from "../src/controls.mjs";

class Element extends EventTarget {
  attributes = new Map();
  children = [];

  constructor(tag, ownerDocument) {
    super();
    this.tag = tag;
    this.ownerDocument = ownerDocument;
  }

  setAttribute(key, value) { this.attributes.set(key, String(value)); }
  getAttribute(key) { return this.attributes.get(key); }
  appendChild(child) { this.children.push(child); }
  click() { this.dispatchEvent(new Event("click")); }
  focus() { this.ownerDocument.activeElement = this; }
}

function setup(t) {
  const doc = new EventTarget();
  doc.createElement = tag => new Element(tag, doc);
  globalThis.document = doc;
  t.after(() => { delete globalThis.document; });
  return doc;
}

test("table cells preserve literal text, zero and missing values", t => {
  setup(t);
  const name = "<b>Travel mug</b> & tea";
  const cell = createTextCell(name, "product-name");
  assert.equal(cell.tag, "td");
  assert.equal(cell.textContent, name);
  assert.equal(cell.className, "product-name");
  assert.equal(cell.children.length, 0);
  assert.equal(createTextCell(0).textContent, "0");
  assert.equal(createTextCell(null).textContent, "");
  assert.equal(createTextCell(undefined).textContent, "");
});

test("action buttons expose one label and call the supplied handler", t => {
  setup(t);
  let clicks = 0;
  const action = createIconButton("Remove order 24", "remove", () => clicks++);
  assert.equal(action.tag, "button");
  assert.equal(action.type, "button");
  assert.equal(action.getAttribute("aria-label"), "Remove order 24");
  assert.equal(action.children[0].className, "remove");
  assert.equal(action.children[0].getAttribute("aria-hidden"), "true");
  action.click();
  assert.equal(clicks, 1);
});

test("sort controls use a native button and name the column", t => {
  setup(t);
  let direction = "ascending";
  const sort = createSortButton("Order total", () => { direction = "descending"; });
  assert.equal(sort.tag, "button");
  assert.equal(sort.type, "button");
  assert.equal(sort.textContent, "Order total");
  assert.equal(sort.getAttribute("aria-label"), "Sort by Order total");
  sort.click();
  assert.equal(direction, "descending");
});

test("sidebar focus and expanded state stay in sync for both buttons and Escape", t => {
  const doc = setup(t);
  const panel = doc.createElement("aside");
  panel.id = "details";
  const toggle = doc.createElement("button");
  const close = doc.createElement("button");
  const unbind = bindSidebar(panel, toggle, close);
  assert.equal(toggle.getAttribute("aria-controls"), "details");
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
  assert.equal(panel.hidden, true);
  assert.equal(doc.activeElement, undefined);

  const escape = () => {
    const event = new Event("keydown", { cancelable: true });
    doc.dispatchEvent(Object.assign(event, { key: "Escape" }));
    return event.defaultPrevented;
  };

  for (const dismiss of [() => close.click(), () => toggle.click(), () => assert.ok(escape())]) {
    toggle.click();
    assert.equal(toggle.getAttribute("aria-expanded"), "true");
    assert.equal(panel.hidden, false);
    assert.equal(doc.activeElement, close);
    dismiss();
    assert.equal(panel.hidden, true);
    assert.equal(toggle.getAttribute("aria-expanded"), "false");
    assert.equal(doc.activeElement, toggle);
    assert.equal(escape(), false);
  }

  unbind();
  toggle.click();
  assert.equal(panel.hidden, true);
  panel.hidden = false;
  close.click();
  assert.equal(escape(), false);
  assert.equal(panel.hidden, false);
});
