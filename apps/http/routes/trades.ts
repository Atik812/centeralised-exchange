import { Router } from "express";
import {getTradesSchema } from "@repo/common"

const tradesRouter = Router();

tradesRouter.get("/trades",(req,res)=>{
    const result = getTradesSchema.safeParse(req.query);
    if(!result.success){
        return res.status(400).json({
            success:false,
            error:result.error.issues
        })
    }
    const message = {
        type:"get_trades",
        client:crypto.randomUUID(),
        data:result.data
    }
    return res.status(200).json({
        success:true,
        data:message
    })
})

export default tradesRouter