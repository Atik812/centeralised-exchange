import {
    OrderSide,
    OrderStatus,
    type Order
} from "@repo/common";

function processOrder(order: Order) {
    if (order.side === OrderSide.BUY) {
        console.log("Processing BUY order");
    } else {
        console.log("Processing SELL order");
    }
}

const order: Order = {
    orderId: crypto.randomUUID(),
    userId: "aman",
    symbol: "BTC_USDT",
    side: OrderSide.SELL,
    price: 100,
    quantity: 10,
    filled: 0,
    status: OrderStatus.OPEN,
    createdAt: Date.now()
};

processOrder(order);
