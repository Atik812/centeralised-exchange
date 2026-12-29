import {redisClient} from "./index"

const subscriber = redisClient.duplicate();

subscriber.on("Error",(error)=> console.error(error))

await subscriber.connect()
type EngineResponse = {
    success:boolean,
    message:string
}


async function waitForData(price: number,quantity: number): Promise<EngineResponse> {

    const clientId = crypto.randomUUID();

    return new Promise((resolve, reject) => {

        // Step 1: Subscribe to clientId
        async function setup() {
            await subscriber.subscribe(clientId, async (message) => {
                const data = JSON.parse(message)
                await subscriber.unsubscribe(clientId)
                resolve(data)
            })

            const request = {
                clientId,
                type: "create_order",
                data: {
                    price,
                    quantity
                }
            }

            await redisClient.lPush("cex:practice:requests", JSON.stringify(request))
        }

        setup().catch(reject)
        // Step 2: Inside callback, parse incoming message

        // Step 3: Resolve the Promise with parsed response

        // Step 4: Unsubscribe from clientId

        // Step 5: Once subscription is established,
        // push the order into Redis

    });
}
const result = await waitForData(100, 5);

console.log(result);