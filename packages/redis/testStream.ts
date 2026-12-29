import { RedisManager } from "./index";

const manager = RedisManager.getInstance();

await manager.connect();

const streamName = "cex:test:orders";
const groupName = "engine-group";
const consumerName = "engine-1";

// 1. Create consumer group
await manager.createConsumerGroup(streamName, groupName);

// 2. Create order message
const message = {
    type: "create_order",
    clientId: crypto.randomUUID(),
    data: {
        userId: "atik",
        market: "BTC_USDT",
        side: "BUY",
        price: "6500000",
        quantity: "100000000"
    }
};

// 3. Add message to stream
const streamId = await manager.addToStream(
    streamName,
    message
);

console.log("Stream ID:", streamId);

// 4. Read message
const response = await manager.readFromStream(
    streamName,
    groupName,
    consumerName
);

console.log("Received message:", response);

// 5. Simulate successful processing
if (response) {
    const acknowledged = await manager.acknowledgeMessage(
        streamName,
        groupName,
        response.id
    );

    console.log("Acknowledged:", acknowledged);
}