import {
  sqliteTable,
  integer,
  text,
} from "drizzle-orm/sqlite-core";

// ========== 用户表 ==========
export const users = sqliteTable("users", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  unionId: text("union_id").unique(),
  email: text("email").unique(),
  passwordHash: text("password_hash"),
  name: text("name").notNull(),
  phone: text("phone").unique(),
  avatar: text("avatar").default("U"),
  role: text("role").default("user").notNull(),
  isMember: text("is_member").default("none").notNull(),
  lastSignInAt: integer("last_sign_in_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull().$onUpdate(() => new Date()),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ========== 前沿观察表 ==========
export const posts = sqliteTable("posts", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  userId: integer("user_id", { mode: "number" }).references(() => users.id),
  title: text("title").notNull(),
  summary: text("summary"),
  content: text("content"),
  author: text("author").notNull(),
  authorAvatar: text("author_avatar").default("A"),
  tags: text("tags"),
  isHot: integer("is_hot").default(0),
  views: integer("views").default(0),
  likes: integer("likes").default(0),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export type Post = typeof posts.$inferSelect;

// ========== 社区话题表 ==========
export const topics = sqliteTable("topics", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  userId: integer("user_id", { mode: "number" }).references(() => users.id),
  title: text("title").notNull(),
  content: text("content"),
  author: text("author").notNull(),
  authorAvatar: text("author_avatar").default("U"),
  tag: text("tag").default("技术讨论"),
  replies: integer("replies").default(0),
  views: integer("views").default(0),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export type Topic = typeof topics.$inferSelect;

// ========== 话题回复表 ==========
export const topicReplies = sqliteTable("topic_replies", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  topicId: integer("topic_id", { mode: "number" }).notNull(),
  userId: integer("user_id", { mode: "number" }).references(() => users.id),
  author: text("author").notNull(),
  authorAvatar: text("author_avatar").default("U"),
  content: text("content").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export type TopicReply = typeof topicReplies.$inferSelect;

// ========== 能力路线表 ==========
export const learningPaths = sqliteTable("learning_paths", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  steps: integer("steps").default(0),
  duration: text("duration"),
  learners: integer("learners").default(0),
  tags: text("tags"),
  detail: text("detail"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export type LearningPath = typeof learningPaths.$inferSelect;

// ========== 实战任务表 ==========
export const orders = sqliteTable("orders", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  userId: integer("user_id", { mode: "number" }).references(() => users.id),
  title: text("title").notNull(),
  budget: text("budget"),
  deadline: text("deadline"),
  skills: text("skills"),
  status: text("status").default("招募中"),
  detail: text("detail"),
  requirements: text("requirements"),
  applications: integer("applications").default(0),
  author: text("author"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export type Order = typeof orders.$inferSelect;

// ========== 部署模板表 ==========
export const sources = sqliteTable("sources", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  desc: text("desc"),
  detail: text("detail"),
  price: text("price").default("免费"),
  tags: text("tags"),
  downloads: integer("downloads").default(0),
  stars: integer("stars").default(0),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export type Source = typeof sources.$inferSelect;

// ========== 友情链接表 ==========
export const friendLinks = sqliteTable("friend_links", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  url: text("url").notNull(),
  desc: text("desc"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export type FriendLink = typeof friendLinks.$inferSelect;

// ========== 会员方案表 ==========
export const memberPlans = sqliteTable("member_plans", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  price: text("price").notNull(),
  period: text("period"),
  desc: text("desc"),
  isPopular: integer("is_popular").default(0),
  features: text("features"),
  memberLevel: text("member_level").default("vip").notNull(), // 'vip' | 'svip'
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export type MemberPlan = typeof memberPlans.$inferSelect;

// ========== 会员订阅记录表 ==========
export const subscriptions = sqliteTable("subscriptions", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  userId: integer("user_id", { mode: "number" }).references(() => users.id).notNull(),
  planId: integer("plan_id", { mode: "number" }).references(() => memberPlans.id).notNull(),
  planName: text("plan_name").notNull(),
  price: text("price").notNull(),
  memberLevel: text("member_level").notNull(), // 'vip' | 'svip'
  startedAt: integer("started_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp" }),
  status: text("status").default("active").notNull(), // 'active' | 'expired' | 'cancelled'
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export type Subscription = typeof subscriptions.$inferSelect;
