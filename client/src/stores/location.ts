import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useUserStore } from './user'
import { fetchUserLocations } from '@/clients/location'

interface Location {
    location_id: string
    name: string
    latitude: number
    longitude: number
    country: string
    is_default: boolean
    is_favorite: boolean
    added_at: string
}

export const useLocationStore = defineStore('location', () => {
    const locations = ref<Location[]>([])
    const isLoading = ref(false)
    const error = ref('')
    const userStore = useUserStore()

    const getDefault = computed(() => {
        return locations.value.find(location => location.is_default)
    })

    const getLocationById = (id: string) => {
        return locations.value.find(location => location.location_id === id)
    }

    const fetchLocations = async () => {
        if (!userStore.user?.user_id || !userStore.token) {
            error.value = 'User not authenticated'
            return
        }

        isLoading.value = true
        error.value = ''

        try {
            const data = await fetchUserLocations(userStore.user.user_id, userStore.token);
            locations.value = data.data.locations
        } catch (err) {
            console.error('Error fetching locations:', err)
            error.value = (err as Error).message
            throw err
        } finally {
            isLoading.value = false
        }
    }
    
    const clearLocations = () => {
        locations.value = []
    }

    return { locations, isLoading, error, fetchLocations, getDefault, getLocationById, clearLocations }
})
