import { RedisManager } from "./index";

const manager = RedisManager.getInstance();

await manager.connect();

const streamName = "cex:test:orders";
const groupName = "engine-group";
const consumerName = "engine-2";

// Check pending messages before recovery
const before = await manager.getPendingMessages(
    streamName,
    groupName
);

console.log("Before recovery:", before);

// Claim abandoned messages
const response = await manager.claimPendingMessages(
    streamName,
    groupName,
    consumerName,
    10000
);

console.log("Claimed messages:", response);