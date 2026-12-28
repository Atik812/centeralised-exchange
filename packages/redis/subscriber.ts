import {redisClient} from "./index"
import { formatPrice } from "@repo/common";
const subscribe = redisClient.duplicate()
subscribe.on("Error",(error)=>{
    console.error("subscribe errors :", error);
})
await subscribe.connect();

const channels = [
    "btc_price",
    "eth_price",
    "sol_price"
];

await subscribe.subscribe(channels, (message: string, channel: string) => {
    const data = JSON.parse(message);
    console.log("Price update received:", data);
    console.log(`${data.market} price updated: ${formatPrice(BigInt(data.price))}`)
    console.log(channel);
})

console.log("Subscribed to BTC price");


