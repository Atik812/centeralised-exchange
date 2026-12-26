export enum OrderSide {
    BUY = "BUY",
    SELL = "SELL"
}

export enum OrderStatus {
    OPEN = "OPEN",
    PARTIALLY_FILLED = "PARTIALLY_FILLED",
    FILLED = "FILLED",
    CANCELLED = "CANCELLED",
    REJECTED = "REJECTED"
}

export type Order = {
    orderId: string;
    userId: string;
    market: OrderMarket;
    side: OrderSide;
    type: OrderType;
    status: OrderStatus;
    price: bigint | null;
    quantity: bigint;
    filledQuantity: bigint;
    createdAt: number;
};
export type Fill = {
    id: string;
    market: OrderMarket;
    price: bigint;
    quantity: bigint;
    takerSide: OrderSide;

    makerId: string;
    takerId: string;

    makerOrderId: string;
    takerOrderId: string;

    createdAt: number;
};

export enum OrderType {
    LIMIT = "LIMIT",
    MARKET = "MARKET"
}

export enum OrderMarket {
    BTC_USDT = "BTC_USDT",
    ETH_USDT = "ETH_USDT",
    SOL_USDT = "SOL_USDT"
}
export * from "./precision";