export type Balance = {
    available: bigint;
    locked: bigint;
};

export type UserBalances = Record<string, Balance>;