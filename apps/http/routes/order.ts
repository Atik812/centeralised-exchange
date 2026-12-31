import { Router } from "express"
import {
    createOrderSchema,
    cancelOrderSchema,
    getOrdersSchema,
    getOrderSchema,
    OrderType,
    parsePrice,
    parseQuantity,
    EngineMessageType,
    ORDER_ENGINE_STREAM_CONFIGS,
    type CreateOrderMessage,
    type GetOpenOrdersMessage,
    type GetOrderMessage
} from "@repo/common";
import { RedisManager } from "@repo/redis";


const orderRouter = Router()
const redisManager = RedisManager.getInstance();

orderRouter.get("/orders",async(req,res)=>{
    const result = getOrdersSchema.safeParse(req.query);
    if(!result.success){
        return res.status(400).json({
            success:false,
            error:result.error.issues
        })
    }

    const message : GetOpenOrdersMessage = {
        type:EngineMessageType.GET_OPEN_ORDERS,
        clientId:crypto.randomUUID(),
        data:{
            userId:"test-case1",
            ...result.data
        }
    }
    try {
        const response = await redisManager.waitForData(ORDER_ENGINE_STREAM_CONFIGS.stream,message);
        if(!response.ok){
            return res.status(400).json({
                success:false,
                error:response.error
            })
        }
        return res.status(200).json({
            success:true,
            data:response.data

        })
    } catch (error) {
        console.log("Open Orders error" , error)
        if(error instanceof Error && error.message === "Engine response timeout"){
            return res.status(500).json({
                success:false,
                error:"Engine response timeout"
            })
        }
        return res.status(503).json({
            success:false,
            error:"Engine communication failed",
            
        })
    }
    // return res.status(200).json({
    //     sucess:true,
    //     data:message
    // })
})

orderRouter.get("/order/:orderId",async(req,res)=>{
    const result = getOrderSchema.safeParse(req.params);
    if(!result.success){
        return res.status(400).json({
            success:false,
            error:result.error.issues
        })
    }

    const message:GetOrderMessage = {
        type:EngineMessageType.GET_ORDER,
        clientId:crypto.randomUUID(),
        data: {
            userId: "test-case1",
            orderId: result.data.orderId
        }
    }
    try {
        const response = await redisManager.waitForData(ORDER_ENGINE_STREAM_CONFIGS.stream,message)
        if(!response.ok){
            return res.status(400).json({
                success:false,
                error:response.error
            })
        }
        return res.status(200).json({
            success:true,
            data:response.data
        })

    } catch (error) {
        console.log("Get Order error : ", error)
        if(error instanceof Error && error.message === "Engine response timeout"){
            return res.status(504).json({
                success:false,
                error:"Engine response timeout"
            })
        }
        return res.status(503).json({
            success:false,
            error:"Engine communication failed"
        })
    }
    // return res.status(200).json({
    //     success:true,
    //     data:message
    // })
})


orderRouter.post("/order" ,async (req,res)=>{
    const result = createOrderSchema.safeParse(req.body)
    if(!result.success){
        return res.status(400).json({
            success: false,
            errors: result.error.issues
        });
    }
    const data = result.data

    const orderId = crypto.randomUUID();
    const clientId = crypto.randomUUID();
    const order = {
        orderId,
        userId:"test-case1",
        side:data.side,
        type:data.type,
        market:data.market,
        price:data.type === OrderType.LIMIT ? parsePrice(data.price).toString():null,
        quantity:parseQuantity(data.quantity).toString()

    }
    const message:CreateOrderMessage ={
        type:EngineMessageType.CREATE_ORDER,
        clientId,
        data:order
    }
    console.log("Engine Message:", message);

    try {
        const response = await redisManager.waitForData(ORDER_ENGINE_STREAM_CONFIGS.stream,message);
        if(!response.ok){
            return res.status(400).json({
            success:false,
            error:response.error
        })
        }
        return res.status(200).json({
            success:true,
            data: response.data
        })

    } catch (error) {
        console.error("Create order error:", error);

    if (
        error instanceof Error &&
        error.message === "Engine response timeout"
    ) {
        return res.status(504).json({
            success: false,
            error: "Engine response timeout",
            orderId
        });
    }
    return res.status(503).json({
        success: false,
        error: "Engine communication failed",
        orderId
    })
    }
    

    

})

orderRouter.delete("/order/:orderId", async(req, res) => {

    const result = cancelOrderSchema.safeParse(req.params);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            errors: result.error.issues
        });
    }

    const { orderId } = result.data;

    const clientId = crypto.randomUUID();

    const message = {
        type: EngineMessageType.CANCEL_ORDER,
        clientId,
        data: {
            orderId,
            userId: "test-case1"
        }
    };
    try {
        const response = await redisManager.waitForData(ORDER_ENGINE_STREAM_CONFIGS.stream,message)
        if(!response.ok){
            return res.status(400).json({
            success:false,
            error:response.error
        })
        }
        return res.status(200).json({
            success:true,
            data:response.data
        })

    } catch (error) {
         console.error("Cancel order error:", error);

    if (
        error instanceof Error &&
        error.message === "Engine response timeout"
    ) {
        return res.status(504).json({
            success: false,
            error: "Engine response timeout",
            orderId
        });
    }
    return res.status(503).json({
        success: false,
        error: "Engine communication failed",
        orderId
    })
    }

   
});

export default orderRouter;