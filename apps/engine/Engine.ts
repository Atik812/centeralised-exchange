import {
    OrderMarket,
    OrderSide,
    OrderType,
    OrderStatus,
    EngineMessageType,
    type EngineRequest,
    type EngineResponse
} from "@repo/common";
import type { Balance, UserBalances } from "./types";

export class Engine {
    private balances = new Map<string, UserBalances>();
    private processedDeposits = new Set<string>();
    private getOrCreateUserBalances(userId: string): UserBalances {
        let UserBalances = this.balances.get(userId)
        // 1. Retrieve the user's balances from the Map

        if(!UserBalances){
            UserBalances = {}
            this.balances.set(userId,UserBalances)

        }
        return UserBalances
    }
    private getOrCreateAssetBalance(userId: string,asset: string): Balance {
            const userBalances = this.getOrCreateUserBalances(userId)
            
            if(!userBalances[asset]){
                userBalances[asset]={
                    available:0n,
                    locked:0n
                }
            }
            return userBalances[asset]
    }
    private deposit( depositId: string,userId: string,asset: string,amount: bigint): Balance {
            if (amount <= 0n) {
                throw new Error("Invalid deposit amount");
            }
            if(this.processedDeposits.has(depositId)){
                throw new Error("The depositId already exists")
            }
            const balance = this.getOrCreateAssetBalance(userId, asset);

            balance.available += amount;
            this.processedDeposits.add(depositId)

            return balance;
    }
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
            
            case EngineMessageType.DEPOSIT: {

                try {
                    const { depositId , userId , asset , amount } = message.data
                    const balance = this.deposit(depositId , userId , asset , BigInt(amount))

                    return {
                        clientId:message.clientId,
                        ok:true,
                        data:{
                            depositId,
                            asset,
                            available:balance.available.toString(),
                            locked:balance.locked.toString()
                        }
                    }

                } catch (error) {

                    // 5. Return an EngineErrorResponse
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
            case EngineMessageType.GET_ORDER:
                return {
                    clientId: message.clientId,
                    ok: true,
                    data: {
                        orderId: message.data.orderId,
                        market: OrderMarket.BTC_USDT,
                        side: OrderSide.BUY,
                        type: OrderType.LIMIT,
                        status: OrderStatus.OPEN,
                        price: "6500000",
                        quantity: "100000000",
                        filledQuantity: "0",
                        remainingQuantity: "100000000",
                        createdAt: Date.now()
                    }
                };
                default:
                        return {
                            clientId: message.clientId,
                            ok: false,
                            error: "Unsupported operation"
                        };
                }
    }
}