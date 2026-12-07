
import { prisma } from "./config/prisma.js";

try {
  await prisma.$connect();

  const result = await prisma.$queryRaw`SELECT 1 AS connected`;

  console.log("Database connection successful!");
  console.log(result);
} catch (error) {
  console.error("Database connection failed:");
  console.dir(error, { depth: null });
} finally {
  await prisma.$disconnect();
}
