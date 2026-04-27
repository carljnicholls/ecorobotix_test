import { FastifyInstance } from "fastify";
import AuthRoute from "./auth";
import { IRouteBuilder } from "./i-route-builder";
import HealthRoute from "./health";
import UserRoute from "./user";
import LocationRoute from "./location";
import WeatherRoute from "./weather";

export default class RouteBuilder {

    private static routeProviders: Array<IRouteBuilder> = [
        AuthRoute,
        UserRoute,
        HealthRoute,
        LocationRoute,
        WeatherRoute
    ];

    public static build(fastify: FastifyInstance): void {
        this.routeProviders.forEach(route => {
            route.build(fastify);
        });
    }
}