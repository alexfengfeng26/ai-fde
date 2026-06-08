import { z } from "zod";
import { getDb } from "../queries/connection";
import { sources } from "../../db/schema";
import { eq, desc } from "drizzle-orm";
import { publicProcedure, router } from "../trpc";

export const sourceRouter = router({
  list: publicProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      pageSize: z.number().min(1).max(50).default(4),
      category: z.string().optional(),
      search: z.string().optional(),
    }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 4, category, search } = input || {};
      const db = getDb();

      let all = await db.select().from(sources).orderBy(desc(sources.createdAt));

      if (category && category !== "全部") {
        if (category === "开源免费") all = all.filter(s => s.price === "免费");
        else if (category === "付费精品") all = all.filter(s => s.price !== "免费");
      }
      if (search) {
        all = all.filter(s => s.title?.toLowerCase().includes(search.toLowerCase()));
      }

      const total = all.length;
      const items = all.slice((page - 1) * pageSize, page * pageSize);
      return { items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
    }),

  byId: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db.select().from(sources).where(eq(sources.id, input.id));
      return result[0] || null;
    }),
});
