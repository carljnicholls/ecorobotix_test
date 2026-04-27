import { Location } from "../../types/location";
import { WeatherData } from "./i-weather-data";

export interface WeatherProvider {
    getWeather(
        location: Location,
        units?: "metric" | "imperial",
    ): Promise<WeatherData>;
}
