import { Router } from "express";
import { OrderMarket } from "@repo/common";

const marketRouter = Router();

marketRouter.get("/markets", (req, res) => {
    res.status(200).json({
        success: true,
        markets: Object.values(OrderMarket)
    });
});

export default marketRouter;