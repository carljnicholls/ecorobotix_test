import { FastifyInstance } from "fastify";
import HeadersSchema from "../schemas/headers.json";

import { HeadersSchema as HeadersSchemaInterface } from "../types/headers";
import { LocationService } from "../services/location";
import { hasToken } from "../services/auth";

export default class LocationRoute<IRouteBuilder> {
    public static build(fastify: FastifyInstance): void {

        fastify.post<{
            Body: {
                user_id: string;
                location_name: string;
                latitude: number;
                longitude: number;
                country?: string;
            };
            Headers: HeadersSchemaInterface;
        }>(
            "/location",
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
                const { user_id, location_name, latitude, longitude, country } = request.body;
                console.log(user_id, location_name, latitude, longitude);

                if (!user_id || !location_name || latitude === undefined || longitude === undefined) {
                    return reply.status(400).send({
                        success: false,
                        error: "user_id, location_name, latitude, and longitude are required",
                    });
                }

                try {
                    const locationService = new LocationService(fastify);
                    
                    const newLocation = await locationService.createLocation(
                        location_name,
                        latitude,
                        longitude
                    );

                    const userLocation = await locationService.createUserLocation(user_id, newLocation.location_id);

                    return {
                        data: {
                            location: newLocation,
                            userLocation: userLocation,
                        },
                        success: true,
                    };
                } catch (error) {
                    console.error('Error creating location:', error);
                    return reply.status(500).send({
                        success: false,
                        error: (error as Error).message,
                    });
                }
            },
        );

        fastify.get<{
            Querystring: {
                user_id: string;
            };
            Headers: HeadersSchemaInterface;
        }>(
            "/locations",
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
                const { user_id } = request.query;

                if (!user_id) {
                    return reply.status(400).send({
                        success: false,
                        error: "user_id is required",
                    });
                }

                try {
                    const locationService = new LocationService(fastify);
                    const locations = await locationService.getUserLocations(user_id);

                    return {
                        data: {
                            locations,
                        },
                        success: true,
                    };
                } catch (error) {
                    console.error('Error fetching locations:', error);
                    return reply.status(500).send({
                        success: false,
                        error: (error as Error).message,
                    });
                }
            },
        );

        fastify.delete<{
            Params: {
                location_id: string;
            };
            Headers: HeadersSchemaInterface;
        }>(
            "/location/:location_id",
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
                const { location_id } = request.params;

                if (!location_id) {
                    return reply.status(400).send({
                        success: false,
                        error: "location_id is required",
                    });
                }

                try {
                    const locationService = new LocationService(fastify);
                    const deletedLocation = await locationService.deleteLocation(location_id);

                    return {
                        data: {
                            deletedLocation,
                        },
                        success: true,
                    };
                } catch (error) {
                    console.error('Error deleting location:', error);
                    return reply.status(500).send({
                        success: false,
                        error: (error as Error).message,
                    });
                }
            },
        );

        fastify.put<{
            Params: {
                location_id: string;
            };
            Body: {
                user_id: string;
            };
            Headers: HeadersSchemaInterface;
        }>(
            "/user-location/:location_id",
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
                const { location_id } = request.params;
                const { user_id } = request.body;

                if (!location_id || !user_id) {
                    return reply.status(400).send({
                        success: false,
                        error: "location_id and user_id are required",
                    });
                }

                try {
                    const locationService = new LocationService(fastify);
                    const updatedLocation = await locationService.setDefaultLocation(user_id, location_id);

                    return {
                        data: {
                            userLocation: updatedLocation,
                        },
                        success: true,
                    };
                } catch (error) {
                    console.error('Error setting default location:', error);
                    return reply.status(500).send({
                        success: false,
                        error: (error as Error).message,
                    });
                }
            },
        );
    }
}
