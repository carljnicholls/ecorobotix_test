import { FastifyInstance } from "fastify";
import { getDb } from "../clients/pg-client";
import {
    getUserQuery,
    updateUserPreferencesQuery,
    updateUserPreferencesQueryWithLocation,
} from "../repos/user";
import { QueryResult } from "pg";

export class UserService {
    private fastify: FastifyInstance;
    constructor(fastify: FastifyInstance) {
        this.fastify = fastify;
    }

    getUser = async (email: string) => {
        try {
            const db = getDb(this.fastify);
            const result = await db.query(getUserQuery, [email]);
            // console.log('getUser', result);
            if (result.rowCount === 0) {
                throw new Error(`User for ${email} not found`);
            }

            return result.rows[0];
        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    updateUserPreferences = async (userId: string, isCelsius: boolean) => {
        try {
            const db = getDb(this.fastify);
            let result: QueryResult | null;
            result = await db.query(updateUserPreferencesQuery, [
                isCelsius,
                userId,
            ]);

            console.log("updateUserPreferences", result);
            if (result.rowCount === 0) {
                throw new Error(`User preferences for ${userId} not found`);
            }

            return result.rows[0];
        } catch (error) {
            console.error(error);
            throw error;
        }
    };
}
