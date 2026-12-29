import { RedisManager } from "./index";

const manager = RedisManager.getInstance();

await manager.connect();

const orders = [
    {
        userId: "atik",
        market: "BTC_USDT",
        side: "BUY"
    },
    {
        userId: "aman",
        market: "ETH_USDT",
        side: "SELL"
    },
    {
        userId: "virat",
        market: "SOL_USDT",
        side: "BUY"
    }
];

const responses = await Promise.allSettled(
    orders.map(async (order) => {

        // Generate a unique clientId
        const clientId = crypto.randomUUID()

        // Create the message object
        const message = {
            clientId,
            type: "create_order",
            data: order
        }
        console.log("Sending order:", order.userId, clientId);

        const response = await manager.waitForData("cex:orders",message)

        // Call manager.waitForData()

        // Return the response
        console.log("Response received:", order.userId, response);

        return response

    })
);

console.log(responses);