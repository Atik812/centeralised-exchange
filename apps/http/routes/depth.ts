import { Router } from "express";
import {
    getDepthSchema,
    EngineMessageType,
    ORDER_ENGINE_STREAM_CONFIGS,
    type GetDepthMessage
} from "@repo/common";

import { RedisManager } from "@repo/redis";

const depthRouter = Router();
const redisManager = RedisManager.getInstance();

depthRouter.get("/depth",async(req,res)=>{

    const result = getDepthSchema.safeParse(req.query);

    console.log("Validation result:", result);

    if(!result.success){
        return res.status(400).json(
            {   success:false , 
                errors:result.error.issues
            })
    }
    const {limit , market} = result.data
    const message:GetDepthMessage = {
        type:EngineMessageType.GET_DEPTH,
        clientId:crypto.randomUUID(),
        data:{
            limit,
            market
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
        console.error("Get depth error:", error);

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

export default depthRouter;