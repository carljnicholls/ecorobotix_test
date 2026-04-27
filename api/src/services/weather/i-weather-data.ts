
export interface WeatherData {
    current: CurrentWeather;
    hourly: HourlyWeather;
    daily: DailyWeather;
}

export interface CurrentWeather {
    time: Date;
    temperature: number;
    weatherCode: number;
    windSpeed: number;
    windDirection: number;
}

export interface HourlyWeather {
    time: Date[];
    temperature: number[];
    precipitation: number[];
}

export interface DailyWeather {
    time: Date[];
    weatherCode: number[];
    temperatureMax: number[];
    temperatureMin: number[];
}
