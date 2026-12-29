import { RedisManager } from "./index";

const manager = RedisManager.getInstance();

await manager.connect();

const message = {
    clientId: crypto.randomUUID(),
    type: "create_order",
    data: {
        userId: "atik",
        market: "BTC_USDT",
        side: "BUY",
        price: "6500000",
        quantity: "100000000"
    }
};

try {
    console.log("Sending order to engine...");

    const response = await manager.waitForData(
        "cex:orders",
        message
    );

    console.log("Engine response:", response);

} catch (error) {
    console.error(error);
}