import { redisClient } from "./index";
const messages = [
    {
        type: "create_order",
        clientId: crypto.randomUUID(),
        data: {
            orderId: crypto.randomUUID(),
            userId: "test-case1",
            market: "BTC_USDT",
            side: "BUY",
            price: "10050",
            quantity: "500000000"
        }
    },
    {
        type: "cancel_order",
        clientId: crypto.randomUUID(),
        data: {
            orderId: crypto.randomUUID(),
            userId: "test-case1"
        }
    },
    {
        type: "get_depth",
        clientId: crypto.randomUUID(),
        data: {
            market: "BTC_USDT",
            limit: 10
        }
    }
];
for (const message of messages) {
        const queueLength = await redisClient.lPush(
            "cex:practice:orders",
            JSON.stringify(message)
        );
    // Push the current message into Redis

    // Print the message type
    console.log(`${message.type} pushed`);
    console.log("Queue length:", queueLength);

}



console.log("Order pushed successfully");


await redisClient.close();