import { RedisManager } from "./index";

const manager = RedisManager.getInstance();

await manager.connect();

await manager.subscribeToChannel("engine_response", (message) => {
    console.log("Response received:", message);
});

console.log("Waiting for engine responses...");