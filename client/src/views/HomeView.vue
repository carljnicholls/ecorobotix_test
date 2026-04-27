<script setup lang="ts">
import WeatherViewer from '@/components/WeatherViewer.vue';
import { useLocationStore } from '@/stores/location';
import { useUserStore } from '@/stores/user';
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const store = useLocationStore();

onMounted(async () => {
    const userStore = useUserStore();
    if(userStore.isLoggedIn)
        await store.fetchLocations();
});

const selectedLocation = computed(() => {
    const locationIdFromQuery = route.query.location_id as string;
    
    if (locationIdFromQuery) {
        const location = store.getLocationById(locationIdFromQuery);
        return location || store.getDefault;
    }
    
    return store.getDefault;
});
</script>

<template>
    <main>
        <WeatherViewer :location="selectedLocation" />
    </main>
</template>
