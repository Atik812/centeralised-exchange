import { Router } from "express";
import {getTradesSchema, EngineMessageType, ORDER_ENGINE_STREAM_CONFIGS, type GetTradesMessage } from "@repo/common"
import { RedisManager } from "@repo/redis";

const tradesRouter = Router();
const redisManager = RedisManager.getInstance()
tradesRouter.get("/trades",async (req,res)=>{
    const result = getTradesSchema.safeParse(req.query);
    if(!result.success){
        return res.status(400).json({
            success:false,
            error:result.error.issues
        })
    }
    const message = {
        type:EngineMessageType.GET_TRADES,
        client:crypto.randomUUID(),
        data:result.data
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
        console.log("Get trades error",error);
        if(error instanceof Error && error.message === "Engine response timeout"){
            return res.status(504).json({
                success:false,
                error: "Engine response timeout"
            })
        }
        return res.status(503).json({
            success:false,
            error: "Engine communication failed"
        })
        
    }
    // return res.status(200).json({
    //     success:true,
    //     data:message
    // })
})

export default tradesRouter