import { RedisManager } from "./index";

const manager = RedisManager.getInstance();

await manager.connect();

await manager.publishMessage("engine_response", {
    clientId: crypto.randomUUID(),
    success: true,
    message: "Order placed successfully"
});