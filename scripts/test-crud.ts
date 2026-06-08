import { createServer } from "node:http";
import { getRequestListener } from "@hono/node-server";
import app from "../api/boot";

async function testCrud() {
  const server = createServer(getRequestListener(app.fetch));
  await new Promise<void>((resolve) => server.listen(8806, resolve));
  const base = "http://localhost:8806";

  // Helper: batch POST
  const batchPost = (path: string, json: object) =>
    fetch(`${base}/api/trpc/${path}?batch=1`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 0: { json } }),
    });

  // Helper: batch GET
  const batchGet = (path: string, json: object) => {
    const input = encodeURIComponent(JSON.stringify({ "0": { json } }));
    return fetch(`${base}/api/trpc/${path}?batch=1&input=${input}`);
  };

  // Step 1: Register a test user
  console.log("1. Register test user...");
  const regRes = await batchPost("auth.register", {
    email: "crud_test@example.com",
    password: "Test@123",
    name: "CRUD测试员",
  });
  const regBody = await regRes.json();
  console.log("   Status:", regRes.status, regBody[0]?.result?.data?.json?.user?.name || regBody[0]?.error?.json?.message);
  const cookies = regRes.headers.get("set-cookie") || "";

  // Step 2: Create topic (needs auth cookie)
  console.log("2. Create topic...");
  const createTopicRes = await fetch(`${base}/api/trpc/topic.create?batch=1`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: cookies },
    body: JSON.stringify({ 0: { json: { title: "测试话题标题", content: "这是测试话题的内容", tag: "技术讨论" } } }),
  });
  const topicBody = await createTopicRes.json();
  console.log("   Status:", createTopicRes.status, topicBody[0]?.result?.data?.json?.title || topicBody[0]?.error?.json?.message);
  const newTopicId = topicBody[0]?.result?.data?.json?.id;

  // Step 3: Reply to topic (needs auth cookie)
  console.log("3. Reply to topic...");
  const replyRes = await fetch(`${base}/api/trpc/topic.reply?batch=1`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: cookies },
    body: JSON.stringify({ 0: { json: { topicId: newTopicId || 1, content: "这是登录用户的回复内容" } } }),
  });
  const replyBody = await replyRes.json();
  console.log("   Status:", replyRes.status, replyBody[0]?.result?.data?.json?.success || replyBody[0]?.error?.json?.message);

  // Step 4: Verify reply has user info
  console.log("4. Verify reply has correct author...");
  const topicDetailRes = await batchGet("topic.byId", { id: newTopicId || 1 });
  const detailBody = await topicDetailRes.json();
  const replies = detailBody[0]?.result?.data?.json?.replies || [];
  console.log("   Replies count:", replies.length);
  if (replies.length > 0) {
    const lastReply = replies[replies.length - 1];
    console.log("   Last reply author:", lastReply.author, "| userId:", lastReply.userId);
  }

  // Step 5: Create order (needs auth cookie)
  console.log("5. Create order...");
  const createOrderRes = await fetch(`${base}/api/trpc/order.create?batch=1`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: cookies },
    body: JSON.stringify({ 0: { json: { title: "测试需求项目", budget: "¥5,000 - ¥10,000", deadline: "15天", skills: "React,TypeScript", detail: "这是一个测试需求", requirements: "2年经验" } } }),
  });
  const orderBody = await createOrderRes.json();
  console.log("   Status:", createOrderRes.status, orderBody[0]?.result?.data?.json?.title || orderBody[0]?.error?.json?.message);
  const newOrderId = orderBody[0]?.result?.data?.json?.id;

  // Step 6: Apply for order (needs auth cookie)
  console.log("6. Apply for order...");
  const applyRes = await fetch(`${base}/api/trpc/order.applyFor?batch=1`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: cookies },
    body: JSON.stringify({ 0: { json: { id: newOrderId || 1 } } }),
  });
  const applyBody = await applyRes.json();
  console.log("   Status:", applyRes.status, applyBody[0]?.result?.data?.json?.success || applyBody[0]?.error?.json?.message);

  // Step 7: Verify order applications incremented
  console.log("7. Verify order applications...");
  const orderDetailRes = await batchGet("order.byId", { id: newOrderId || 1 });
  const orderDetailBody = await orderDetailRes.json();
  console.log("   Applications:", orderDetailBody[0]?.result?.data?.json?.applications);

  server.close();
  console.log("\nAll CRUD tests completed!");
}

testCrud().catch(console.error);
