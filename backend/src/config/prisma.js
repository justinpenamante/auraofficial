import { inspect } from "node:util";
import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../../generated/prisma/client.ts";

const databaseUrl = new URL(process.env.DATABASE_URL);

const adapter = new PrismaMariaDb({
  host: databaseUrl.hostname,
  port: Number(databaseUrl.port || 3306),
  user: decodeURIComponent(databaseUrl.username),
  password: decodeURIComponent(databaseUrl.password),
  database: decodeURIComponent(databaseUrl.pathname.replace(/^\//, "")),
  ssl: true,
  connectionLimit: 5,
  connectTimeout: 10000,
  logger: {
    error: (error) => console.error("[DATABASE ERROR]", error),
    network: (info) => console.error("[DATABASE NETWORK]", info),
  },
});

export const prisma = new PrismaClient({ adapter });
