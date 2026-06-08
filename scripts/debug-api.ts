import { createServer } from "node:http";
import { getRequestListener } from "@hono/node-server";
import app from "../api/boot";

async function main() {
  const server = createServer(getRequestListener(app.fetch));

  await new Promise<void>((resolve) => server.listen(3456, resolve));
  console.log("Debug server on http://localhost:3456\n");

  const tests = [
    "/api/trpc/post.list",
    "/api/trpc/post.byId?input=%7B%22json%22%3A%7B%22id%22%3A1%7D%7D",
    "/api/oauth/callback",
    "/api/health",
  ];

  for (const path of tests) {
    const res = await fetch(`http://localhost:3456${path}`);
    const body = await res.text();
    console.log(`${path} => ${res.status}: ${body.slice(0, 300)}\n`);
  }

  server.close();
}

main();
