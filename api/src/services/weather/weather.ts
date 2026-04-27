import { RedisConnectionPool } from "../../clients/redis-client";
import { Location } from "../../types/location";
import { WeatherProviderConfig } from "./weather-provider-config";
import { weatherProviderFactory } from "./weather-provider-factory";

export const getWeatherForLocation = async (location: Location) => {
    const redisPool = RedisConnectionPool.getInstance();
    const cacheKey = `w:${location.location_id}`;
    console.log("location", location);

    let weather = await getCachedWeather(redisPool, cacheKey);

    // if not in cache, fetch from provider
    if (!weather) {
        weather = await getWeather(location);

        const tenMinutesInSeconds = 600;
        await redisPool.withClient(async (client) => {
            await client.setEx(cacheKey, tenMinutesInSeconds, JSON.stringify(weather));
        });
    } else {
        console.log("Weather data retrieved from cache");
    }
    return weather;
};
const getCachedWeather = async (redisPool: RedisConnectionPool, cacheKey: string) => {
    let weather = await redisPool.withClient(async (client) => {
        const cachedWeather = await client.get(cacheKey);
        return cachedWeather ? JSON.parse(cachedWeather) : null;
    });
    // console.log("weather", weather);
    return weather;
}

const getWeather = async (location: Location) => {
    const openMeteoConfig: WeatherProviderConfig = {
        provider: "openmeteomap",
    };
    const provider = weatherProviderFactory(openMeteoConfig);
    return await provider.getWeather(location);
}

