<script lang="ts">
import { defineComponent, type PropType, ref, watch, onMounted } from 'vue';
import type { LocationDto } from '../dtos/location.dto'
import { useUserStore } from '@/stores/user';
import ForecastSection from './ForecastSection.vue';
import { celsiusToFahrenheit } from '@/services/temprature';
import { getWeatherCode, getWindDirection } from '@/services/weather';
import { fetchWeatherForLocation } from '@/clients/location';

export default defineComponent({
    name: 'WeatherComponent',
    components: { ForecastSection },
    props: {
        location: {
            type: Object as PropType<LocationDto | null | undefined>,
            required: false,
            default: null
        }
    },
    setup(props) {
        const userStore = useUserStore();
        const currentWeather = ref<any>(null);
        const formattedHourlyWeather = ref<any[]>([]);
        const formattedDailyWeather = ref<any[]>([]);
        const isLoading = ref(false);
        const errorMessage = ref('');

        const formatTemp = (temp: number | undefined | null) => {
            if (temp === undefined || temp === null) return 'N/A';
            if (userStore.user?.is_celsius) {
                return `${temp.toFixed(2)}°C`;
            }
            return `${celsiusToFahrenheit(temp).toFixed(2)}°F`;
        };

        const getCurrentWeather = (current: any, timeFormatOptions: Intl.DateTimeFormatOptions) => {
            return {
                time: current.time ? new Date(current.time).toLocaleTimeString([], timeFormatOptions) : 'N/A',
                temperature: formatTemp(current.temperature),
                windSpeed: current.windSpeed ? `${current.windSpeed.toFixed(2)} m/s` : 'N/A',
                windDirection: current.windDirection ? getWindDirection(current.windDirection) : 'N/A',
                weatherCode: current.weatherCode ? getWeatherCode(current.weatherCode) : 'N/A',
            };
        }
        const getHourlyWeather = (hourly: any, timeFormatOptions: Intl.DateTimeFormatOptions) => {
            return hourly.time && hourly.time.length > 0
                ? hourly.time.reduce((acc: any[], time: any, originalIndex: number) => {
                    const timeDate = new Date(time);
                    const currentHour = new Date().getHours();

                    if (timeDate.getHours() >= currentHour) {
                        acc.push({
                            time: timeDate.toLocaleTimeString([], timeFormatOptions),
                            temperature: formatTemp(hourly.temperature?.[originalIndex]),
                            precipitation: `${hourly.precipitation?.[originalIndex] ?? 'N/A'} mm`,
                        });
                    }

                    return acc;
                }, [])
                : [];
        }
        const getDailyWeather = (daily: any) => {
            return daily.time && daily.time.length > 0
                ? daily.time.map((time: any, index: number) => ({
                    time: new Date(time).toLocaleDateString(),
                    weatherCode: daily.weatherCode?.[index] ? getWeatherCode(daily.weatherCode[index]) : 'N/A',
                    temperatureMax: formatTemp(daily.temperatureMax?.[index]),
                    temperatureMin: formatTemp(daily.temperatureMin?.[index]),
                }))
                : [];
        }

        const fetchWeather = async () => {
            console.log('Fetching weather for location:', props.location);
            if (!props.location || !props.location.location_id) {
                console.log('No location or location_id provided');
                return;
            }

            isLoading.value = true;
            errorMessage.value = '';

            try {
                const data = await fetchWeatherForLocation(props.location.location_id, userStore.token);

                if (!data.data || !data.data.weather) {
                    throw new Error('Invalid weather data structure from server');
                }

                const { current, hourly, daily } = data.data.weather;

                if (!current || !hourly || !daily) {
                    throw new Error('Missing weather data fields (current, hourly, or daily)');
                }

                const timeFormatOptions: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit' };
                currentWeather.value = getCurrentWeather(current, timeFormatOptions);
                formattedHourlyWeather.value = getHourlyWeather(hourly, timeFormatOptions);
                formattedDailyWeather.value = getDailyWeather(daily);
            } catch (error) {
                console.error('Error fetching weather:', error)
                errorMessage.value = (error as Error).message
            } finally {
                isLoading.value = false
            }
        };

        watch(() => props.location?.location_id, (newLocationId) => {
            if (newLocationId) {
                fetchWeather();
            } else {
                currentWeather.value = null;
                formattedHourlyWeather.value = [];
                formattedDailyWeather.value = [];
                errorMessage.value = '';
            }
        });

        onMounted(() => {
            if (props.location && props.location.location_id) {
                fetchWeather();
            }
        });

        return {
            currentWeather,
            formattedHourlyWeather,
            formattedDailyWeather,
            isLoading,
            errorMessage,
        };
    }
});
</script>

<template>
    <div v-if="!location" class="no-location">
        No location selected
        <router-link to="/locations">View your locations</router-link>
    </div>
    <div v-else-if="currentWeather" class="weather-container">
        <div class="current-section">
            <h2>{{ location?.name.toLocaleUpperCase() ?? '' }}</h2>
            <div class="current-weather">
                <div class="weather-item">
                    <span class="label">Time:</span>
                    <span class="value">{{ currentWeather.time }}</span>
                </div>
                <div class="weather-item">
                    <span class="label">Temperature:</span>
                    <span class="value">{{ currentWeather.temperature }}</span>
                </div>
                <div class="weather-item">
                    <span class="label">Wind Speed:</span>
                    <span class="value">{{ currentWeather.windSpeed }}</span>
                </div>
                <div class="weather-item">
                    <span class="label">Wind Direction:</span>
                    <span class="value">{{ currentWeather.windDirection }}</span>
                </div>
                <div class="weather-item">
                    <span class="label">Weather:</span>
                    <span class="value">{{ currentWeather.weatherCode }}</span>
                </div>
            </div>
        </div>

        <div class="forecast-sections">
            <ForecastSection title="Hourly Weather" :items="formattedHourlyWeather" type="hourly" />
            <ForecastSection title="Daily Weather" :items="formattedDailyWeather" type="daily" />
        </div>
    </div>
    <div v-else-if="isLoading">
        Loading weather data...
    </div>
    <div v-else-if="errorMessage" class="error">
        {{ errorMessage }}
    </div>
</template>

<style scoped>
* {
    box-sizing: border-box;
}

h2 {
    margin: 0 0 20px 0;
    color: #333;
    font-size: 1.5rem;
}

h3 {
    margin: 0 0 15px 0;
    color: #555;
    font-size: 1.1rem;
}

.weather-container {
    width: 100%;
    min-height: calc(100vh - 60px);
    display: flex;
    flex-direction: column;
    padding: 20px;
    overflow: hidden;
}

.current-section {
    flex-shrink: 0;
    background-color: rgba(255, 255, 255, 0.95);
    padding: 1.5rem;
    border-radius: 4px;
    margin-bottom: 20px;
    border: 1px solid #ddd;
}

.current-weather {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 15px;
}

.weather-item {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.label {
    font-size: 0.85rem;
    color: #666;
    text-transform: uppercase;
    font-weight: 600;
}

.value {
    font-size: 1.1rem;
    color: #333;
    font-weight: 500;
}

.forecast-sections {
    flex: 1;
    display: grid;
    grid-template-rows: 1fr 1fr;
    gap: 20px;
    overflow: hidden;
}

.no-location {
    width: 100%;
    height: 100vh;
    flex-direction: column;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.2rem;
}

.error {
    width: 100%;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: white;
    padding: 20px;
    text-align: center;
    font-size: 1.1rem;
}
</style>