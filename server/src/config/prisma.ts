import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";
import pg from 'pg';
import { PrismaClient } from "../../generated/prisma/client.js";

// 1. Setup the PostgreSQL pool and adapter
const connectionString = `${process.env.DATABASE_URL}`
const pool = new pg.Pool({ connectionString })
const adapter = new PrismaPg(pool)

// 2. Define the singleton function (Fixed casing to lowercase)
const prismaClientSingleton = () => {
    return new PrismaClient({ adapter });
};

// 3. Setup global type for TypeScript
declare global {
    var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>;
}

// 4. Initialize or retrieve the instance
const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();
export default prisma;

// 5. In development, save the instance to globalThis
if (process.env.NODE_ENV !== "production") {
    globalThis.prismaGlobal = prisma;
}