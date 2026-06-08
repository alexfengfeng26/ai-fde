import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { publicProcedure, router } from "../trpc";
import {
  getUserById,
  getUserPosts,
  getUserTopics,
  getUserOrders,
  getUserReplies,
  getUserStats,
} from "../queries/user-content";

export const userRouter = router({
  profile: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      const user = await getUserById(input.userId);
      if (!user) {
        throw new TRPCError({ code: "NOT_FOUND", message: "用户不存在" });
      }
      const { passwordHash, ...publicUser } = user as Record<string, any>;
      return publicUser;
    }),

  posts: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      return getUserPosts(input.userId);
    }),

  topics: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      return getUserTopics(input.userId);
    }),

  orders: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      return getUserOrders(input.userId);
    }),

  replies: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      return getUserReplies(input.userId);
    }),

  stats: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      return getUserStats(input.userId);
    }),
});
