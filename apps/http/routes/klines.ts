import { Router } from "express";
import {getKlinesSchema} from "@repo/common"

const klinesRouter = Router();
 
klinesRouter.get("/klines",(req,res)=>{
    const result = getKlinesSchema.safeParse(req.query);
    if(!result.success){
        return res.status(400).json({
            success:false,
            error:result.error.issues
        })
    }
    const message = {
        type:"get_klines",
        client:crypto.randomUUID(),
        data: result.data
    }
    return res.status(200).json({
        success:true,
        data:message
    })
})

export default klinesRouter;