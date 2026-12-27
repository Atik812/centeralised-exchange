import { Router } from "express";
import { getFillsSchema } from "@repo/common"
const fiilsRouter = Router();

fiilsRouter.get("/fills",(req,res)=>{
    
    const result = getFillsSchema.safeParse(req.query);
    if(!result.success){
        return res.status(400).json({
            success:false,
            errors:result.error.issues
        })
    }
    const message = {
        type:"get_fills",
        clientId :crypto.randomUUID(),
        data:{
            userId:"test-case1",
            ...result.data
        }
    }
    return res.status(200).json({
        success:true,
        data:message
    })
})

export default fiilsRouter;