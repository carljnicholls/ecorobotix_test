import { FastifyInstance } from "fastify";

export type IRouteBuilder = {
    build(fastify: FastifyInstance): void;
}