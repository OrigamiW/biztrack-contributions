import test from "node:test";
import assert from "node:assert/strict";
import {
    calculateCategorySales,
    findProductForOrder,
    normaliseOrdersWithProducts,
    productHasLinkedOrders,
    syncProductSalesFromOrders
} from "../src/orders.mjs";

const products = [
    { prodID: "PD001", prodName: "Baseball caps", prodCat: "Hats", prodPrice: 12, prodSold: 20 },
    { prodID: "PD002", prodName: "Water bottles", prodCat: "Drinkware", prodPrice: 17, prodSold: 10 }
];

test("a valid product ID overrides the item name and sample order ID", () => {
    const order = { orderID: "1002", productID: "PD001", itemName: "Water bottles" };
    assert.equal(findProductForOrder(order, products), products[0]);
});

test("a saved name beats the sample mapping and restores the catalogue price", () => {
    const order = { orderID: "1001", itemName: "water BOTTLES", itemPrice: 999, qtyBought: 2 };
    const [saved] = normaliseOrdersWithProducts([order], products);
    assert.equal(saved.productID, "PD002");
    assert.equal(saved.itemName, "Water bottles");
    assert.equal(saved.itemPrice, 17);
    assert.equal(saved.orderTotal, 34);
    assert.equal(order.itemPrice, 999);
});

test("a sample order can be linked without a product ID or a matching name", () => {
    assert.equal(findProductForOrder({ orderID: "1001" }, products), products[0]);
});

test("a missing catalogue item keeps its recorded price and is uncategorised", () => {
    const orders = normaliseOrdersWithProducts([
        { orderID: "3020", itemName: "Print", itemPrice: "3.50", qtyBought: "2" }
    ], products);
    assert.equal(orders[0].productID, "");
    assert.equal(orders[0].orderTotal, 7);
    assert.deepEqual(calculateCategorySales(products, orders), { Uncategorised: 7 });
});

test("shipping and tax count toward order totals but stay out of category sales", () => {
    const orders = normaliseOrdersWithProducts([
        { productID: "PD001", qtyBought: "2", shipping: "3", taxes: "1" }
    ], products);
    assert.equal(orders[0].orderTotal, 28);
    assert.deepEqual(calculateCategorySales(products, orders), { Hats: 24 });
});

test("changing a product and deleting the last order rebuilds sales and deletion guards", () => {
    const orders = normaliseOrdersWithProducts([
        { productID: "PD001", qtyBought: 2 },
        { productID: "PD001", qtyBought: 3 }
    ], products);
    const sold = rows => syncProductSalesFromOrders(products, rows).map(p => p.prodSold);
    assert.deepEqual(sold(orders), [5, 0]);
    assert.deepEqual(calculateCategorySales(products, orders), { Hats: 60 });
    assert.equal(productHasLinkedOrders("PD001", orders), true);

    const edited = normaliseOrdersWithProducts([{ ...orders[0], productID: "PD002" }], products);
    assert.deepEqual(sold(edited), [0, 2]);
    assert.equal(productHasLinkedOrders("PD001", edited), false);
    assert.equal(productHasLinkedOrders("PD002", edited), true);
    assert.deepEqual(sold([]), [0, 0]);
    assert.deepEqual(calculateCategorySales(products, []), {});
    assert.equal(productHasLinkedOrders("PD002", []), false);
    assert.deepEqual(products.map(p => p.prodSold), [20, 10]);
});
