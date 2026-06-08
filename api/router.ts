import { router } from "./trpc";
import { authRouter } from "./auth-router";
import { postRouter } from "./routers/post";
import { topicRouter } from "./routers/topic";
import { orderRouter } from "./routers/order";
import { sourceRouter } from "./routers/source";
import { learningRouter } from "./routers/learning";
import { friendLinkRouter } from "./routers/friendLink";
import { memberRouter } from "./routers/member";
import { userRouter } from "./routers/user";
import { adminRouter } from "./routers/admin";

export const appRouter = router({
  auth: authRouter,
  post: postRouter,
  topic: topicRouter,
  order: orderRouter,
  source: sourceRouter,
  learning: learningRouter,
  friendLink: friendLinkRouter,
  member: memberRouter,
  user: userRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;
