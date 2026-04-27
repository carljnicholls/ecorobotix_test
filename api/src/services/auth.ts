import { createHash } from "crypto";
import { FastifyInstance, FastifyRequest } from "fastify";
import { getDb } from "../clients/pg-client";
import { authorizeUserQuery } from "../repos/auth";

export const sha256 = (input: string): string => {
    return createHash("sha256").update(input).digest("hex");
};

export const hasToken = (request: FastifyRequest) => {
    const token = request.headers["token"];
    return token ? true : false;
};

export const authorize = async (
    email: string,
    password: string,
    fastify: FastifyInstance,
) => {
    try {
        const db = getDb(fastify);
        const result = await db.query(authorizeUserQuery, [email, sha256(email + password)]);
        console.log('authorize', result.rows, result.rows[0].count);
        if (result.rows[0].count == 0) {
            return false
        }

        return true;
        
    } catch (error) {
        console.error(error);
        throw error;
    }
};
