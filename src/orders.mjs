const DEFAULT_ORDER_PRODUCT_IDS = {
    "1001": "PD001",
    "1002": "PD002",
    "1003": "PD003",
    "1004": "PD004",
    "1005": "PD005"
};

export function findProductForOrder(order, products) {
    if (order.productID) {
        const product = products.find(item => item.prodID === order.productID);
        if (product) return product;
    }

    // A saved item name takes precedence over the mapping for sample order IDs.
    const nameMatchedProduct = products.find(item =>
        item.prodName.toLowerCase() === String(order.itemName || "").toLowerCase()
    );
    if (nameMatchedProduct) return nameMatchedProduct;

    const mappedProductID = DEFAULT_ORDER_PRODUCT_IDS[order.orderID];
    if (mappedProductID) {
        return products.find(item => item.prodID === mappedProductID);
    }
}

export function normaliseOrdersWithProducts(orders, products) {
    return orders.map(order => {
        const product = findProductForOrder(order, products);
        const qtyBought = Number(order.qtyBought) || 0;
        const shipping = Number(order.shipping) || 0;
        const taxes = Number(order.taxes) || 0;
        const itemPrice = product ? Number(product.prodPrice) : Number(order.itemPrice) || 0;

        return {
            ...order,
            productID: product ? product.prodID : order.productID || "",
            itemName: product ? product.prodName : order.itemName,
            itemPrice,
            qtyBought,
            shipping,
            taxes,
            orderTotal: (itemPrice * qtyBought) + shipping + taxes
        };
    });
}

export function syncProductSalesFromOrders(products, orders) {
    const soldByProduct = new Map(products.map(product => [product.prodID, 0]));

    orders.forEach(order => {
        if (!order.productID) return;
        const quantity = Number(order.qtyBought) || 0;
        const currentQuantity = soldByProduct.get(order.productID) || 0;
        soldByProduct.set(order.productID, currentQuantity + quantity);
    });

    return products.map(product => ({
        ...product,
        prodSold: soldByProduct.get(product.prodID) || 0
    }));
}

export function productHasLinkedOrders(prodID, orders) {
    return orders.some(order => order.productID === prodID);
}

// Category sales count merchandise only. Shipping and taxes enter the order total.
export function calculateCategorySales(products, orders = []) {
    const categorySales = new Map();
    const productById = new Map(products.map(product => [product.prodID, product]));

    orders.forEach(order => {
        const product = productById.get(order.productID)
            || products.find(item => item.prodName === order.itemName);
        const category = product ? product.prodCat : "Uncategorised";
        const lineTotal = (Number(order.itemPrice) || 0) * (Number(order.qtyBought) || 0);
        categorySales.set(category, (categorySales.get(category) || 0) + lineTotal);
    });

    return Object.fromEntries(categorySales);
}
