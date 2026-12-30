import { RedisManager } from "@repo/redis";

import {
    ORDER_ENGINE_STREAM_CONFIGS,
    ENGINE_EVENT_STREAM_CONFIGS,
    EngineMessageType,
    type EngineRequest,
    type EngineResponse
} from "@repo/common";
import { Engine } from "./Engine";
const redisManager = RedisManager.getInstance();

await redisManager.connect();
const engine = new Engine();
const streamName = ORDER_ENGINE_STREAM_CONFIGS.stream;
const groupName = ORDER_ENGINE_STREAM_CONFIGS.groupName;
const consumerName = "engine-1";


// 1. Create the consumer group

await redisManager.createConsumerGroup(streamName, groupName);

console.log("Matching engine started...");


while (true) {

    try {

        const response = await redisManager.readFromStream(streamName,groupName,consumerName)

        if(!response) continue

        const streamId = response.id;
        const message: EngineRequest = response.data;
        const engineResponse : EngineResponse  = engine.process(message)
        console.log(engineResponse);
        await redisManager.addToStream(ENGINE_EVENT_STREAM_CONFIGS.stream,engineResponse);
        
        await redisManager.acknowledgeMessage(streamName,groupName,streamId)

    } catch (error) {

        console.error("Engine error:", error);

        await Bun.sleep(1000);
    }
}






















// import {
//     OrderSide,
//     OrderStatus,
//     type Order
// } from "@repo/common";

// function processOrder(order: Order) {
//     if (order.side === OrderSide.BUY) {
//         console.log("Processing BUY order");
//     } else {
//         console.log("Processing SELL order");
//     }
// }

// const order: Order = {
//     orderId: crypto.randomUUID(),
//     userId: "aman",
//     symbol: "BTC_USDT",
//     side: OrderSide.SELL,
//     price: 100,
//     quantity: 10,
//     filled: 0,
//     status: OrderStatus.OPEN,
//     createdAt: Date.now()
// };

// processOrder(order);
