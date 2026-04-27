import { FastifyInstance } from "fastify";
import HeadersSchema from "../schemas/headers.json";

import { HeadersSchema as HeadersSchemaInterface } from "../types/headers";
import { UserService } from "../services/user";
import { hasToken } from "../services/auth";

export default class UserRoute<IRouteBuilder> {
    public static build(fastify: FastifyInstance): void {
        fastify.get<{
            Body: any;
            Headers: HeadersSchemaInterface;
        }>(
            "/user",
            {
                schema: {
                    headers: HeadersSchema,
                },
                preValidation: (request, reply, done) => {
                    const { token } = request.headers as any;
                    done(
                        // !token
                        !hasToken(request)
                            ? new Error("Missing Token. Login First")
                            : undefined,
                    );
                },
            },
            async (request, reply) => {
                const { email } = request.query as any;
                // console.log('request', request )
                const service = new UserService(fastify);
                const user = await service.getUser(email);

                return {
                    data: {
                        user
                    },
                    success: true,
                };
            },
        );

        fastify.put<{
            Body: {
                user_id: string;
                is_celsius?: boolean;
            };
            Headers: HeadersSchemaInterface;
        }>(
            "/user",
            {
                schema: {
                    headers: HeadersSchema,
                },
                preValidation: (request, reply, done) => {
                    done(
                        !hasToken(request)
                            ? new Error("Missing Token. Login First")
                            : undefined,
                    );
                },
            },
            async (request, reply) => {
                const { user_id, is_celsius } = request.body;
                console.log(user_id, is_celsius);

                if (!user_id) {
                    return reply.status(400).send({
                        success: false,
                        error: "user_id is required",
                    });
                }

                const service = new UserService(fastify);
                const updatedPreferences = await service.updateUserPreferences(
                    user_id,
                    is_celsius ?? false,
                );

                return {
                    data: {
                        preferences: updatedPreferences,
                    },
                    success: true,
                };
            },
        );
    }
}
