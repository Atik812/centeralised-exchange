import { OrderMarket, OrderSide,OrderType } from "./index";

export enum EngineMessageType {
    CREATE_ORDER = "create_order",
    CANCEL_ORDER = "cancel_order",
    GET_DEPTH = "get_depth",
    GET_USER_BALANCE = "get_user_balance",
    GET_OPEN_ORDERS = "get_open_orders",
    GET_TRADES = "get_trades",
    GET_ORDER = "get_order",
    DEPOSIT = "deposit",
}

export type DepositMessage = {
    type: EngineMessageType.DEPOSIT;
    clientId: string;
    data: {
        depositId:string,
        userId:string,
        asset:string,
        amount:string
        
    };
};

export type CreateOrderMessage = {
    type: EngineMessageType.CREATE_ORDER;
    clientId: string;
    data: {
        orderId: string;
        userId: string;
        market: OrderMarket;
        side: OrderSide;
        type: OrderType;
        price: string | null;
        quantity: string;
    };
};
export type CancelOrderMessage = {
    type:EngineMessageType.CANCEL_ORDER;
    clientId: string;
    data:{
        orderId: string;
        userId: string;
    }
};
export type GetDepthMessage = {
    type:EngineMessageType.GET_DEPTH;
    clientId:string;
    data:{
        market:OrderMarket;
        limit: number;
    }
};
export type GetOrderMessage = {
    type: EngineMessageType.GET_ORDER;
    clientId: string;
    data: {
        orderId: string;
        userId: string;
    };
};
export type GetUserBalanceMessage = {
    type:EngineMessageType.GET_USER_BALANCE;
    clientId:string;
    data:{
        userId:string;
    }
};

export type GetOpenOrdersMessage = {
    type:EngineMessageType.GET_OPEN_ORDERS;
    clientId:string;
    data:{
        userId:string;
        market:OrderMarket
    }
};

export type GetTradesMessage = {
    type:EngineMessageType.GET_TRADES;
    clientId:string;
    data:{
        market:OrderMarket;
        limit:number;
    }
};
export type EngineErrorResponse = {
    clientId: string;
    ok: false;
    error: string;
};
export type EngineRequest =
    | CreateOrderMessage
    | CancelOrderMessage
    | GetDepthMessage
    | GetUserBalanceMessage
    | GetOpenOrdersMessage
    | GetOrderMessage
    | DepositMessage
    | GetTradesMessage;

export type CreateOrderResponse = {
    clientId: string;
    ok: true;
    data: {
        orderId:string;
        filledQuantity:string;
        remainingQuantity:string;
    };
};
export type CancelOrderResponse = {
    clientId: string;
    ok: true;
    data: {
        orderId:string;
        cancelledQuantity: string;
    };
};
export type PriceLevel = [string, string];
export type GetDepthResponse = {
    clientId: string;
    ok: true;
    data: {
        market:OrderMarket;
        bids:PriceLevel[];
        asks:PriceLevel[];
    };
};
export type AssetBalance = {
    available: string;
    locked: string;
};
export type GetUserBalanceResponse = {
    clientId: string;
    ok: true;
    data: {
        balances: Record<string, AssetBalance>
    };
};
export type OpenOrder = {
    orderId: string;
    market: OrderMarket;
    side: OrderSide;
    type: OrderType;
    price: string;
    quantity: string;
    filledQuantity: string;
    remainingQuantity: string;
    createdAt: number;
};

export type GetOpenOrdersResponse = {
    clientId: string;
    ok: true;
    data: {
        orders:OpenOrder[]
    };
};
export type PublicTrade = {
    tradeId: string;
    market: OrderMarket;
    price: string;
    quantity: string;
    timestamp: number;
    isBuyerMaker: boolean;
};
export type GetTradesResponse = {
    clientId: string;
    ok: true;
    data: {
        trades:PublicTrade[]
    };
};
export type DepositResponse = {
    clientId: string;
    ok: true;
    data: {
        depositId:string,
        asset:string,
        available:string,
        locked:string
    };
};
export type EngineResponse =
    | CreateOrderResponse
    | CancelOrderResponse
    | GetDepthResponse
    | GetUserBalanceResponse
    | GetOpenOrdersResponse
    | GetTradesResponse
    | DepositResponse
    | EngineErrorResponse;