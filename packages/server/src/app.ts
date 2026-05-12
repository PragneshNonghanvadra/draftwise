import fastifyStatic from "@fastify/static";
import Fastify from "fastify";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { appName, type HealthStatus } from "@draftwise/shared";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const webDistPath = path.resolve(dirname, "../../web/dist");

export function buildServer() {
  const app = Fastify({
    logger: {
      level: process.env.LOG_LEVEL ?? "warn",
      redact: ["req.headers.authorization", "*.apiKey", "*.jobDescription", "*.profile"]
    }
  });

  app.get("/api/health", async (): Promise<HealthStatus> => ({
    app: appName,
    ok: true
  }));

  if (existsSync(webDistPath)) {
    void app.register(fastifyStatic, {
      root: webDistPath,
      prefix: "/"
    });
  }

  return app;
}
