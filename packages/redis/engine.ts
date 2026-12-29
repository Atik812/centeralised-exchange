import { redisClient } from "./index"

const publisher = redisClient.duplicate();

publisher.on("Error",(error)=>{
    console.error(error)
})

await publisher.connect();
console.log("Engine waiting for orders...");

while(true){
    const response = await redisClient.brPop("cex:practice:requests",0);

    if(!response) continue;

    try {
        const message = JSON.parse(response.element)

        const {clientId , data} = message;
        const balance = 1000000;
        const requiredBalance = data.price * data.quantity;
        if(balance>=requiredBalance){
            await publisher.publish(clientId,JSON.stringify({
                success:true,
                message:"sufficient balance"
            }))
        } else {
            await publisher.publish(clientId,JSON.stringify({
                success:false,
                message:"Insufficient balance"
            }))
        }
    } catch (error) {
        console.log(error)
    }
}