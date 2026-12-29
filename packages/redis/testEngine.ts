import { RedisManager } from "./index";

const manager = RedisManager.getInstance();

await manager.connect();

console.log("Engine started...");

while (true) {
    const message = await manager.receiveFromQueue("cex:orders");

    if (!message) continue;

    console.log("Order received:", message);

    const response = {
        success: true,
        clientId: message.clientId,
        message: "Order placed successfully"
    };

    await manager.publishMessage(
        `response:${message.clientId}`,
        response
    );

    console.log("Response sent");
}