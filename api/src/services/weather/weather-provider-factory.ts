import { WeatherProvider } from "./i-weather-provider";
import { WeatherProviderConfig } from "./weather-provider-config";
import { OpenWeatherMapProvider } from "./open-weather-map";
import { OpenMeteoProvider } from "./open-meteo-provider";

export const weatherProviderFactory = (
    config: WeatherProviderConfig,
): WeatherProvider => {
    // console.log("factory config", config);
    switch (config.provider) {
        case "openmeteomap":
            return new OpenMeteoProvider();
        case "openweathermap":
            return new OpenWeatherMapProvider(config.apiKey);
        default:
            throw new Error(`Unsupported provider`);
    }
};
