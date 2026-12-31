import Fastify from "fastify";
import type { TenantConfig } from "@lms/shared";
import { resolveTenant } from "./tenant/resolve.js";
import type { AuthUser } from "./middleware/auth.js";
import { registerAuthRoutes } from "./routes/auth.js";
import { registerLmsRoutes } from "./routes/lms.js";
import cors from "@fastify/cors";

const allowedOrigins = new Set([
  "https://lms-platform-neon.vercel.app",
  "http://localhost:5173",
  ...(process.env.CORS_ORIGIN?.split(",").map((o) => o.trim()).filter(Boolean) ?? []),
]);

const app = Fastify({ logger: true });
await app.register(cors, {
  origin(origin, cb) {
    if (!origin || allowedOrigins.has(origin)) {
      cb(null, true);
      return;
    }
    cb(new Error("Not allowed by CORS"), false);
  },
  methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "x-tenant-id"],
  credentials: true,
});
app.decorateRequest("tenant", null);
app.decorateRequest("authUser", null);

app.addHook("onRequest", async (req, reply) => {
  if (req.method === "OPTIONS") return;
  if (req.url === "/health") return;

  req.tenant = await resolveTenant(req);

  const hasBearer = req.headers.authorization?.startsWith("Bearer ");
  if (!req.tenant && !hasBearer) {
    return reply.code(404).send({ error: "Unknown tenant" });
  }
});

app.get("/health", async () => ({ ok: true }));
app.get("/v1/tenant/branding", async (req, reply) => {
  if (!req.tenant) return reply.code(404).send({ error: "Unknown tenant" });
  return req.tenant.branding;
});

await registerAuthRoutes(app);
await registerLmsRoutes(app);

const port = Number(process.env.PORT ?? 4000);
try {
  await app.listen({ port, host: "0.0.0.0" });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}