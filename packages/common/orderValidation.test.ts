import { test, expect } from "bun:test";
import { createOrderSchema } from "./index";

test("Valid LIMIT order", () => {
    const result = createOrderSchema.safeParse({
        market: "BTC_USDT",
        side: "BUY",
        type: "LIMIT",
        price: "100.50",
        quantity: "5"
    });

    expect(result.success).toBe(true);
});

test("LIMIT order without price", () => {
    const result = createOrderSchema.safeParse({
        market: "BTC_USDT",
        side: "BUY",
        type: "LIMIT",
        quantity: "5"
    });

    expect(result.success).toBe(false);
});

test("Valid MARKET order", () => {
    const result = createOrderSchema.safeParse({
        market: "SOL_USDT",
        side: "SELL",
        type: "MARKET",
        quantity: "2.5"
    });

    expect(result.success).toBe(true);
});

test("Negative quantity", () => {
    const result = createOrderSchema.safeParse({
        market: "ETH_USDT",
        side: "BUY",
        type: "LIMIT",
        price: "100",
        quantity: "-5"
    });

    expect(result.success).toBe(false);
});