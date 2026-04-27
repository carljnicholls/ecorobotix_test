import { FastifyInstance } from "fastify";

import HeadersSchema from "../schemas/headers.json";

import { HeadersSchema as HeadersSchemaInterface } from "../types/headers";
import { authorize, sha256 } from "../services/auth";

export default class AuthRoute<IRouteBuilder> {
    public static build(fastify: FastifyInstance): void {
        fastify.post<{
            Body: any;
            Headers: HeadersSchemaInterface;
        }>(
            "/auth/login",
            {
                schema: {
                    headers: HeadersSchema,
                },
                preValidation: async (request, reply, done) => {
                    const { email, password } = request.body as any;
                    const missingBody = !email || !password;
                    if (missingBody) {
                        done(new Error("Missing credentials"));
                    }
                    const authorized = await authorize(
                        email,
                        password,
                        fastify,
                    );
                    console.log('authorize', authorized)
                    done(
                        !authorized
                            ? new Error("Invalid credentials")
                            : undefined,
                    );
                },
            },
            async (request, reply) => {
                const customerHeader = request.headers["h-Custom"];
                const { email, password } = request.body as any;

                // const user = await UserService.getUser(email);

                // do something with request data
                return {
                    user: {
                        email,
                    },
                    token: sha256(email),
                    success: true,
                };
            },
        );
    }
}
