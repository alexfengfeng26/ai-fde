import { z } from "zod";
import { getDb } from "../queries/connection";
import { friendLinks } from "../../db/schema";
import { desc } from "drizzle-orm";
import { publicProcedure, router } from "../trpc";

export const friendLinkRouter = router({
  list: publicProcedure.query(async () => {
    const db = getDb();
    return db.select().from(friendLinks).orderBy(desc(friendLinks.createdAt));
  }),

  create: publicProcedure
    .input(z.object({
      name: z.string().min(1),
      url: z.string().url(),
      desc: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.insert(friendLinks).values(input);
      return { success: true };
    }),
});
