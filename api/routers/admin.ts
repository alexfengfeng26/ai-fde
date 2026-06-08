import { z } from "zod";
import { eq, desc, count } from "drizzle-orm";
import { getDb } from "../queries/connection";
import * as schema from "../../db/schema";
import { router } from "../trpc";
import { adminQuery } from "../middleware";

function paginate<T>(items: T[], page: number, pageSize: number) {
  const total = items.length;
  const start = (page - 1) * pageSize;
  const paginatedItems = items.slice(start, start + pageSize);
  return { items: paginatedItems, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}

export const adminRouter = router({
  // ===== Stats =====
  stats: adminQuery.query(async () => {
    const db = getDb();
    const [userCount] = await db.select({ count: count() }).from(schema.users);
    const [postCount] = await db.select({ count: count() }).from(schema.posts);
    const [topicCount] = await db.select({ count: count() }).from(schema.topics);
    const [replyCount] = await db.select({ count: count() }).from(schema.topicReplies);
    const [orderCount] = await db.select({ count: count() }).from(schema.orders);
    const [sourceCount] = await db.select({ count: count() }).from(schema.sources);
    const [learningCount] = await db.select({ count: count() }).from(schema.learningPaths);
    const [friendLinkCount] = await db.select({ count: count() }).from(schema.friendLinks);
    return {
      users: userCount.count,
      posts: postCount.count,
      topics: topicCount.count,
      replies: replyCount.count,
      orders: orderCount.count,
      sources: sourceCount.count,
      learningPaths: learningCount.count,
      friendLinks: friendLinkCount.count,
    };
  }),

  // ===== Posts =====
  posts: adminQuery
    .input(z.object({ page: z.number().min(1).default(1), pageSize: z.number().min(1).max(50).default(10) }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 10 } = input || {};
      const all = await getDb().select().from(schema.posts).orderBy(desc(schema.posts.createdAt));
      return paginate(all, page, pageSize);
    }),

  createPost: adminQuery
    .input(z.object({
      title: z.string().min(1),
      summary: z.string().optional(),
      content: z.string().optional(),
      author: z.string().min(1),
      authorAvatar: z.string().default("A"),
      tags: z.string().optional(),
      isHot: z.number().default(0),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(schema.posts).values(input).returning();
      return result[0];
    }),

  updatePost: adminQuery
    .input(z.object({
      id: z.number(),
      title: z.string().min(1).optional(),
      summary: z.string().optional(),
      content: z.string().optional(),
      author: z.string().optional(),
      authorAvatar: z.string().optional(),
      tags: z.string().optional(),
      isHot: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      const result = await db.update(schema.posts).set(data).where(eq(schema.posts.id, id)).returning();
      return result[0];
    }),

  deletePost: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await getDb().delete(schema.posts).where(eq(schema.posts.id, input.id));
      return { success: true };
    }),

  // ===== Topics =====
  topics: adminQuery
    .input(z.object({ page: z.number().min(1).default(1), pageSize: z.number().min(1).max(50).default(10) }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 10 } = input || {};
      const all = await getDb().select().from(schema.topics).orderBy(desc(schema.topics.createdAt));
      return paginate(all, page, pageSize);
    }),

  deleteTopic: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(schema.topicReplies).where(eq(schema.topicReplies.topicId, input.id));
      await db.delete(schema.topics).where(eq(schema.topics.id, input.id));
      return { success: true };
    }),

  topicReplies: adminQuery
    .input(z.object({ page: z.number().min(1).default(1), pageSize: z.number().min(1).max(50).default(10) }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 10 } = input || {};
      const all = await getDb().select().from(schema.topicReplies).orderBy(desc(schema.topicReplies.createdAt));
      return paginate(all, page, pageSize);
    }),

  deleteTopicReply: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const reply = await db.select().from(schema.topicReplies).where(eq(schema.topicReplies.id, input.id));
      if (reply[0]) {
        const topic = await db.select().from(schema.topics).where(eq(schema.topics.id, reply[0].topicId));
        if (topic[0] && ((topic[0].replies ?? 0) > 0)) {
          await db.update(schema.topics).set({ replies: (topic[0].replies ?? 1) - 1 }).where(eq(schema.topics.id, reply[0].topicId));
        }
      }
      await db.delete(schema.topicReplies).where(eq(schema.topicReplies.id, input.id));
      return { success: true };
    }),

  // ===== Learning Paths =====
  learningPaths: adminQuery
    .input(z.object({ page: z.number().min(1).default(1), pageSize: z.number().min(1).max(50).default(10) }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 10 } = input || {};
      const all = await getDb().select().from(schema.learningPaths).orderBy(desc(schema.learningPaths.createdAt));
      return paginate(all, page, pageSize);
    }),

  createLearningPath: adminQuery
    .input(z.object({
      title: z.string().min(1),
      steps: z.number().default(0),
      duration: z.string().optional(),
      learners: z.number().default(0),
      tags: z.string().optional(),
      detail: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const result = await getDb().insert(schema.learningPaths).values(input).returning();
      return result[0];
    }),

  updateLearningPath: adminQuery
    .input(z.object({
      id: z.number(),
      title: z.string().min(1).optional(),
      steps: z.number().optional(),
      duration: z.string().optional(),
      learners: z.number().optional(),
      tags: z.string().optional(),
      detail: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      const result = await db.update(schema.learningPaths).set(data).where(eq(schema.learningPaths.id, id)).returning();
      return result[0];
    }),

  deleteLearningPath: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await getDb().delete(schema.learningPaths).where(eq(schema.learningPaths.id, input.id));
      return { success: true };
    }),

  // ===== Orders =====
  orders: adminQuery
    .input(z.object({ page: z.number().min(1).default(1), pageSize: z.number().min(1).max(50).default(10) }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 10 } = input || {};
      const all = await getDb().select().from(schema.orders).orderBy(desc(schema.orders.createdAt));
      return paginate(all, page, pageSize);
    }),

  updateOrder: adminQuery
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      budget: z.string().optional(),
      deadline: z.string().optional(),
      skills: z.string().optional(),
      status: z.string().optional(),
      detail: z.string().optional(),
      requirements: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      const result = await db.update(schema.orders).set(data).where(eq(schema.orders.id, id)).returning();
      return result[0];
    }),

  deleteOrder: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await getDb().delete(schema.orders).where(eq(schema.orders.id, input.id));
      return { success: true };
    }),

  // ===== Sources =====
  sources: adminQuery
    .input(z.object({ page: z.number().min(1).default(1), pageSize: z.number().min(1).max(50).default(10) }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 10 } = input || {};
      const all = await getDb().select().from(schema.sources).orderBy(desc(schema.sources.createdAt));
      return paginate(all, page, pageSize);
    }),

  createSource: adminQuery
    .input(z.object({
      title: z.string().min(1),
      desc: z.string().optional(),
      detail: z.string().optional(),
      price: z.string().default("免费"),
      tags: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const result = await getDb().insert(schema.sources).values(input).returning();
      return result[0];
    }),

  updateSource: adminQuery
    .input(z.object({
      id: z.number(),
      title: z.string().min(1).optional(),
      desc: z.string().optional(),
      detail: z.string().optional(),
      price: z.string().optional(),
      tags: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      const result = await db.update(schema.sources).set(data).where(eq(schema.sources.id, id)).returning();
      return result[0];
    }),

  deleteSource: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await getDb().delete(schema.sources).where(eq(schema.sources.id, input.id));
      return { success: true };
    }),

  // ===== Friend Links =====
  friendLinks: adminQuery
    .input(z.object({ page: z.number().min(1).default(1), pageSize: z.number().min(1).max(50).default(10) }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 10 } = input || {};
      const all = await getDb().select().from(schema.friendLinks).orderBy(desc(schema.friendLinks.createdAt));
      return paginate(all, page, pageSize);
    }),

  createFriendLink: adminQuery
    .input(z.object({
      name: z.string().min(1),
      url: z.string().min(1),
      desc: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const result = await getDb().insert(schema.friendLinks).values(input).returning();
      return result[0];
    }),

  updateFriendLink: adminQuery
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).optional(),
      url: z.string().optional(),
      desc: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      const result = await db.update(schema.friendLinks).set(data).where(eq(schema.friendLinks.id, id)).returning();
      return result[0];
    }),

  deleteFriendLink: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await getDb().delete(schema.friendLinks).where(eq(schema.friendLinks.id, input.id));
      return { success: true };
    }),

  // ===== Users =====
  users: adminQuery
    .input(z.object({ page: z.number().min(1).default(1), pageSize: z.number().min(1).max(50).default(10) }).optional())
    .query(async ({ input }) => {
      const { page = 1, pageSize = 10 } = input || {};
      const rows = await getDb().select().from(schema.users).orderBy(desc(schema.users.createdAt));
      const safeRows = rows.map(u => {
        const { passwordHash, ...safe } = u as Record<string, any>;
        return safe;
      });
      return paginate(safeRows, page, pageSize);
    }),

  updateUser: adminQuery
    .input(z.object({
      id: z.number(),
      name: z.string().optional(),
      role: z.string().optional(),
      isMember: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      const result = await db.update(schema.users).set(data).where(eq(schema.users.id, id)).returning();
      const { passwordHash, ...safe } = result[0] as Record<string, any>;
      return safe;
    }),

  deleteUser: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await getDb().delete(schema.users).where(eq(schema.users.id, input.id));
      return { success: true };
    }),
});
