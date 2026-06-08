import { z } from "zod";
import { getDb } from "../queries/connection";
import { learningPaths } from "../../db/schema";
import { eq, desc } from "drizzle-orm";
import { publicProcedure, router } from "../trpc";

export const learningRouter = router({
  list: publicProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      pageSize: z.number().min(1).max(50).default(4),
    }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 4 } = input || {};
      const db = getDb();
      const all = await db.select().from(learningPaths).orderBy(desc(learningPaths.createdAt));
      const total = all.length;
      const items = all.slice((page - 1) * pageSize, page * pageSize);
      return { items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
    }),

  byId: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db.select().from(learningPaths).where(eq(learningPaths.id, input.id));
      return result[0] || null;
    }),
});
