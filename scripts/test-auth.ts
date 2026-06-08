import { createServer } from "node:http";
import { getRequestListener } from "@hono/node-server";
import app from "../api/boot";

async function testAuth() {
  const server = createServer(getRequestListener(app.fetch));
  await new Promise<void>((resolve) => server.listen(8803, resolve));
  console.log("Auth test server: http://localhost:8803\n");

  const base = "http://localhost:8803";
  const batch = (path: string, json: object) =>
    fetch(`${base}/api/trpc/${path}?batch=1`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 0: { json } }),
    });

  // 1. Register (or login if already exists)
  console.log("1. 注册新用户...");
  const regRes = await batch("auth.register", {
    email: "test@example.com",
    password: "123456",
    name: "测试用户",
  });
  const regBody = await regRes.json();
  console.log(`   Status: ${regRes.status}`, JSON.stringify(regBody[0]?.result?.data?.json || regBody[0]?.error?.json, null, 2));

  // 2. Register duplicate (should fail)
  console.log("2. 重复注册...");
  const dupRes = await batch("auth.register", {
    email: "test@example.com",
    password: "123456",
    name: "测试用户2",
  });
  const dupBody = await dupRes.json();
  console.log(`   Status: ${dupRes.status}`, JSON.stringify(dupBody[0]?.error?.json?.message || "ok"));

  // 3. Login with wrong password
  console.log("3. 密码错误...");
  const wrongRes = await batch("auth.login", {
    email: "test@example.com",
    password: "wrong",
  });
  const wrongBody = await wrongRes.json();
  console.log(`   Status: ${wrongRes.status}`, JSON.stringify(wrongBody[0]?.error?.json?.message || "ok"));

  // 4. Login correct
  console.log("4. 正确登录...");
  const loginRes = await batch("auth.login", {
    email: "test@example.com",
    password: "123456",
  });
  const loginBody = await loginRes.json();
  console.log(`   Status: ${loginRes.status}`, JSON.stringify(loginBody[0]?.result?.data?.json || loginBody[0]?.error?.json, null, 2));

  // Extract cookie
  const cookies = loginRes.headers.get("set-cookie") || "";
  console.log(`   Set-Cookie: ${cookies.slice(0, 80)}...`);

  // 5. auth.me with cookie
  console.log("5. 获取当前用户...");
  const meRes = await fetch(`${base}/api/trpc/auth.me?batch=1`, {
    headers: { Cookie: cookies },
  });
  const meBody = await meRes.json();
  console.log(`   Status: ${meRes.status}`, JSON.stringify(meBody[0]?.result?.data?.json || meBody[0]?.error?.json, null, 2));

  // 6. Logout
  console.log("6. 登出...");
  const logoutRes = await fetch(`${base}/api/trpc/auth.logout?batch=1`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: cookies },
    body: JSON.stringify({ 0: { json: {} } }),
  });
  const logoutBody = await logoutRes.json();
  console.log(`   Status: ${logoutRes.status}`, JSON.stringify(logoutBody[0]?.result?.data?.json || logoutBody[0]?.error?.json, null, 2));

  server.close();
}

testAuth().catch(console.error);
