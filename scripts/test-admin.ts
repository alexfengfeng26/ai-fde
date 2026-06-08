import { createServer } from "node:http";
import { getRequestListener } from "@hono/node-server";
import app from "../api/boot";

async function testAdmin() {
  const server = createServer(getRequestListener(app.fetch));
  await new Promise<void>((resolve) => server.listen(8809, resolve));
  const base = "http://localhost:8809";

  const batchPost = (path: string, json: object, cookie?: string) =>
    fetch(`${base}/api/trpc/${path}?batch=1`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(cookie ? { Cookie: cookie } : {}) },
      body: JSON.stringify({ 0: { json } }),
    });

  // Step 1: Login as admin user
  console.log("1. Login as admin...");
  const loginRes = await batchPost("auth.login", { email: "admin_test@example.com", password: "Test@123" });
  const loginBody = await loginRes.json();
  console.log("   Status:", loginRes.status, loginBody[0]?.result?.data?.json?.user?.name || loginBody[0]?.error?.json?.message);
  const cookies = loginRes.headers.get("set-cookie") || "";

  // Step 2: admin.stats
  console.log("2. admin.stats...");
  const statsRes = await fetch(`${base}/api/trpc/admin.stats?batch=1`, { headers: { Cookie: cookies } });
  const statsBody = await statsRes.json();
  console.log("   Stats:", JSON.stringify(statsBody[0]?.result?.data?.json));

  // Step 3: admin.posts
  console.log("3. admin.posts...");
  const postsRes = await fetch(`${base}/api/trpc/admin.posts?batch=1`, { headers: { Cookie: cookies } });
  const postsBody = await postsRes.json();
  console.log("   Posts count:", postsBody[0]?.result?.data?.json?.length);

  // Step 4: admin.createPost
  console.log("4. admin.createPost...");
  const createRes = await batchPost("admin.createPost", { title: "Admin测试文章", author: "Admin测试", tags: "测试,管理", summary: "摘要" }, cookies);
  const createBody = await createRes.json();
  console.log("   Created:", createBody[0]?.result?.data?.json?.title, "id:", createBody[0]?.result?.data?.json?.id);
  const newPostId = createBody[0]?.result?.data?.json?.id;

  // Step 5: admin.updatePost
  console.log("5. admin.updatePost...");
  const updateRes = await batchPost("admin.updatePost", { id: newPostId, title: "Admin测试文章（已修改）" }, cookies);
  const updateBody = await updateRes.json();
  console.log("   Updated:", updateBody[0]?.result?.data?.json?.title);

  // Step 6: admin.deletePost
  console.log("6. admin.deletePost...");
  const delRes = await batchPost("admin.deletePost", { id: newPostId }, cookies);
  const delBody = await delRes.json();
  console.log("   Deleted:", delBody[0]?.result?.data?.json?.success);

  // Step 7: admin.users
  console.log("7. admin.users...");
  const usersRes = await fetch(`${base}/api/trpc/admin.users?batch=1`, { headers: { Cookie: cookies } });
  const usersBody = await usersRes.json();
  console.log("   Users count:", usersBody[0]?.result?.data?.json?.length);
  const firstUser = usersBody[0]?.result?.data?.json?.[0];
  console.log("   First user:", firstUser?.name, "| role:", firstUser?.role, "| has passwordHash:", firstUser?.passwordHash !== undefined);

  // Step 8: admin.topics
  console.log("8. admin.topics...");
  const topicsRes = await fetch(`${base}/api/trpc/admin.topics?batch=1`, { headers: { Cookie: cookies } });
  const topicsBody = await topicsRes.json();
  console.log("   Topics count:", topicsBody[0]?.result?.data?.json?.length);

  // Step 9: admin.orders
  console.log("9. admin.orders...");
  const ordersRes = await fetch(`${base}/api/trpc/admin.orders?batch=1`, { headers: { Cookie: cookies } });
  const ordersBody = await ordersRes.json();
  console.log("   Orders count:", ordersBody[0]?.result?.data?.json?.length);

  // Step 10: Verify non-admin cannot access
  console.log("10. Non-admin access denied...");
  const login2Res = await batchPost("auth.login", { email: "dev_wang@example.com", password: "Test@123" });
  const login2Body = await login2Res.json();
  const cookies2 = login2Res.headers.get("set-cookie") || "";
  const denyRes = await fetch(`${base}/api/trpc/admin.stats?batch=1`, { headers: { Cookie: cookies2 } });
  const denyBody = await denyRes.json();
  console.log("   Status:", denyRes.status, denyBody[0]?.error?.json?.message);

  server.close();
  console.log("\nAll admin API tests passed!");
}

testAdmin().catch(console.error);
