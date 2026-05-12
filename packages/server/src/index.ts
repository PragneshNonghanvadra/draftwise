import { buildServer } from "./app.js";

const port = Number(process.env.PORT ?? 5174);
const host = process.env.HOST ?? "127.0.0.1";
const server = buildServer();

try {
  await server.listen({ host, port });
  server.log.warn(`Draftwise running at http://${host}:${port}`);
} catch (error) {
  server.log.error(error);
  process.exit(1);
}
