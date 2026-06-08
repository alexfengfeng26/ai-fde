import { appRouter } from "../api/router";

async function test() {
  const caller = appRouter.createCaller({
    req: new Request("http://localhost"),
    resHeaders: new Headers(),
  });

  const routes = [
    { name: "post.list", fn: () => caller.post.list({ page: 1, pageSize: 6 }) },
    { name: "topic.list", fn: () => caller.topic.list({ page: 1, pageSize: 5 }) },
    { name: "order.list", fn: () => caller.order.list({ page: 1, pageSize: 4 }) },
    { name: "source.list", fn: () => caller.source.list({ page: 1, pageSize: 4 }) },
    { name: "learning.list", fn: () => caller.learning.list({ page: 1, pageSize: 10 }) },
    { name: "friendLink.list", fn: () => caller.friendLink.list() },
    { name: "member.plans", fn: () => caller.member.plans() },
  ];

  for (const route of routes) {
    try {
      await route.fn();
      console.log(`✅ ${route.name}: OK`);
    } catch (e: any) {
      console.log(`❌ ${route.name}: ${e.message}`);
    }
  }
}

test();
