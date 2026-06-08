import { z } from "zod";
import { getDb } from "../queries/connection";
import { posts } from "../../db/schema";
import { eq, like, desc, or } from "drizzle-orm";
import { publicProcedure, router } from "../trpc";

export const postRouter = router({
  list: publicProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      pageSize: z.number().min(1).max(50).default(6),
      category: z.string().optional(),
      search: z.string().optional(),
    }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 6, category, search } = input || {};
      const db = getDb();

      let query = db.select().from(posts);

      const conditions = [];
      if (category && category !== "全部") {
        conditions.push(like(posts.tags, `%${category}%`));
      }
      if (search) {
        conditions.push(or(
          like(posts.title, `%${search}%`),
          like(posts.summary, `%${search}%`)
        ));
      }

      const allPosts = conditions.length > 0
        ? await query.where(or(...conditions)).orderBy(desc(posts.createdAt))
        : await query.orderBy(desc(posts.createdAt));

      const total = allPosts.length;
      const items = allPosts.slice((page - 1) * pageSize, page * pageSize);

      return { items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
    }),

  byId: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db.select().from(posts).where(eq(posts.id, input.id));
      // increment views
      if (result[0]) {
        await db.update(posts).set({ views: (result[0].views || 0) + 1 }).where(eq(posts.id, input.id));
      }
      return result[0] || null;
    }),
});
