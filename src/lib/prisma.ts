import { PrismaClient } from "@prisma/client";

function isTransientConnectionError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = (err as { code?: string }).code;
  const msg = (err as { message?: string }).message ?? "";
  return (
    code === "P1001" ||
    code === "P1008" ||
    code === "P1017" ||
    msg.includes("Can't reach database server") ||
    msg.includes("Connection terminated unexpectedly")
  );
}

const RETRY_DELAYS_MS = [800, 1500, 2500];

function createPrismaClient() {
  const base = new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

  return base.$extends({
    query: {
      $allModels: {
        async $allOperations({ args, query }) {
          let lastErr: unknown;
          for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
            try {
              return await query(args);
            } catch (err) {
              lastErr = err;
              if (!isTransientConnectionError(err) || attempt === RETRY_DELAYS_MS.length) {
                throw err;
              }
              await new Promise((r) => setTimeout(r, RETRY_DELAYS_MS[attempt]));
            }
          }
          throw lastErr;
        },
      },
    },
  });
}

type ExtendedPrismaClient = ReturnType<typeof createPrismaClient>;

const globalForPrisma = globalThis as unknown as {
  prisma: ExtendedPrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
