import { FastifyInstance } from "fastify";

import HeadersSchema from "../schemas/headers.json";

import { HeadersSchema as HeadersSchemaInterface } from "../types/headers";
import { hasToken } from "../services/auth";
import { LocationService } from "../services/location";
import { getWeatherForLocation } from "../services/weather/weather";

export default class WeatherRoute<IRouteBuilder> {
    
    constructor() {
    }
    public static build(fastify: FastifyInstance): void {
        fastify.get<{
            Body: any;
            Headers: HeadersSchemaInterface;
        }>(
            "/weather",
            {
                schema: {
                    headers: HeadersSchema,
                },
                preValidation: (request, reply, done) => {
                    done(
                        // !token
                        !hasToken(request)
                            ? new Error("Missing Token. Login First")
                            : undefined,
                    );
                }
            },
            async (request, reply) => {
                const { location_id } = request.query as any;
                console.log('weather request', request);

                if (!location_id) {
                    return reply.status(400).send({
                        success: false,
                        error: "location_id is required",
                    });
                }

                const location = await new LocationService(fastify).getLocationById(
                    location_id,
                );
                
                if(!location) {
                    return reply.status(404).send({
                        success: false,
                        error: `Location for '${location_id}' location_id not found`,
                    });
                }

                const weather = await getWeatherForLocation(location);

                return {
                    data: {
                        weather,
                    },
                    success: true,
                };
            },
        );
    }
}