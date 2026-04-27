
## Architecture  
The application is comprised of: 
1. Postgres DB for user and location data 
1. Redis Cache for external data (forecasts of a location)
1. Fastify NodeJS API 
1. Vue Client application 

## Set up
1. copy root `./.env.example` to `./.env` 
    
    ``` cp ./.env.example ./.env```
1. run `docker compose up --build`
    1. this will bring up all containers
1. Initialise database schema from `./database/migrations/sql/001_init.sql`
1. Create yourself a user with user-details record
    1. The password is a SHA256 hash of `$email$password`. Hashes can be generated [here](https://tools.keycdn.com/sha256-online-generator)
    1. ```sql 
        BEGIN; 

        WITH new_user AS (
            INSERT INTO users (username, email, "password")
            VALUES ('terry', 'terry@gmail.com', 'd0b0b89bfe73e4dc79471a7e225a5b91cc2c7e41537a256c92db336d9f29fbbe')
            RETURNING user_id
        )
        INSERT INTO user_preferences (user_id)
        SELECT user_id FROM new_user;
        
        COMMIT;
        ```
1. in the browser navigate to [http://localhost:5173/](http://localhost:5173/)
    1. login
    1. navigate to locations
    1. add a location 
        1. set it to default if wanted 
        2. use view button to navigate to the current and daily forecast for given location 
        1. remove location if needed 
    1. navigate to home to be greeted with default location forecast for current and daily 
    1. navigate to settings in the header
        1. change between celsius and fahrenheit
        1. observe changes on home dashboard  

## Trade Off's 
1. basic user auth was included (signin/sign out but not sign up)
    1. setting up a 3rd party auth would be more work and may require routing. 
    1. users must be created manually. SQL in [Setup](#set-up) 
1. API layer will only have one service, but could be extracted to microservices 
1. CSS and styling is very basic but functional 
    1. not consistent in the use of tailwind theming 
1. user experience when onboarding during first login before setting a default location is horrible. 
    1. Should add a onboarding flow, create a location, set it as default etc
    1. could show add location on home as well for this circumstance 
1. lack of iconography 
1. basic docker compose environment to run
    1. no advanced routing 
    1. develop API and CLIENT locally outside of container 
    1. OCI images are versatile 


## Improvements 

1. separate API design into microservices 
    1. location
    1. authorization - use full featured auth application like keycloak, auth0, Cerbos etc
    1. users 
1. Postgres could be switched with [postGis](https://postgis.net/) for native geospatial features
1. further weather providers 
1. further customisability via user preferences
    1. choose provider 
    1. define granularity reported 
    1. notifications 
1. user location data usage when 
1. more input options for locations
    1. map & pin 
    1. name search
1. Better more effective test coverage 
1. scraping and storage of previous weather at lower granularity would seasonal/year comparisons without external service provider costs  
1. Add/finish container to manage schema migration 
1. logging, observability and metrics - Open Telemetry, Datadog etc
1. testing 
    1. better unit tests for business logic - they are cheap to run and can be plentiful
    1. expand Bruno endpoint testing with automation
        1. get a test runner for it 
    1. client E2E tests for requirement coverage but not to many due to speed and resources to run such large test scopes 

-----
## Demo 
** ![Demo Video @ ./ecorobotix-test.mp4](./docs/ecorobotix-test.mp4) ** 

![](./docs/ecorobotix-test.gif)

# Screenshots 
![desktop-home](./docs/desktop-home.png)
![desktop-locations](./docs/desktop-locations.png)
![desktop-settings](./docs/desktop-settings.png)

-----

### Get default weather high level sequence diagram 
``` mermaid expected flow
sequenceDiagram
    actor User
    participant Client
    participant API
    participant API as API
    participant Redis as Redis Cache (10 min)
    participant WeatherService as External Weather Service

    User->>Client: Login
    Client->>API: Authenticate user
    API-->>Client: Login success

    Client->>API: Get user details
    API-->>Client: Return user details

    Client-->>User: Redirect to Home

    Client->>API: Use default location from user details <br> Request weather forecast for location

    API->>Redis: Check weather data for location

    alt Weather data exists in cache
        Redis-->>API: Return cached weather data
        API-->>Client: Return weather forecast
    else Weather data not in cache
        Redis-->>API: Cache miss
        API->>WeatherService: Request weather forecast
        WeatherService-->>API: Return weather data
        API->>Redis: Store weather data (10 min TTL)
        API-->>Client: Return weather forecast
    end

    Client-->>User: Display weather forecast
```


## Data Storage 
- Locations Data: quick easy lat long store 
    - could use postGIS for full geomoety feature set 
        - not needed now 

### Early draft of DB design 
```mermaid
erDiagram

    USERS {
        UUID user_id PK
        VARCHAR username UK
        VARCHAR email UK
        VARCHAR password
    }

    LOCATIONS {
        UUID location_id PK
        VARCHAR name
        DECIMAL latitude
        DECIMAL longitude
    }

    USER_PREFERENCES {
        UUID user_id PK, FK
        BOOLEAN is_celsius
    }

    USER_LOCATIONS {
        UUID user_id PK, FK
        UUID location_id PK, FK
        BOOLEAN is_default
    }

    AUDIT_LOGS {
        UUID audit_log_id PK
        VARCHAR entity_id
        VARCHAR entity_type
        VARCHAR action_type
        UUID created_by_id FK
        TIMESTAMP created_at
        UUID updated_by_id FK
        TIMESTAMP updated_at
        VARCHAR ip_address
        TEXT user_agent
        VARCHAR request_method
    }

    USERS ||--|| USER_PREFERENCES : has

    USERS ||--o{ USER_LOCATIONS : saves
    LOCATIONS ||--o{ USER_LOCATIONS : belongs_to

    USERS ||--o{ AUDIT_LOGS : created_by
    USERS ||--o{ AUDIT_LOGS : updated_by
    USER_LOCATIONS ||--o{ AUDIT_LOGS : created_by
    USER_LOCATIONS ||--o{ AUDIT_LOGS : updated_by
    LOCATIONS ||--o{ AUDIT_LOGS : created_by
    LOCATIONS ||--o{ AUDIT_LOGS : updated_by
```

## Weather fetching behaviour 

### Design Pattern Summary

This implementation combines:

1. Factory Pattern
    Responsible for selecting and creating the correct provider implementation.
    uses `WeatherProviderConfig` to know what options are necessary for initialization and to handle constructor variables like api keys
    Allows for Forecast Provider Agnosticism. API billing may be expensive, user choice or specific features like granularity may be required for user groups etc.
1. Strategy Pattern
    Responsible for allowing multiple interchangeable weather provider implementations behind a shared contract.
    `WeatherProvider` creates this contract 
1. Adapter Pattern and Data Normalization
    Each provider adapts third-party API responses into the internal `WeatherData` structure. This potentially allows many strategy implementations to be consumed by the same code without changes. This could be expanded with the decorator pattern if we need to know the source of the data or change behaviour later on. 


```mermaid 
classDiagram

    class WeatherProvider {
        <<interface>>
        +getWeather(location: Location, units?: "metric" | "imperial") Promise~WeatherData~
    }

    class WeatherProviderConfig {
        <<type>>
        provider
        apiKey
        subscriptionKey
        locationId
    }

    class OpenMeteoProvider {
        +getWeather(location: Location, units?: "metric" | "imperial") Promise~WeatherData~
        -mapWeatherCode(code: number) string
    }

    class OpenWeatherMapProvider {
        +getWeather(location: Location, units?: "metric" | "imperial") Promise~WeatherData~
    }

    class WeatherFactory {
        +weatherProviderFactory(config: WeatherProviderConfig) WeatherProvider
    }

    class Location {
        +latitude: number
        +longitude: number
    }

    class WeatherData {
        +current
        +hourly
        +daily
    }

    class OpenMeteoAPI {
        <<external>>
        +fetchWeatherApi(url, params)
    }

    WeatherProvider <|.. OpenMeteoProvider
    WeatherProvider <|.. OpenWeatherMapProvider

    WeatherFactory --> WeatherProvider : returns
    WeatherFactory --> OpenMeteoProvider : creates
    WeatherFactory --> OpenWeatherMapProvider : creates

    OpenMeteoProvider --> Location : uses
    OpenMeteoProvider --> WeatherData : returns
    OpenMeteoProvider --> OpenMeteoAPI : calls

    OpenWeatherMapProvider --> Location : uses
    OpenWeatherMapProvider --> WeatherData : returns
```
