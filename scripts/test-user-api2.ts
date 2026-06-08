import { createServer } from "node:http";
import { getRequestListener } from "@hono/node-server";
import app from "../api/boot";

async function testUserApi() {
  const server = createServer(getRequestListener(app.fetch));
  await new Promise<void>((resolve) => server.listen(8805, resolve));
  const base = "http://localhost:8805";

  const input = encodeURIComponent(JSON.stringify({ "0": { json: { userId: 1 } } }));
  const url = `${base}/api/trpc/user.profile?batch=1&input=${input}`;

  console.log("URL:", url);

  const res = await fetch(url);
  const body = await res.json();
  console.log("Status:", res.status);
  console.log("Body:", JSON.stringify(body, null, 2));

  server.close();
}

testUserApi().catch(console.error);
