import {
    OrderSide,
    OrderStatus,
    type Order
} from "@repo/common";

const order: Order = {
    orderId: crypto.randomUUID(),
    userId: "atik",
    symbol: "BTC_USDT",
    side: OrderSide.BUY,
    price: 100,
    quantity: 20,
    filled: 0,
    status: OrderStatus.OPEN,
    createdAt: Date.now()
};

console.log("HTTP Backend");
console.log(order);
