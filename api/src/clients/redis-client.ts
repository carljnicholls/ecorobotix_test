import { createClient, RedisClientType } from "redis";
import { createPool, Pool } from "generic-pool";
import { FastifyInstance } from "fastify";

export interface RedisPoolOptions {
    max: number;
    min: number;
}

export class RedisConnectionPool {
    private pool: Pool<RedisClientType>;
    private static instance: RedisConnectionPool;

    private constructor(redisUrl: string, options: RedisPoolOptions) {
        const factory = {
            create: async (): Promise<RedisClientType> => {
                const client = createClient({ url: redisUrl });
                await client.connect();
                return client as any;
            },
            destroy: async (client: RedisClientType): Promise<void> => {
                await client.quit();
            },
        };

        this.pool = createPool(factory, options);
    }

    static getInstance(
        fastify?: FastifyInstance,
        options: RedisPoolOptions = { max: 10, min: 2 },
    ): RedisConnectionPool {
        if (!RedisConnectionPool.instance) {
            const config = (fastify as any)?.config!;
            const redisUrl =
                config.REDIS_HOST + ":" + config.REDIS_PORT ||
                process.env.REDIS_HOST + ":" + process.env.REDIS_PORT ||
                "redis://localhost:6379";

            RedisConnectionPool.instance = new RedisConnectionPool(
                redisUrl,
                options,
            );
        }
        return RedisConnectionPool.instance;
    }

    async acquire(): Promise<RedisClientType> {
        return this.pool.acquire();
    }

    async release(client: RedisClientType): Promise<void> {
        await this.pool.release(client);
    }

    async withClient<T>(
        fn: (client: RedisClientType) => Promise<T>,
    ): Promise<T> {
        const client = await this.acquire();
        try {
            return await fn(client);
        } finally {
            await this.release(client);
        }
    }

    async drain(): Promise<void> {
        await this.pool.drain();
    }
}
