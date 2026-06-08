import { eq, desc, count } from "drizzle-orm";
import * as schema from "@db/schema";
import { getDb } from "./connection";

export async function getUserById(id: number) {
  const rows = await getDb()
    .select()
    .from(schema.users)
    .where(eq(schema.users.id, id))
    .limit(1);
  return rows.at(0);
}

export async function getUserPosts(userId: number) {
  return getDb()
    .select()
    .from(schema.posts)
    .where(eq(schema.posts.userId, userId))
    .orderBy(desc(schema.posts.createdAt));
}

export async function getUserTopics(userId: number) {
  return getDb()
    .select()
    .from(schema.topics)
    .where(eq(schema.topics.userId, userId))
    .orderBy(desc(schema.topics.createdAt));
}

export async function getUserOrders(userId: number) {
  return getDb()
    .select()
    .from(schema.orders)
    .where(eq(schema.orders.userId, userId))
    .orderBy(desc(schema.orders.createdAt));
}

export async function getUserReplies(userId: number) {
  return getDb()
    .select()
    .from(schema.topicReplies)
    .where(eq(schema.topicReplies.userId, userId))
    .orderBy(desc(schema.topicReplies.createdAt));
}

export async function getUserStats(userId: number) {
  const db = getDb();

  const [postCount] = await db
    .select({ count: count() })
    .from(schema.posts)
    .where(eq(schema.posts.userId, userId));

  const [topicCount] = await db
    .select({ count: count() })
    .from(schema.topics)
    .where(eq(schema.topics.userId, userId));

  const [orderCount] = await db
    .select({ count: count() })
    .from(schema.orders)
    .where(eq(schema.orders.userId, userId));

  const [replyCount] = await db
    .select({ count: count() })
    .from(schema.topicReplies)
    .where(eq(schema.topicReplies.userId, userId));

  return {
    posts: postCount.count,
    topics: topicCount.count,
    orders: orderCount.count,
    replies: replyCount.count,
  };
}
