import { Router } from "express";
import{getDepthSchema} from "@repo/common"

const depthRouter = Router();

depthRouter.get("/depth",(req,res)=>{
    // console.log("Depth route reached");
    // console.log("Query:", req.query);
    // console.log("URL:", req.originalUrl);

    const result = getDepthSchema.safeParse(req.query);

    console.log("Validation result:", result);

    if(!result.success){
        return res.status(400).json(
            {   success:false , 
                errors:result.error.issues
            })
    }
    const {limit , market} = result.data
    const message = {
        type:"get_depth",
        clientId:crypto.randomUUID(),
        data:{
            limit,
            market
        }
    }
    return res.status(200).json({
        success:true,
        data:message
    })
})

export default depthRouter;