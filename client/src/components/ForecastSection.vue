<script setup lang="ts">
import { type PropType } from 'vue';

type ForecastType = 'hourly' | 'daily';

interface HourlyForecast {
    time: string;
    temperature: string;
    precipitation: string;
}

interface DailyForecast {
    time: string;
    weatherCode: string;
    temperatureMax: string;
    temperatureMin: string;
}

type ForecastItem = HourlyForecast | DailyForecast;

defineProps({
    title: {
        type: String,
        required: true
    },
    items: {
        type: Array as PropType<ForecastItem[]>,
        required: true,
        default: () => []
    },
    type: {
        type: String as PropType<ForecastType>,
        required: true,
        validator: (value: string) => ['hourly', 'daily'].includes(value)
    }
});

const isHourly = (item: ForecastItem): item is HourlyForecast => {
    return 'precipitation' in item;
};

const isDaily = (item: ForecastItem): item is DailyForecast => {
    return 'temperatureMax' in item;
};
</script>

<template>
    <div class="forecast-section">
        <h3>{{ title }}</h3>
        <div class="scroll-container">
            <div v-for="(item, index) in items" :key="index" class="forecast-card">
                <p class="card-time">{{ item.time }}</p>
                
                <template v-if="isHourly(item)">
                    <p class="card-value">{{ item.temperature }}</p>
                    <p class="card-value">{{ parseFloat(item.precipitation).toFixed(2) }} mm</p>
                </template>
                
                <template v-else-if="isDaily(item)">
                    <p class="card-value">{{ item.weatherCode }}</p>
                    <p class="card-label">Max: {{ item.temperatureMax }}</p>
                    <p class="card-label">Min: {{ item.temperatureMin }}</p>
                </template>
            </div>
        </div>
    </div>
</template>

<style scoped>
h3 {
    margin: 0 0 15px 0;
    color: #555;
    font-size: 1.1rem;
}

.forecast-section {
    background-color: rgba(255, 255, 255, 0.95);
    border-radius: 10px;
    padding: 15px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.forecast-section h3 {
    flex-shrink: 0;
}

.scroll-container {
    flex: 1;
    display: flex;
    gap: 12px;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 10px 0;
    padding-right: 10px;
}

.scroll-container::-webkit-scrollbar {
    height: 6px;
}

.scroll-container::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 10px;
}

.scroll-container::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 10px;
}

.scroll-container::-webkit-scrollbar-thumb:hover {
    background: #555;
}

.forecast-card {
    flex-shrink: 0;
    min-width: 120px;
    background: linear-gradient(135deg, #000000 0%, #3f3d41 100%);
    color: white;
    padding: 15px;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    transition: transform 0.2s ease;
}

.forecast-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.card-time {
    font-weight: 600;
    font-size: 0.9rem;
    margin: 0 0 10px 0;
    opacity: 0.9;
}

.card-value {
    font-weight: 600;
    font-size: 1rem;
    margin: 5px 0;
    color: #fff;
}

.card-label {
    font-size: 0.85rem;
    margin: 5px 0 0 0;
    opacity: 0.85;
}
</style>
