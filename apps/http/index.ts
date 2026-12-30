import express from "express";
import cors from "cors";
import "dotenv/config";
import { RedisManager } from "@repo/redis";
import { ENGINE_EVENT_STREAM_CONFIGS } from "@repo/common";
import marketRouter from "./routes/market";
import orderRouter from "./routes/order";
import balanceRouter from "./routes/balance";
import depthRouter from "./routes/depth";
import fiilsRouter from "./routes/fills";
import tradesRouter from "./routes/trades";
import klinesRouter from "./routes/klines";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/v1", marketRouter);
app.use("/api/v1", orderRouter);
app.use("/api/v1",balanceRouter)
app.use("/api/v1",depthRouter)
app.use("/api/v1",fiilsRouter)
app.use("/api/v1",tradesRouter)
app.use("/api/v1",klinesRouter)

const redisManager = RedisManager.getInstance();

await redisManager.connect();

void redisManager.startResponseListener(
    ENGINE_EVENT_STREAM_CONFIGS.stream,
    ENGINE_EVENT_STREAM_CONFIGS.httpGroup,
    "http-1"
).catch(console.error);

app.listen(4000, "127.0.0.1", () => {
    console.log("HTTP server running on port 4000");
});