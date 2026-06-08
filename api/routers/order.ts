import { z } from "zod";
import { getDb } from "../queries/connection";
import { orders } from "../../db/schema";
import { eq, desc } from "drizzle-orm";
import { publicProcedure, router } from "../trpc";
import { authedQuery } from "../middleware";

export const orderRouter = router({
  list: publicProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      pageSize: z.number().min(1).max(50).default(4),
      status: z.string().optional(),
      skill: z.string().optional(),
      search: z.string().optional(),
    }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 4, status, skill, search } = input || {};
      const db = getDb();

      let all = await db.select().from(orders).orderBy(desc(orders.createdAt));

      if (status && status !== "全部") {
        all = all.filter(o => o.status === status);
      }
      if (skill && skill !== "全部技能") {
        all = all.filter(o => o.skills?.includes(skill));
      }
      if (search) {
        all = all.filter(o => o.title?.toLowerCase().includes(search.toLowerCase()));
      }

      const total = all.length;
      const items = all.slice((page - 1) * pageSize, page * pageSize);
      return { items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
    }),

  byId: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db.select().from(orders).where(eq(orders.id, input.id));
      return result[0] || null;
    }),

  create: authedQuery
    .input(z.object({
      title: z.string().min(1).max(200),
      budget: z.string().min(1),
      deadline: z.string().min(1),
      skills: z.string().min(1),
      status: z.string().default("招募中"),
      detail: z.string().min(1),
      requirements: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const user = ctx.user!;
      const result = await db.insert(orders).values({
        ...input,
        userId: user.id,
        author: user.name,
      }).returning();
      return result[0];
    }),

  applyFor: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.select().from(orders).where(eq(orders.id, input.id));
      if (!result[0]) {
        throw new Error("订单不存在");
      }
      await db.update(orders)
        .set({ applications: (result[0].applications || 0) + 1 })
        .where(eq(orders.id, input.id));
      return { success: true };
    }),
});
