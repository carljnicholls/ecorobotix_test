<template>
    <div class="locations-list">
        <h2>Your Locations</h2>

        <div v-if="locationStore.isLoading" class="loading">
            Loading locations...
        </div>

        <div v-else-if="locationStore.locations.length === 0" class="empty-state">
            No locations added yet. Add one to get started!
        </div>

        <div v-else>
            <div class="locations-grid">
                <div v-for="location in locationStore.locations" :key="location.location_id" class="location-card">
                    <div class="location-info">
                        <h3>{{ location.name }}</h3>
                        <p class="coordinates">{{ location.latitude }}, {{ location.longitude }}</p>
                    </div>
                    
                    <div class="location-actions">
                        <div class="status-group">
                            <button @click="toggleDefault(location)" :disabled="isTogglingDefault"
                                :class="['toggle-btn', { active: location.is_default }]"
                                :title="location.is_default ? 'This is your default location' : 'Set as default location'">
                                <span class="toggle-label">{{ location.is_default ? 'Default' : 'Set Default' }}</span>
                            </button>
                        </div>

                        <div class="button-group">
                            <button @click="router.push({ path: '/', query: { location_id: location.location_id } })" 
                                class="view-btn">
                                View
                            </button>
                            <button @click="deleteLocationAction(location.location_id)" :disabled="isDeleting"
                                class="delete-btn">
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div v-if="errorMessage" class="message error">
            {{ errorMessage }}
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useLocationStore } from '@/stores/location'
import type { LocationDto } from '../dtos/location.dto'
import { deleteLocation, setDefaultLocation } from '@/clients/location'

const router = useRouter()
const userStore = useUserStore()
const locationStore = useLocationStore()
const isDeleting = ref(false)
const isTogglingDefault = ref(false)
const errorMessage = ref('')

const fetchLocations = async () => {
    try {
        await locationStore.fetchLocations()
    } catch (error) {
        errorMessage.value = (error as Error).message
    }
}

const toggleDefault = async (location: LocationDto) => {
    isTogglingDefault.value = true
    errorMessage.value = ''

    try {
        await setDefaultLocation(userStore.user?.user_id!, location.location_id, userStore.token);
        await locationStore.fetchLocations()

    } catch (error) {
        console.error('Error updating default location:', error)
        errorMessage.value = (error as Error).message
    } finally {
        isTogglingDefault.value = false
    }
}

const deleteLocationAction = async (locationId: string) => {
    if (!confirm('Are you sure you want to delete this location?')) {
        return
    }

    isDeleting.value = true
    errorMessage.value = ''

    try {
        await deleteLocation(userStore.user?.user_id!, locationId, userStore.token);
        await fetchLocations(); 

    } catch (error) {
        console.error('Error deleting location:', error)
        errorMessage.value = (error as Error).message
    } finally {
        isDeleting.value = false
    }
}

onMounted(async () => {
    await fetchLocations()
})
</script>

<style scoped>
.locations-list {
    padding: 1.5rem;
}

h2 {
    margin-bottom: 1.5rem;
    font-size: 1.3rem;
}

.loading,
.empty-state {
    padding: 1.5rem;
    text-align: center;
    color: #666;
    background-color: #f5f5f5;
    border-radius: 4px;
    border: 1px solid #ddd;
}

.location-card {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 1rem;
    margin-bottom: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
    background-color: white;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.location-info h3 {
    margin: 0;
    font-size: 1.1rem;
    color: #333;
}

.coordinates {
    margin: 4px 0 0 0;
    font-size: 0.85rem;
    color: #666;
}

.location-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 1.5rem;
}

.status-group {
    display: flex;
    align-items: center;
}

.button-group {
    display: flex;
    gap: 0.5rem;
    border-left: 1px solid #eee;
    padding-left: 1.5rem;
}

.locations-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 1rem;
    background-color: white;
    border: 1px solid #ddd;
    border-radius: 4px;
    overflow: hidden;
}

.locations-table thead {
    background-color: #f5f5f5;
}

.locations-table th {
    padding: 0.75rem;
    text-align: left;
    font-weight: 600;
    color: #333;
    border-bottom: 1px solid #ddd;
}

.locations-table td {
    padding: 0.75rem;
    border-bottom: 1px solid #ddd;
}

.locations-table tbody tr:last-child td {
    border-bottom: none;
}

.locations-table tbody tr:hover {
    background-color: #f9f9f9;
}

.center {
    text-align: center;
}

.view-btn,
.delete-btn,
.toggle-btn {
    padding: 0.5rem 1rem;
    margin: 0.25rem;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.875rem;
    font-weight: 500;
    transition: all 0.2s ease;
}

.view-btn {
    background-color: #667eea;
    color: white;
}

.view-btn:hover {
    background-color: #5568d3;
}

.delete-btn {
    background-color: #f5576c;
    color: white;
}

.delete-btn:hover {
    background-color: #e63d55;
}

.delete-btn:disabled {
    background-color: #ccc;
    cursor: not-allowed;
}

.toggle-btn {
    background-color: #f5f5f5;
    color: #666;
    border: 1px solid #ddd;
}

.toggle-btn.active {
    background-color: #4caf50;
    color: white;
    border-color: #4caf50;
}

.toggle-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.center {
    text-align: center;
}

.badge {
    display: inline-block;
    padding: 0.3rem 0.6rem;
    border-radius: 3px;
    font-size: 0.85rem;
    background-color: #e9ecef;
    color: #495057;
}

.badge.default {
    background-color: #d4edda;
    color: #155724;
}

.delete-btn {
    padding: 0.5rem 1rem;
    background-color: #333;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.9rem;
}

.delete-btn:hover:not(:disabled) {
    background-color: #555;
}

.delete-btn:disabled {
    background-color: #999;
    cursor: not-allowed;
    opacity: 0.7;
}

.toggle-btn {
    padding: 0.4rem 0.8rem;
    background-color: #f0f0f0;
    color: #555;
    border: 1px solid #ddd;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.9rem;
    transition: all 0.2s ease;
}

.toggle-btn:hover:not(:disabled) {
    background-color: #e0e0e0;
    border-color: #999;
}

.toggle-btn.active {
    background-color: #333;
    color: white;
    border-color: #333;
}

.toggle-btn.active:hover:not(:disabled) {
    background-color: #555;
    border-color: #555;
}

.toggle-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.toggle-label {
    font-weight: 500;
}

.message {
    padding: 0.75rem;
    margin-top: 1rem;
    border-radius: 4px;
    font-size: 0.95rem;
}

.message.error {
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
}
</style>
