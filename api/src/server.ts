import fastify, { FastifyListenOptions } from "fastify";
import cors from "@fastify/cors";
import env from "@fastify/env";
import { createPoolDbConnection } from "./clients/pg-client";
import RouteBuilder from "./route/route-builder";
import envSchema from "./schemas/env.json";
import { RedisConnectionPool } from "./clients/redis-client";
import { Pool } from "pg";

declare module "fastify" {
    interface FastifyInstance {
        config: typeof envSchema;
        db: Pool | null;
    }
}

const server = fastify();

server.register(env, {
    schema: envSchema,
    dotenv: true,
    confKey: "config",
});

// todo: fix: wildcard CORS is a security no no.
server.register(cors, {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "h-custom", "token"],
});

const closeOpenConnections = (db: Pool) => {
    db.end();
    RedisConnectionPool.getInstance().drain();
};

// init in async context
const initializeApp = async () => {
    server.register(
        async (instance) => {
            RouteBuilder.build(instance);
        },
        { prefix: "/api/v1" },
    );

    // use server as IOC for db instance
    // decorate before pool created. pool needs .env variables only available after server.ready()
    server.decorate("db", null);

    await server.ready();
    (server as any).db = await createPoolDbConnection(server);

    // init redis pool while we have fastify instance
    RedisConnectionPool.getInstance(server);

    server.listen(
        {
            host: (fastify as any).config?.APP_HOST || "0.0.0.0",
            port: (fastify as any).config?.APP_PORT || 8080,
        } as FastifyListenOptions,
        (err, address) => {
            if (err) {
                console.error(err);
                closeOpenConnections(server.db!);
                process.exit(0);
            }
            console.log(`Server listening at ${address}`);
        },
    );
};

initializeApp();
