import { Router } from "express";
import {getBalanceSchema,addBalanceSchema,parseQuantity} from "@repo/common"
const balanceRouter = Router();

balanceRouter.get("/balance",(req,res)=>{
    const result = getBalanceSchema.safeParse(req.query);
    if(!result.success){
        return res.status(400).json({
            success:false,
            errors:result.error.issues
        })
    }
    const clientId = crypto.randomUUID();
    const message={
        type:"get_user_balance",
        clientId,
        data:{
            userId:"test-case1",
            assest:result.data.asset
        }
    }
    return res.status(200).json({
        success:true,
        data:message
    })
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