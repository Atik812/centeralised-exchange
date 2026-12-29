import { RedisManager} from "./index";

// const response = await redisClient.ping();

// console.log(response);

// await redisClient.set("practice:username", "atik");

// const username = await redisClient.get("practice:username");

// console.log(username);



// const a = RedisManager.getInstance();
// const b = RedisManager.getInstance();
// const c = RedisManager.getInstance();

// console.log("Same instance:", a === b);
// console.log("Same instance:", b === c);

// await a.connect();
// const message = {
//     type: "create_order",
//     clientId: crypto.randomUUID(),
//     data: {
//         userId: "atik",
//         market: "BTC_USDT",
//         side: "BUY",
//         price: "6500000",
//         quantity: "100000000"
//     }
// };

// const length = await a.sendToQueue("cex:orders", message);

// console.log("Queue length:", length);



const manager = RedisManager.getInstance();

await manager.connect();

console.log("Waiting for orders...");

while (true) {
    const message = await manager.receiveFromQueue("cex:orders");

    if (!message) continue;

    console.log("Order received:", message);
}