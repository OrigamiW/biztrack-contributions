import test from "node:test";
import assert from "node:assert/strict";
import {orderCsv} from "../src/csv.mjs";

const order = {
  orderID: "1001", orderDate: "2024-01-05", itemName: "Baseball caps", itemPrice: 25,
  qtyBought: 3, shipping: 2.5, taxes: 9, orderTotal: 86.5, orderStatus: "Pending"
};

test("the exported order uses BizTrack's headings and includes shipping and taxes", () => {
  const header = "\uFEFFOrder ID,Order Date,Item Name,Item Price,Quantity Bought,Shipping,Taxes,Order Total,Order Status\r\n";
  assert.equal(orderCsv([]), header);
  assert.equal(orderCsv([order]), header + "1001,2024-01-05,Baseball caps,25.00,3,2.50,9.00,86.50,Pending");
});

test("CSV cells preserve punctuation and treat formula-like names as text", () => {
  const csv = orderCsv([{...order, itemName: 'Blue, "large"'}, {...order, itemName: '=1+1'}]);
  assert.ok(csv.includes(',"Blue, ""large""",'));
  assert.ok(csv.includes(",'=1+1,"));
});
