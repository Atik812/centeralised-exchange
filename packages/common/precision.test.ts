import { describe, expect, test } from "bun:test";

import {
    parsePrice,
    formatPrice,
    parseQuantity,
    formatQuantity
} from "./precision";

describe("Price conversion", () => {

    test("Convert decimal price to bigint", () => {
        expect(parsePrice("30.50")).toBe(3050n);
    });

    test("Convert integer price to bigint", () => {
        expect(parsePrice("100")).toBe(10000n);
    });

    test("Convert bigint to decimal price", () => {
        expect(formatPrice(3005n)).toBe("30.05");
    });

    test("Reject excessive precision", () => {
        expect(() => parsePrice("30.555")).toThrow();
    });

    test("Reject invalid input", () => {
        expect(() => parsePrice("abc")).toThrow();
    });
});

describe("Quantity conversion", () => {

    test("Convert fractional quantity", () => {
        expect(parseQuantity("0.001")).toBe(100000n);
    });

    test("Format fractional quantity", () => {
        expect(formatQuantity(100000n)).toBe("0.00100000");
    });

    test("Smallest supported quantity", () => {
        expect(parseQuantity("0.00000001")).toBe(1n);
    });
});