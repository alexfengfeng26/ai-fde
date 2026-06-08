import { eq } from "drizzle-orm";
import * as schema from "@db/schema";
import type { InsertUser } from "@db/schema";
import { getDb } from "./connection";
import { env } from "../lib/env";

export async function findUserById(id: number) {
  const rows = await getDb()
    .select()
    .from(schema.users)
    .where(eq(schema.users.id, id))
    .limit(1);
  return rows.at(0);
}

export async function findUserByUnionId(unionId: string) {
  const rows = await getDb()
    .select()
    .from(schema.users)
    .where(eq(schema.users.unionId, unionId))
    .limit(1);
  return rows.at(0);
}

export async function findUserByEmail(email: string) {
  const rows = await getDb()
    .select()
    .from(schema.users)
    .where(eq(schema.users.email, email))
    .limit(1);
  return rows.at(0);
}

export async function createEmailUser(data: {
  email: string;
  passwordHash: string;
  name: string;
}) {
  const result = await getDb()
    .insert(schema.users)
    .values({
      email: data.email,
      passwordHash: data.passwordHash,
      name: data.name,
    })
    .returning();
  return result[0];
}

export async function upsertUser(data: InsertUser) {
  const values = { ...data };
  const updateSet: Partial<InsertUser> = {
    lastSignInAt: new Date(),
    ...data,
  };

  if (
    values.role === undefined &&
    values.unionId &&
    values.unionId === env.ownerUnionId
  ) {
    values.role = "admin";
    updateSet.role = "admin";
  }

  const existing = values.unionId
    ? await findUserByUnionId(values.unionId)
    : undefined;

  if (existing) {
    await getDb()
      .update(schema.users)
      .set(updateSet)
      .where(eq(schema.users.id, existing.id));
    return existing.id;
  } else {
    const result = await getDb()
      .insert(schema.users)
      .values(values)
      .returning();
    return result[0].id;
  }
}
