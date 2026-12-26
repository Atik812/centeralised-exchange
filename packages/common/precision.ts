export const PRICE_PRECISION = 2;
export const QUANTITY_PRECISION = 8;

export function parseFixed(value: string,precision: number ): bigint {

    const input = value.trim();

    if (!/^\d+(\.\d+)?$/.test(input)) {
        throw new Error("Invalid numeric value");
    }

    const [integerPart, decimalPart = ""] = input.split(".");

    if (decimalPart.length > precision) {
        throw new Error(
            `Maximum ${precision} decimal places allowed`
        );
    }

    const paddedDecimal =
        decimalPart.padEnd(precision, "0");

    return BigInt(integerPart! + paddedDecimal);
}

export function formatFixed(value: bigint,precision: number): string {

    const scale = 10n ** BigInt(precision);


    const isNegative = value < 0n;

    const absoluteValue = isNegative ? -value : value;

    const integerPart = absoluteValue / scale;

    const decimalPart = absoluteValue % scale;

    const sign = isNegative ? "-" : "";

    if (precision === 0) {
        return sign + integerPart.toString();
    }

    const paddedDecimal = decimalPart
        .toString()
        .padStart(precision, "0");

    return `${sign}${integerPart}.${paddedDecimal}`;
}

export function parsePrice(value: string): bigint {
    return parseFixed(value, PRICE_PRECISION);
}

export function formatPrice(value: bigint): string {
    return formatFixed(value, PRICE_PRECISION);
}

export function parseQuantity(value: string): bigint {
    return parseFixed(value, QUANTITY_PRECISION);
}

export function formatQuantity(value: bigint): string {
    return formatFixed(value, QUANTITY_PRECISION);
}