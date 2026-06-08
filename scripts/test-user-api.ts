import { createServer } from "node:http";
import { getRequestListener } from "@hono/node-server";
import app from "../api/boot";

async function testUserApi() {
  const server = createServer(getRequestListener(app.fetch));
  await new Promise<void>((resolve) => server.listen(8805, resolve));

  const base = "http://localhost:8805";

  // Test user.profile
  console.log("1. user.profile (id=1)...");
  const profileRes = await fetch(
    `${base}/api/trpc/user.profile?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22userId%22%3A1%7D%7D%7D%7D`,
  );
  const profileBody = await profileRes.json();
  console.log("   Name:", profileBody[0]?.result?.data?.json?.name);
  console.log("   Role:", profileBody[0]?.result?.data?.json?.role);
  console.log("   Email:", profileBody[0]?.result?.data?.json?.email);

  // Test user.stats
  console.log("2. user.stats (id=1)...");
  const statsRes = await fetch(
    `${base}/api/trpc/user.stats?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22userId%22%3A1%7D%7D%7D%7D`,
  );
  const statsBody = await statsRes.json();
  console.log("   Stats:", JSON.stringify(statsBody[0]?.result?.data?.json));

  // Test user.posts
  console.log("3. user.posts (id=1)...");
  const postsRes = await fetch(
    `${base}/api/trpc/user.posts?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22userId%22%3A1%7D%7D%7D%7D`,
  );
  const postsBody = await postsRes.json();
  console.log("   Count:", postsBody[0]?.result?.data?.json?.length);

  // Test user.orders
  console.log("4. user.orders (id=1)...");
  const ordersRes = await fetch(
    `${base}/api/trpc/user.orders?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22userId%22%3A1%7D%7D%7D%7D`,
  );
  const ordersBody = await ordersRes.json();
  console.log("   Count:", ordersBody[0]?.result?.data?.json?.length);

  // Test user.topics
  console.log("5. user.topics (id=13)...");
  const topicsRes = await fetch(
    `${base}/api/trpc/user.topics?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22userId%22%3A13%7D%7D%7D%7D`,
  );
  const topicsBody = await topicsRes.json();
  console.log("   Count:", topicsBody[0]?.result?.data?.json?.length);

  // Test user.replies
  console.log("6. user.replies (id=1)...");
  const repliesRes = await fetch(
    `${base}/api/trpc/user.replies?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22userId%22%3A1%7D%7D%7D%7D`,
  );
  const repliesBody = await repliesRes.json();
  console.log("   Count:", repliesBody[0]?.result?.data?.json?.length);

  server.close();
}

testUserApi().catch(console.error);
