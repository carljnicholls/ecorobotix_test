import { FastifyInstance } from "fastify";
import { getDb } from "../clients/pg-client";
import { 
    createLocationQuery, 
    createUserLocationQuery, 
    getUserLocationsQuery,
    getLocationByIdQuery,
    deleteUserLocationQuery,
    deleteLocationQuery,
    removeDefaultFlagQuery,
    setDefaultLocationQuery
} from "../repos/location";
import { QueryResult } from "pg";
import { Location } from "../types/location";

export class LocationService {
    private fastify: FastifyInstance;
    constructor(fastify: FastifyInstance) {
        this.fastify = fastify;
    }

    createLocation = async (name: string, latitude: number, longitude: number) => {
        try {
            const db = getDb(this.fastify);
            const result: QueryResult = await db.query(createLocationQuery, [
                name,
                latitude,
                longitude,
            ]);

            if(result.rowCount === 0) {
                throw new Error('Failed to create location');
            }

            return result.rows[0];
        } catch (error) {
            console.error('Error creating location:', error);
            throw error;
        }
    };

    createUserLocation = async (userId: string, locationId: string, isFavorite: boolean = false, isDefault: boolean = false) => {
        try {
            const db = getDb(this.fastify);
            const result: QueryResult = await db.query(createUserLocationQuery, [
                userId,
                locationId,
                isFavorite,
                isDefault,
            ]);

            if(result.rowCount === 0) {
                throw new Error('Failed to add location to user');
            }

            return result.rows[0];
        } catch (error) {
            console.error('Error creating user location:', error);
            throw error;
        }
    };

    getUserLocations = async (userId: string) => {
        try {
            const db = getDb(this.fastify);
            const result: QueryResult = await db.query(getUserLocationsQuery, [userId]);

            return result.rows;
        } catch (error) {
            console.error('Error fetching user locations:', error);
            throw error;
        }
    };

    getLocationById = async (locationId: string): Promise<Location> => {
        try {
            const db = getDb(this.fastify);
            const result: QueryResult = await db.query(getLocationByIdQuery, [locationId]);

            if(result.rowCount === 0) {
                throw new Error(`Location ${locationId} not found`);
            }

            return result.rows[0];
        } catch (error) {
            console.error('Error fetching location:', error);
            throw error;
        }
    };

    deleteLocation = async (locationId: string) => {
        try {
            const db = getDb(this.fastify);
            
            // First delete the user_locations record
            await db.query(deleteUserLocationQuery, [locationId]);
            
            // Then delete the location
            const result: QueryResult = await db.query(deleteLocationQuery, [locationId]);

            if(result.rowCount === 0) {
                throw new Error(`Location ${locationId} not found`);
            }

            return result.rows[0];
        } catch (error) {
            console.error('Error deleting location:', error);
            throw error;
        }
    };

    setDefaultLocation = async (userId: string, locationId: string) => {
        try {
            const db = getDb(this.fastify);
            
            // remove the default flag from all other locations for this user
            await db.query(removeDefaultFlagQuery, [userId]);
            
            // set the default flag for the specified location
            const result: QueryResult = await db.query(setDefaultLocationQuery, [userId, locationId]);

            if(result.rowCount === 0) {
                throw new Error(`User location not found for user ${userId} and location ${locationId}`);
            }

            return result.rows[0];
        } catch (error) {
            console.error('Error setting default location:', error);
            throw error;
        }
    };
}
