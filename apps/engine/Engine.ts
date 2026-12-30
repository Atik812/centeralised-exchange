import {
    EngineMessageType,
    type EngineRequest,
    type EngineResponse
} from "@repo/common";

export class Engine {

    public process(message: EngineRequest): EngineResponse {

        switch (message.type) {

            case EngineMessageType.CREATE_ORDER:

                return {
                    clientId: message.clientId,
                    ok: true,
                    data: {
                        orderId: message.data.orderId,
                        filledQuantity: "0",
                        remainingQuantity: message.data.quantity
                    }
                };
            case EngineMessageType.GET_DEPTH:
                return {
                    clientId:message.clientId,
                    ok:true,
                    data:{
                        market:message.data.market,
                        bids:[],
                        asks:[]
                    }
                }
            
            case EngineMessageType.CANCEL_ORDER:

                return {
                    clientId: message.clientId,
                    ok: true,
                    data: {
                        orderId: message.data.orderId,
                        cancelledQuantity: "0"
                    }
                };
            
            case EngineMessageType.GET_USER_BALANCE:
                return {
                    clientId:message.clientId,
                    ok:true,
                    data:{
                            balances: {
                        USDT: {
                            available: "100000",
                            locked: "0"
                        },
                        BTC: {
                            available: "0",
                            locked: "0"
                        }
                    }
                    }
                }
            
            case EngineMessageType.GET_OPEN_ORDERS:
                return {
                    clientId: message.clientId,
                    ok: true,
                    data: {
                        orders:[]
                        // userId:message.data.userId
                    
                    }
                }
            
            case EngineMessageType.GET_TRADES:
                return {
                    clientId: message.clientId,
                    ok:true,
                    data:{
                        trades:[]
                    }
                }
            
            default:
                return {
                    clientId: message.clientId,
                    ok: false,
                    error: "Unsupported operation"
                };
        }
    }
}