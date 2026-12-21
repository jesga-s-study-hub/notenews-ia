import { once } from "node:events";
import { createServer } from "node:http";
import next from "next";
import { afterAll, beforeAll, expect, test } from "vitest";

const app = next({ dev: false });
const server = createServer(app.getRequestHandler());
let baseUrl: string;

beforeAll(async () => {
  await app.prepare();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");

  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Não foi possível obter a porta do servidor.");
  }
  baseUrl = `http://127.0.0.1:${address.port}`;
});

afterAll(async () => {
  try {
    if (server.listening) await server[Symbol.asyncDispose]();
  } finally {
    await app.close();
  }
});

test("a home retorna 200 e exibe a mensagem do cabeçalho", async () => {
  const response = await fetch(baseUrl, { redirect: "manual" });
  expect(response.status).toBe(200);
  const html = await response.text();
  const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
  expect(header).toContain("Construindo um novo mundo");
});

test("uma rota inexistente retorna 404", async () => {
  const response = await fetch(`${baseUrl}/rota-inexistente`, {
    redirect: "manual",
  });
  expect(response.status).toBe(404);
});
