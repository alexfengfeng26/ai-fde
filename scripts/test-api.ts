import { createServer } from "node:http";
import { getRequestListener } from "@hono/node-server";
import app from "../api/boot";

async function testEndpoint(label: string, path: string, method = "GET", body?: object) {
  const url = `http://localhost:8802${path}`;

  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    const isJson = text.startsWith("{") || text.startsWith("[");
    let parsed: any;
    try { parsed = isJson ? JSON.parse(text) : text; } catch { parsed = text; }

    const errorObj = parsed?.error?.json || parsed?.error || {};
    const errorMsg = errorObj.message || errorObj.error || "";
    const is404 = res.status === 404;

    if (is404) {
      console.log(`❌ ${label}: 404 NOT FOUND`);
      return false;
    }
    if (res.status >= 200 && res.status < 300) {
      const data = Array.isArray(parsed) ? parsed[0]?.result?.data?.json : parsed?.result?.data?.json;
      const count = Array.isArray(data) ? data.length : (data?.items?.length ?? "ok");
      console.log(`✅ ${label}: ${res.status} OK (数据: ${count})`);
      return true;
    }
    console.log(`⚠️  ${label}: ${res.status} (${errorMsg || text.slice(0, 80)})`);
    return false;
  } catch (e: any) {
    console.log(`❌ ${label}: 请求失败 - ${e.message}`);
    return false;
  }
}

async function main() {
  const server = createServer(getRequestListener(app.fetch));
  await new Promise<void>((resolve) => server.listen(8802, resolve));
  console.log("测试服务器启动: http://localhost:8802\n");

  const results: { label: string; ok: boolean }[] = [];

  // Query routes
  results.push({ label: "auth.me", ok: await testEndpoint("auth.me", "/api/trpc/auth.me") });
  results.push({ label: "post.list", ok: await testEndpoint("post.list", "/api/trpc/post.list?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22page%22%3A1%2C%22pageSize%22%3A6%7D%7D%7D") });
  results.push({ label: "post.byId", ok: await testEndpoint("post.byId", "/api/trpc/post.byId?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22id%22%3A1%7D%7D%7D") });
  results.push({ label: "topic.list", ok: await testEndpoint("topic.list", "/api/trpc/topic.list?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22page%22%3A1%2C%22pageSize%22%3A5%7D%7D%7D") });
  results.push({ label: "topic.byId", ok: await testEndpoint("topic.byId", "/api/trpc/topic.byId?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22id%22%3A1%7D%7D%7D") });
  results.push({ label: "order.list", ok: await testEndpoint("order.list", "/api/trpc/order.list?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22page%22%3A1%2C%22pageSize%22%3A4%7D%7D%7D") });
  results.push({ label: "order.byId", ok: await testEndpoint("order.byId", "/api/trpc/order.byId?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22id%22%3A1%7D%7D%7D") });
  results.push({ label: "source.list", ok: await testEndpoint("source.list", "/api/trpc/source.list?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22page%22%3A1%2C%22pageSize%22%3A4%7D%7D%7D") });
  results.push({ label: "source.byId", ok: await testEndpoint("source.byId", "/api/trpc/source.byId?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22id%22%3A1%7D%7D%7D") });
  results.push({ label: "learning.list", ok: await testEndpoint("learning.list", "/api/trpc/learning.list?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22page%22%3A1%2C%22pageSize%22%3A10%7D%7D%7D") });
  results.push({ label: "learning.byId", ok: await testEndpoint("learning.byId", "/api/trpc/learning.byId?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22id%22%3A1%7D%7D%7D") });
  results.push({ label: "friendLink.list", ok: await testEndpoint("friendLink.list", "/api/trpc/friendLink.list?batch=1") });
  results.push({ label: "member.plans", ok: await testEndpoint("member.plans", "/api/trpc/member.plans?batch=1") });

  // Mutation routes (POST with batch body)
  const batchBody = (json: object) => ({ 0: { json } });

  results.push({ label: "auth.logout (POST)", ok: await testEndpoint("auth.logout", "/api/trpc/auth.logout?batch=1", "POST", batchBody({})) });
  results.push({ label: "topic.reply (POST)", ok: await testEndpoint("topic.reply", "/api/trpc/topic.reply?batch=1", "POST", batchBody({ topicId: 1, author: "test", content: "hello" })) });
  results.push({ label: "friendLink.create (POST)", ok: await testEndpoint("friendLink.create", "/api/trpc/friendLink.create?batch=1", "POST", batchBody({ name: "Test", url: "https://example.com" })) });
  results.push({ label: "member.subscribe (POST)", ok: await testEndpoint("member.subscribe", "/api/trpc/member.subscribe?batch=1", "POST", batchBody({ planId: 1, userId: 1 })) });

  // OAuth callback (non-tRPC)
  results.push({ label: "OAuth callback", ok: await testEndpoint("OAuth callback", "/api/oauth/callback") });

  console.log("\n" + "=".repeat(60));
  const passed = results.filter((r) => r.ok).length;
  const failed = results.filter((r) => !r.ok).length;
  console.log(`接口测试完成: 总计 ${results.length}, 通过 ${passed}, 失败 ${failed}`);

  server.close();
  process.exit(failed > 0 ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
