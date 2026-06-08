import { z } from "zod";
import { getDb } from "../queries/connection";
import { topics, topicReplies } from "../../db/schema";
import { eq, desc } from "drizzle-orm";
import { publicProcedure, router } from "../trpc";
import { authedQuery } from "../middleware";

export const topicRouter = router({
  list: publicProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      pageSize: z.number().min(1).max(50).default(5),
      tag: z.string().optional(),
    }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 5, tag } = input || {};
      const db = getDb();

      let all = tag && tag !== "全部" && tag !== "hot"
        ? await db.select().from(topics).where(eq(topics.tag, tag)).orderBy(desc(topics.createdAt))
        : await db.select().from(topics).orderBy(desc(topics.createdAt));

      if (tag && tag === "hot") {
        all = all.sort((a, b) => (b.views || 0) - (a.views || 0));
      }

      const total = all.length;
      const items = all.slice((page - 1) * pageSize, page * pageSize);
      return { items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
    }),

  byId: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const topicResult = await db.select().from(topics).where(eq(topics.id, input.id));
      const repliesResult = await db.select().from(topicReplies).where(eq(topicReplies.topicId, input.id)).orderBy(desc(topicReplies.createdAt));
      return {
        topic: topicResult[0] || null,
        replies: repliesResult,
      };
    }),

  create: authedQuery
    .input(z.object({
      title: z.string().min(1).max(200),
      content: z.string().min(1),
      tag: z.string().default("技术讨论"),
    }))
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const user = ctx.user!;
      const result = await db.insert(topics).values({
        title: input.title,
        content: input.content,
        tag: input.tag,
        userId: user.id,
        author: user.name,
        authorAvatar: user.avatar || "U",
      }).returning();
      return result[0];
    }),

  reply: authedQuery
    .input(z.object({
      topicId: z.number(),
      content: z.string().min(1),
    }))
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const user = ctx.user!;
      await db.insert(topicReplies).values({
        topicId: input.topicId,
        userId: user.id,
        author: user.name,
        authorAvatar: user.avatar || "U",
        content: input.content,
      });
      const topicResult = await db.select().from(topics).where(eq(topics.id, input.topicId));
      if (topicResult[0]) {
        await db.update(topics).set({ replies: (topicResult[0].replies || 0) + 1 }).where(eq(topics.id, input.topicId));
      }
      return { success: true };
    }),
});
