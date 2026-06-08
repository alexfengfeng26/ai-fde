import { getDb } from "../api/queries/connection";
import { memberPlans } from "../db/schema";
import { eq } from "drizzle-orm";

async function updateMemberPlans() {
  const db = getDb();

  // Update existing plans with member_level
  await db.update(memberPlans).set({ memberLevel: "vip" }).where(eq(memberPlans.id, 1)); // 月度
  await db.update(memberPlans).set({ memberLevel: "vip" }).where(eq(memberPlans.id, 2)); // 年度
  await db.update(memberPlans).set({ memberLevel: "svip" }).where(eq(memberPlans.id, 3)); // 终身

  console.log("Member plans updated!");

  const plans = await db.select().from(memberPlans);
  console.log(JSON.stringify(plans, null, 2));
}

updateMemberPlans().catch(console.error);
