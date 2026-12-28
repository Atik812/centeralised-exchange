import { PrismaClient } from "./prisma/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";
import { resolve } from "node:path";

config({
    path: resolve(import.meta.dir, ".env")
});

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is missing");
}

const adapter = new PrismaPg({
    connectionString,
    max: 5
});

export const prisma = new PrismaClient({
    adapter
});
