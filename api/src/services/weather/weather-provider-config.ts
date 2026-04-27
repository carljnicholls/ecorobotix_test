// Union type for provider-specific configuration
export type WeatherProviderConfig =
    | { provider: "openmeteomap" }
    | { provider: "openweathermap"; apiKey: string }
    | { provider: "weatherapi"; apiKey: string }
    | { provider: "accuweather"; subscriptionKey: string; locationId: string };
