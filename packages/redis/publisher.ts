import {redisClient} from "./index";
// const message = {
//     market: "BTC_USDT",
//     price: "6500000",
//     quantity: "100000000",
//     timestamp: Date.now()
// };
const updates = [
    {
        channel: "btc_price",
        market: "BTC_USDT",
        price: "6500000"
    },
    {
        channel: "eth_price",
        market: "ETH_USDT",
        price: "350000"
    },
    {
        channel: "sol_price",
        market: "SOL_USDT",
        price: "15000"
    }
];

for(const update of updates){
    const subscribers = await redisClient.publish(update.channel, JSON.stringify(update))
    console.log("Published to:", update.channel);
    console.log("Total subscribers:", subscribers);
}


await redisClient.close();