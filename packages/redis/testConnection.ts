import { redisClient } from "./index";

const response = await redisClient.ping();

console.log(response);

await redisClient.set("practice:username", "atik");

const username = await redisClient.get("practice:username");

console.log(username);

await redisClient.close();