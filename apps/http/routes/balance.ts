import {  Router } from "express";
import {getBalanceSchema,addBalanceSchema,parseQuantity , EngineMessageType, ORDER_ENGINE_STREAM_CONFIGS, type GetUserBalanceMessage} from "@repo/common"
import { RedisManager } from "@repo/redis";
const balanceRouter = Router();
const redisManager = RedisManager.getInstance()

balanceRouter.get("/balance",async(req,res)=>{
    const result = getBalanceSchema.safeParse(req.query);
    if(!result.success){
        return res.status(400).json({
            success:false,
            errors:result.error.issues
        })
    }
    const clientId = crypto.randomUUID();
    const message:GetUserBalanceMessage={
        type:EngineMessageType.GET_USER_BALANCE,
        clientId,
        data:{
            userId:"test-case1",
            // assest:result.data.asset
        }
    }
    try {
        const response = await redisManager.waitForData(ORDER_ENGINE_STREAM_CONFIGS.stream ,message)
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
        console.error("Get balance error:", error);
       if (
        error instanceof Error &&
        error.message === "Engine response timeout"
    ) {
        return res.status(504).json({
            success: false,
            error: "Engine response timeout",
            
        });
    }
    return res.status(503).json({
        success: false,
        error: "Engine communication failed",
        
    })
    }
    // return res.status(200).json({
    //     success:true,
    //     data:message
    // })
})

balanceRouter.post("/balance",(req,res)=>{
    if(process.env.NODE_ENV !== "development") return res.sendStatus(404)
    const result = addBalanceSchema.safeParse(req.body);
    if(!result.success){
        return res.status(400).json({
            success: false,
            errors: result.error.issues
        });
    }
    const data = result.data;
    const clientId = crypto.randomUUID();
    const message ={
        type: "add_user_balance",
        clientId,
        asset:data.asset,
        quantity:parseQuantity(data.quantity).toString()
    }
    return res.status(200).json({
        success:true,
        message:"balance request validated",
        data:message
    })
})

export default balanceRouter