import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../../generated/prisma/client.ts";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing from the environment.");
}

const databaseUrl = new URL(process.env.DATABASE_URL);

const config = {
  host: databaseUrl.hostname,
  port: Number(databaseUrl.port || 3306),
  user: decodeURIComponent(databaseUrl.username),
  password: decodeURIComponent(databaseUrl.password),
  database: decodeURIComponent(databaseUrl.pathname.replace(/^\//, "")),
  ssl: true,
  connectionLimit: 5,
  connectTimeout: 15000,
  acquireTimeout: 20000,
};

console.log("[AURA DATABASE CONFIG]", {
  host: config.host,
  port: config.port,
  database: config.database,
  ssl: true,
  connectTimeout: config.connectTimeout,
  acquireTimeout: config.acquireTimeout,
});

const adapter = new PrismaMariaDb(config);

export const prisma = new PrismaClient({ adapter });
