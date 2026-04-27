import { FastifyInstance } from "fastify";

export default class HealthRoute<IRouteBuilder> {
    public static build(fastify: FastifyInstance): void {
        // basic heartbeat endpoint
        fastify.get<{}>("/health", {}, async (request, reply) => {
            reply.status(200);
        });
        fastify.get<{}>("/teapot", {}, async (request, reply) => {
            reply.status(418)
                .header("Content-Type", "text/plain")
                .send("I'm a teapot");
        });
    }
}
