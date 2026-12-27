import { Router } from "express"
import { createOrderSchema,OrderType,parseQuantity,parsePrice, cancelOrderSchema } from "@repo/common";
import {getOrdersSchema , getOrderSchema} from "@repo/common"


const orderRouter = Router()

orderRouter.get("/orders",(req,res)=>{
    const result = getOrdersSchema.safeParse(req.query);
    if(!result.success){
        return res.status(400).json({
            success:false,
            error:result.error.issues
        })
    }

    const message = {
        type:"get_orders",
        clientId:crypto.randomUUID(),
        data:{
            userId:"test-case1",
            ...result.data
        }
    }
    return res.status(200).json({
        sucess:true,
        data:message
    })
})

orderRouter.get("/order/:orderId",(req,res)=>{
    const result = getOrderSchema.safeParse(req.params);
    if(!result.success){
        return res.status(400).json({
            success:false,
            error:result.error.issues
        })
    }

    const message = {
        type:"get_order",
        clientId:crypto.randomUUID(),
        data:{
            userId:"test-case1",
            orderId:result.data.orderId
        }
    }
    return res.status(200).json({
        success:true,
        data:message
    })
})


orderRouter.post("/order" , (req,res)=>{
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
    const message ={
        type:"create_order",
        clientId,
        data:order
    }
    console.log("Engine Message:", message);

    // Redis integration will be added here

    return res.status(200).json({
        success: true,
        message: "Order validated successfully",
        data: message
    });

})

orderRouter.delete("/order/:orderId", (req, res) => {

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
        type: "cancel_order",
        clientId,
        data: {
            orderId,
            userId: "test-case1"
        }
    };

    return res.status(200).json({
        success: true,
        message: "Cancellation request validated successfully",
        data: message
    });
});

export default orderRouter;