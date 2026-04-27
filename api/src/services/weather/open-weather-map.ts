import { Location } from "../../types/location";
import { WeatherData } from "./i-weather-data";
import { WeatherProvider } from "./i-weather-provider";

export class OpenWeatherMapProvider implements WeatherProvider {
    private apiKey: string;

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    async getWeather(
        location: Location,
        units: "metric" | "imperial" = "metric",
    ): Promise<WeatherData> {
        console.log(
            `Fetching from OpenWeatherMap for ${location} with units ${units}`,
        );
        return {

        } as WeatherData;
    }
}
