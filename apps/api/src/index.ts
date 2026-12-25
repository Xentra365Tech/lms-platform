import Fastify from "fastify";
import type { TenantConfig } from "@lms/shared";
import { resolveTenant } from "./tenant/resolve.js";
import type { AuthUser } from "./middleware/auth.js";
import { registerAuthRoutes } from "./routes/auth.js";
import { registerLmsRoutes } from "./routes/lms.js";
import cors from "@fastify/cors";

// declare module "fastify" {
//   interface FastifyRequest {
//     tenant: TenantConfig | null;
//     authUser: AuthUser | null;
//   }
// }



const app = Fastify({ logger: true });
await app.register(cors, {
  origin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  credentials: true,
});
app.decorateRequest("tenant", null);
app.decorateRequest("authUser", null);

app.addHook("onRequest", async (req, reply) => {
  if (req.url === "/health") return;
  req.tenant = await resolveTenant(req);
  if (!req.tenant) return reply.code(404).send({ error: "Unknown tenant" });
});

app.get("/health", async () => ({ ok: true }));
app.get("/v1/tenant/branding", async (req) => req.tenant!.branding);

await registerAuthRoutes(app);
await registerLmsRoutes(app);

const port = Number(process.env.PORT ?? 4000);
try {
  await app.listen({ port, host: "0.0.0.0" });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}