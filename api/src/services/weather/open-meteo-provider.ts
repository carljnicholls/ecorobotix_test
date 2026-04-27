import { VariablesWithTime } from "@openmeteo/sdk/variables-with-time";
import { Location } from "../../types/location";
import { DailyWeather, HourlyWeather, WeatherData } from "./i-weather-data";
import { WeatherProvider } from "./i-weather-provider";
import { fetchWeatherApi } from "openmeteo";

export interface WeatherApiResponse {
    utcOffsetSeconds: () => number;
    timezone: () => string;
    timezoneAbbreviation: () => string;
    latitude: () => number;
    longitude: () => number;
    current: () => {
        time: () => number;
        variables: (index: number) => {
            value: () => number;
        };
    };
    hourly: () => {
        time: () => number;
        timeEnd: () => number;
        interval: () => number;
        variables: (index: number) => {
            valuesArray: () => number[];
        };
    };
    daily: () => {
        time: () => number;
        timeEnd: () => number;
        interval: () => number;
        variables: (index: number) => {
            valuesArray: () => number[];
        };
    };
}

export interface WeatherApiResponses {
    [index: number]: WeatherApiResponse;
}

export class OpenMeteoProvider implements WeatherProvider {
    async getWeather(
        location: Location,
        units: "metric" | "imperial" = "metric",
    ): Promise<WeatherData> {
        const params = {
            latitude: [location.latitude],
            longitude: [location.longitude],
            current:
                "temperature_2m,weather_code,wind_speed_10m,wind_direction_10m",
            hourly: "temperature_2m,precipitation",
            daily: "weather_code,temperature_2m_max,temperature_2m_min",
        };
        const url = "https://api.open-meteo.com/v1/forecast";
        const responses = await fetchWeatherApi(url, params);
        // console.log('weather', responses);

        // Process first location
        const response = responses[0];
        // Attributes for timezone and location
        const utcOffsetSeconds = response.utcOffsetSeconds();
        const timezone = response.timezone();
        const timezoneAbbreviation = response.timezoneAbbreviation();
        const latitude = response.latitude();
        const longitude = response.longitude();

        // Note: The order of weather variables in the URL query and the indices below need to match!
        return {
            current: this.getCurrentWeather(
                response.current()!,
                utcOffsetSeconds,
            ),
            hourly: this.getHourlyWeather(response.hourly()!, utcOffsetSeconds),
            daily: this.geDailyWeather(response.daily()!, utcOffsetSeconds),
        };
    }

    private range = (start: number, stop: number, step: number) =>
        Array.from(
            { length: (stop - start) / step },
            (_, i) => start + i * step,
        );

    private geDailyWeather(
        daily: VariablesWithTime,
        utcOffsetSeconds: number,
    ): DailyWeather {
        return {
            time: this.range(
                Number(daily.time()),
                Number(daily.timeEnd()),
                daily.interval(),
            ).map((t) => new Date((t + utcOffsetSeconds) * 1000)),
            weatherCode: Array.from(daily.variables(0)!.valuesArray()!),
            temperatureMax: Array.from(daily.variables(1)!.valuesArray()!),
            temperatureMin: Array.from(daily.variables(2)!.valuesArray()!),
        };
    }

    private getHourlyWeather(
        hourly: VariablesWithTime,
        utcOffsetSeconds: number,
    ): HourlyWeather {
        return {
            time: this.range(
                Number(hourly.time()),
                Number(hourly.timeEnd()),
                hourly.interval(),
            ).map((t) => new Date((t + utcOffsetSeconds) * 1000)),
            temperature: Array.from(hourly.variables(0)!.valuesArray()!), // `.valuesArray()` get an array of floats
            precipitation: Array.from(hourly.variables(1)!.valuesArray()!),
        };
    }

    private getCurrentWeather(
        current: VariablesWithTime,
        utcOffsetSeconds: number,
    ) {
        return {
            time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
            temperature: current.variables(0)!.value(), // Current is only 1 value, therefore `.value()`
            weatherCode: current.variables(1)!.value(),
            windSpeed: current.variables(2)!.value(),
            windDirection: current.variables(3)!.value(),
        };
    }
}
