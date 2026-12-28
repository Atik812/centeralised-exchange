import { redisClient } from "./index";

console.log("Waiting for orders...");

while (true) {

    const response = await redisClient.brPop(
        "cex:practice:orders",
        0
    );

    if (!response) continue;

    try {
        const message = JSON.parse(response.element);

        switch (message.type) {

            case "create_order":
                console.log("Processing new order");
                break;

            case "cancel_order":
                console.log("Processing cancellation");
                break;

            case "get_depth":
                console.log("Retrieving depth");
                break;

            default:
                console.log("Invalid command");
        }

        console.log("Message received:", message);

    } catch (error) {
        console.error("Invalid message:", response.element);
    }
}