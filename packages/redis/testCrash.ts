import { RedisManager } from "./index";

const manager = RedisManager.getInstance();

await manager.connect();

const streamName = "cex:test:orders";
const groupName = "engine-group";
const consumerName = "engine-1";

await manager.createConsumerGroup(streamName, groupName);

const message = {
    type: "create_order",
    clientId: crypto.randomUUID(),
    data: {
        userId: "atik",
        market: "BTC_USDT",
        side: "BUY"
    }
};

await manager.addToStream(streamName, message);

const response = await manager.readFromStream(
    streamName,
    groupName,
    consumerName
);

console.log("Received message:", response);

if (response) {
    console.log("Engine crashed before acknowledgement");

    process.exit(1);
}