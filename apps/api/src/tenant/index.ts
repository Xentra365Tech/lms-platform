// import Fastify from "fastify";
// import type { TenantConfig } from "@lms/shared";
// import { resolveTenant } from "./tenant/resolve.js";

// declare module "fastify" {
//   interface FastifyRequest {
//     tenant: TenantConfig | null;
//   }
// }

// const app = Fastify({ logger: true });
// app.decorateRequest("tenant", null);


// app.addHook("onRequest", async (req, reply) => {
//   if (req.url === "/health") return;
//   req.tenant = await resolveTenant(req);
//   if (!req.tenant) return reply.code(404).send({ error: "Unknown tenant" });
// });

// app.get("/health", async () => ({ ok: true }));
// app.get("/v1/tenant/branding", async (req) => req.tenant!.branding);

// const port = Number(process.env.PORT ?? 4000);
// app.listen({ port, host: "0.0.0.0" });

export { resolveTenant } from "./resolve.js";