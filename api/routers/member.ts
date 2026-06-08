import { z } from "zod";
import { getDb } from "../queries/connection";
import { memberPlans, subscriptions, users } from "../../db/schema";
import { eq, desc, and } from "drizzle-orm";
import { publicProcedure, router } from "../trpc";
import { authedQuery } from "../middleware";
import { getMemberStatus, refreshMemberStatus } from "../lib/member";

export const memberRouter = router({
  plans: publicProcedure.query(async () => {
    const db = getDb();
    return db.select().from(memberPlans).orderBy(desc(memberPlans.createdAt));
  }),

  status: authedQuery.query(async ({ ctx }) => {
    const userId = ctx.user.id;
    return getMemberStatus(userId);
  }),

  history: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const userId = ctx.user.id;
    return db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, userId))
      .orderBy(desc(subscriptions.createdAt));
  }),

  subscribe: authedQuery
    .input(
      z.object({
        planId: z.number(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const userId = ctx.user.id;

      // Get plan details
      const plans = await db
        .select()
        .from(memberPlans)
        .where(eq(memberPlans.id, input.planId))
        .limit(1);

      if (plans.length === 0) {
        throw new Error("进阶方案不存在");
      }

      const plan = plans[0];

      // Calculate expiration
      const startedAt = new Date();
      let expiresAt: Date | null = null;

      if (plan.period === "/月") {
        expiresAt = new Date(startedAt);
        expiresAt.setMonth(expiresAt.getMonth() + 1);
      } else if (plan.period === "/年") {
        expiresAt = new Date(startedAt);
        expiresAt.setFullYear(expiresAt.getFullYear() + 1);
      }
      // "/永久" -> expiresAt = null

      // Deactivate any existing active subscriptions
      await db
        .update(subscriptions)
        .set({ status: "cancelled" })
        .where(
          and(
            eq(subscriptions.userId, userId),
            eq(subscriptions.status, "active")
          )
        );

      // Create subscription record
      const [sub] = await db
        .insert(subscriptions)
        .values({
          userId,
          planId: plan.id,
          planName: plan.name,
          price: plan.price,
          memberLevel: plan.memberLevel,
          startedAt,
          expiresAt,
          status: "active",
        })
        .returning();

      // Update user's member level
      await db
        .update(users)
        .set({ isMember: plan.memberLevel })
        .where(eq(users.id, userId));

      return {
        success: true,
        subscription: sub,
        status: await refreshMemberStatus(userId),
      };
    }),
});
