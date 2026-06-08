import { eq, and, desc } from "drizzle-orm";
import { getDb } from "../queries/connection";
import * as schema from "@db/schema";

export type MemberLevel = "none" | "vip" | "svip";

export interface MemberStatus {
  level: MemberLevel;
  label: string;
  isMember: boolean;
  isVip: boolean;
  isSvip: boolean;
  expiresAt: Date | null;
  planName: string | null;
  activePlanId: number | null;
}

const levelOrder: Record<MemberLevel, number> = {
  none: 0,
  vip: 1,
  svip: 2,
};

export function hasMinimumLevel(userLevel: MemberLevel, required: MemberLevel): boolean {
  return levelOrder[userLevel] >= levelOrder[required];
}

export async function getMemberStatus(userId: number): Promise<MemberStatus> {
  const db = getDb();
  const now = new Date();

  // Find active subscription
  const subs = await db
    .select()
    .from(schema.subscriptions)
    .where(
      and(
        eq(schema.subscriptions.userId, userId),
        eq(schema.subscriptions.status, "active")
      )
    )
    .orderBy(desc(schema.subscriptions.createdAt))
    .limit(1);

  const activeSub = subs[0];

  // Check expiration
  if (activeSub) {
    if (activeSub.expiresAt && new Date(activeSub.expiresAt) < now) {
      // Expired - update status
      await db
        .update(schema.subscriptions)
        .set({ status: "expired" })
        .where(eq(schema.subscriptions.id, activeSub.id));

      // Downgrade user
      await db
        .update(schema.users)
        .set({ isMember: "none" })
        .where(eq(schema.users.id, userId));

      return {
        level: "none",
        label: "普通用户",
        isMember: false,
        isVip: false,
        isSvip: false,
        expiresAt: null,
        planName: null,
        activePlanId: null,
      };
    }

    const level = (activeSub.memberLevel as MemberLevel) || "none";
    return {
      level,
      label: level === "svip" ? "FDE高阶会员" : "FDE进阶会员",
      isMember: level !== "none",
      isVip: level === "vip" || level === "svip",
      isSvip: level === "svip",
      expiresAt: activeSub.expiresAt ? new Date(activeSub.expiresAt) : null,
      planName: activeSub.planName,
      activePlanId: activeSub.planId,
    };
  }

  return {
    level: "none",
    label: "普通用户",
    isMember: false,
    isVip: false,
    isSvip: false,
    expiresAt: null,
    planName: null,
    activePlanId: null,
  };
}

export async function refreshMemberStatus(userId: number): Promise<MemberStatus> {
  return getMemberStatus(userId);
}
