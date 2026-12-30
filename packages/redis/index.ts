
import { createClient } from "redis";
import type {EngineRequest,EngineResponse} from "@repo/common";
type PendingRequest = {
    resolve: (response: EngineResponse) => void;
    reject: (error: Error) => void;
    timeout: ReturnType<typeof setTimeout>;
};


export class RedisManager {

    private static instance: RedisManager;

    private client;
    private publisher;
    private subscriber;
    private streamReader;
    private pendingRequests = new Map<string, PendingRequest>();

    // 1. Create Redis clients
    private constructor() {
        console.log("RedisManager instance created");

        this.client = createClient({
            url: process.env.REDIS_URL ?? "redis://localhost:6379"
        });

        this.publisher = this.client.duplicate();
        this.subscriber = this.client.duplicate();
        this.streamReader = this.client.duplicate();

        // Handle Redis errors
        this.client.on("error", (error) => {
            console.error("Redis Client Error:", error);
        });

        this.publisher.on("error", (error) => {
            console.error("Redis Publisher Error:", error);
        });

        this.subscriber.on("error", (error) => {
            console.error("Redis Subscriber Error:", error);
        });
        this.streamReader.on("error", (error) => {
            console.error("Redis Stream Reader Error:", error);
        });
    }

    // 2. Singleton pattern
    public static getInstance(): RedisManager {
        if (!RedisManager.instance) {
            RedisManager.instance = new RedisManager();
        }

        return RedisManager.instance;
    }

    // 3. Connect all Redis clients
    public async connect(): Promise<void> {
    await Promise.all([
        this.client.connect(),
        this.publisher.connect(),
        this.subscriber.connect(),
        this.streamReader.connect()
    ]);

        console.log("All Redis clients connected");
    }
    public async sendToQueue( queueName: string,message: object) {
    // Push the message into Redis
       const queueLength =  await this.client.lPush(queueName, JSON.stringify(message))
    // Return the queue length
        return queueLength
    }
    public async receiveFromQueue(queueName: string) {

    // Wait for a message using brPop()
        const response = await this.client.brPop(queueName, 0)
        if(!response) return null
    // Check if response exists
        const message = JSON.parse(response.element)
    // Convert the JSON string into a JavaScript object
        return message
    // Return the parsed message
    }
    public async publishMessage( channel: string, message: object ) {
    // Publish the message
    const subscribers = await this.publisher.publish(channel,JSON.stringify(message))
        return subscribers
    // Return the number of subscribers
    }
    public async subscribeToChannel(channel: string,callback: (message: object) => void) {
    // Subscribe using this.subscriber
     await this.subscriber.subscribe(channel,(message)=>{
        const data = JSON.parse(message)
        callback(data)
    })
    
    }
    public async waitForData(streamName: string,message: EngineRequest): Promise<EngineResponse> {

    return new Promise<EngineResponse>((resolve, reject) => {

        const timeout = setTimeout(() => {
            // this.pendingRequests.get(message.clientId)
            if(this.pendingRequests.has(message.clientId)){
                this.pendingRequests.delete(message.clientId);
                reject(new Error("Engine response timeout"))
            } 
            
        }, 5000);
        this.pendingRequests.set(message.clientId, {
            resolve,
            reject,
            timeout
        });
        this.addToStream(streamName, message).catch((error) => {
           clearTimeout(timeout) 
           this.pendingRequests.delete(message.clientId)
           reject(error)
        });

        });
    }
    private handleEngineResponse(response: EngineResponse): void {
        const pending = this.pendingRequests.get(response.clientId)

        if(!pending) return;
        clearTimeout(pending.timeout)
        this.pendingRequests.delete(response.clientId)
        pending.resolve(response)

    }
    public async startResponseListener(streamName:string , groupName:string , consumerName:string): Promise<void> {
            await this.createConsumerGroup(streamName,groupName);
            console.log("Listening for engine responses...");
            while(true){
                try {
                    const response = await this.readFromStream(streamName,groupName,consumerName);
                    
                    if(!response) continue;
                    this.handleEngineResponse(response.data)
                    await this.acknowledgeMessage(streamName,groupName,response.id)

                } catch (error) {
                    console.error("Response listener error:", error);
                    await Bun.sleep(1000)
                }
            }
    }
//   we are using stream method now   public async waitForData(queueName: string,message: {clientId: string;type: string;data: object;}): Promise<object> {

//     const channel = `response:${message.clientId}`;
//         //error in this code it is syncronous and sentoque can execute first                           const timeout = setTimeout(() => {
// //                 this.subscriber.unsubscribe(channel);
// //                 reject(new Error("Engine response timeout"));
// //             }, 5000);

// //             this.subscriber.subscribe(channel, (response) => {
// //                 clearTimeout(timeout);
// //                 this.subscriber.unsubscribe(channel)
// //                 resolve(JSON.parse(response));
// //             }).catch(reject);

// //             //this.sendToQueue(queueName, message).catch(reject)
//     return new Promise<Object>((resolve,reject)=>{
//         const timeout = setTimeout(()=>{
//             reject(new Error("Engine response timeout"))
//         },5000)
//         const start = async () => {
//             try {
//                 await this.subscriber.subscribe(channel,(response)=>{
//                     try {
//                         const data = JSON.parse(response)
//                         clearTimeout(timeout);
//                         resolve(data)
//                     } catch (error) {
//                         reject(error)
//                     }
//                 })
//                 await this.sendToQueue(queueName,message)
//             } catch (error) {
//                 reject(error)
//             }
//         }
//         void start()
//     }).finally(async () => {
//         await this.subscriber.unsubscribe(channel)
//     })
    
//     }
    public async addToStream(streamName: string,message: object): Promise<string> {

    // Add the message using xAdd()
        const streamID = await this.client.xAdd(streamName,"*",{data:JSON.stringify(message)})
        return streamID
    }
    public async createConsumerGroup(streamName: string,groupName: string): Promise<void> {
       try {
        const success = await this.client.xGroupCreate(streamName,groupName,"0",{MKSTREAM: true})
        console.log(success)
       } catch (error) {
            if(error instanceof Error && error.message.startsWith("BUSYGROUP")){
                console.log("Consumer group already exists");
            } else {
                throw(error)
            }
       }
    }
    public async readFromStream(streamName: string,groupName: string,consumerName: string) {
    // Read messages using xReadGroup()
    const response = await this.streamReader.xReadGroup(groupName,consumerName,{key:streamName, id:">"},{COUNT:1,BLOCK:5000})
    // Check whether the response exists
    if(!response) return null
    // Extract the first message entry
        
        const streams = response.find((items)=> items.name === streamName)
        const entry = streams?.messages[0]
        // Check whether entry exists
        if (!entry) return null;

        // Extract the stream ID
        const id = entry.id

        // Convert the JSON string into an object
        const data = JSON.parse(entry.message.data)

        // Return both
        return {
            id,
            data
        };
    }
    public async acknowledgeMessage(streamName: string,groupName: string,messageId: string): Promise<number> {
        const ackmessages = await this.client.xAck(streamName,groupName,messageId);
        return ackmessages
    // Acknowledge the message using xAck()

    // Return the number of acknowledged messages
    }
    public async getPendingMessages(streamName: string,groupName: string) {
        const pendingsummary = await this.client.xPending(streamName,groupName)
        return pendingsummary
    }
    public async claimPendingMessages(streamName: string,groupName: string,consumerName: string,minIdleTime: number) {
    // Execute xAutoClaim()
        const response = await this.client.xAutoClaim(streamName,groupName,consumerName,minIdleTime,"0-0",{COUNT:10})
        return response
    }
}

