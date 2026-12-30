import { z } from "zod";
import { parsePrice, parseQuantity } from "./precision";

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

const MAX_BIGINT = 9223372036854775807n;

const priceSchema = z.string().max(32).refine((value) => {
    try {
        const price = parsePrice(value);

        return price > 0n && price <= MAX_BIGINT;
    } catch {
        return false;
    }
}, "Invalid price");

const quantitySchema = z.string().max(32).refine((value) => {
    try {
        const quantity = parseQuantity(value)
        return quantity>0n && quantity<= MAX_BIGINT
    } catch (error) {
        return false
    }

}, "Invalid quantity");

export const createOrderSchema = z.discriminatedUnion(
    "type",
    [
        z.object({
            market: z.enum(OrderMarket),
            side: z.enum(OrderSide),
            type: z.literal(OrderType.LIMIT),
            price: priceSchema,
            quantity: quantitySchema
        }).strict(),

        z.object({
            market: z.enum(OrderMarket),
            side: z.enum(OrderSide),
            type: z.literal(OrderType.MARKET),
            quantity: quantitySchema
        }).strict()
    ]
);
export type CreateOrderInput = z.infer<
    typeof createOrderSchema
>;

export const cancelOrderSchema = z.object({
    orderId: z.string().uuid()
});

export enum Asset {
    BTC = "BTC",
    ETH = "ETH",
    SOL = "SOL",
    USDT = "USDT"
}

export const getBalanceSchema = z.object({
    asset: z.enum(Asset).optional()
}).strict();

export const addBalanceSchema = z.object({
    asset: z.enum(Asset),
    quantity: quantitySchema
}).strict();

export const getDepthSchema = z.object({
    market: z.enum(OrderMarket),

    limit: z.coerce.number()
        .int()
        .min(1)
        .max(100)
        .default(20)
}).strict();

export const getTradesSchema = z.object({
    market: z.enum(OrderMarket),

    limit: z.coerce.number()
        .int()
        .min(1)
        .max(100)
        .default(50)
}).strict();

export const getOrdersSchema = z.object({
    market: z.enum(OrderMarket).optional(),

    status: z.enum(OrderStatus).optional(),

    limit: z.coerce.number()
        .int()
        .min(1)
        .max(100)
        .default(20)
}).strict();

export const getOrderSchema = z.object({
    orderId: z.string().uuid()
});

export const getFillsSchema = z.object({
    market: z.enum(OrderMarket).optional(),

    limit: z.coerce.number()
        .int()
        .min(1)
        .max(100)
        .default(20)
}).strict();

export const getKlinesSchema = z.object({
    market: z.enum(OrderMarket),

    interval: z.enum([
        "1m",
        "5m",
        "15m",
        "1h",
        "4h",
        "1d"
    ]),

    limit: z.coerce.number()
        .int()
        .min(1)
        .max(500)
        .default(100)
}).strict();

export * from "./streams";
export * from "./messages";