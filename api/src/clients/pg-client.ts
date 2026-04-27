import { FastifyInstance } from "fastify";
import { Pool } from "pg";

export const createPoolDbConnection = async (fastify: FastifyInstance) => {
    const pool = new Pool({
        user:
            (fastify as any).config?.POSTGRES_USER || process.env.POSTGRES_USER,
        host:
            (fastify as any).config?.POSTGRES_HOST || process.env.POSTGRES_HOST,
        database:
            (fastify as any).config?.POSTGRES_DB || process.env.POSTGRES_DB,
        password:
            (fastify as any).config?.POSTGRES_PASSWORD ||
            process.env.POSTGRES_PASSWORD,
        port: parseInt(process.env.POSTGRES_PORT || "5432"),
    });

    return pool;
};

export const getDb = (fastify: FastifyInstance) => {
    return fastify.db!;
};
