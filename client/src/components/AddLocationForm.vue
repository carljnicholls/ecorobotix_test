<template>
    <div class="add-location-container">
        <form @submit.prevent="submitForm">
            <fieldset>
                <legend>Add Location</legend>
                <div class="form-group">
                    <label for="name">Location Name</label>
                    <input id="name" v-model="name" type="text" placeholder="Enter location name" required :disabled="isLoading" />
                </div>

                <div class="form-group">
                    <label for="latitude">Latitude</label>
                    <input id="latitude" v-model.number="latitude" type="number" step="0.000001"
                        placeholder="e.g., 47.3769" required :disabled="isLoading" />
                </div>

                <div class="form-group">
                    <label for="longitude">Longitude</label>
                    <input id="longitude" v-model.number="longitude" type="number" step="0.000001"
                        placeholder="e.g., 8.5417" required :disabled="isLoading" />
                </div>
            </fieldset>

            <button type="submit" :disabled="isLoading">
                {{ isLoading ? 'Adding...' : 'Add Location' }}
            </button>

            <div v-if="successMessage" class="message success">
                {{ successMessage }}
            </div>
            <div v-if="errorMessage" class="message error">
                {{ errorMessage }}
            </div>
        </form>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'
import { useLocationStore } from '@/stores/location'
import { addLocation } from '@/clients/location'

const userStore = useUserStore()
const name = ref('')
const latitude = ref<number | null>(null)
const longitude = ref<number | null>(null)
const isLoading = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const submitForm = async () => {
    if (name.value && latitude.value !== null && longitude.value !== null) {
        isLoading.value = true
        errorMessage.value = ''
        successMessage.value = ''

        try {
            await addLocation(userStore.user?.user_id!, name.value, latitude.value, longitude.value, userStore.token);
            successMessage.value = 'Location added successfully!'
            resetForm()
            const store = useLocationStore(); 
            await store.fetchLocations()

            // Clear success message after 3 seconds
            setTimeout(() => {
                successMessage.value = ''
            }, 3000)
        } catch (error) {
            console.error('Error adding location:', error)
            errorMessage.value = (error as Error).message
        } finally {
            isLoading.value = false
        }
    }
}

const resetForm = () => {
    name.value = ''
    latitude.value = null
    longitude.value = null
}
</script>

<style scoped>
.add-location-container {
    display: flex;
    justify-content: center;
    padding: 1.5rem;
}

form {
    width: 100%;
    max-width: 500px;
}

fieldset {
    border: 1px solid #ddd;
    border-radius: 4px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
}

legend {
    font-weight: bold;
    padding: 0 0.5rem;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.form-group:last-child {
    margin-bottom: 0;
}

label {
    cursor: pointer;
}

input[type="text"],
input[type="number"] {
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    width: 100%;
}

input[type="text"]:disabled,
input[type="number"]:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
    opacity: 0.6;
}

button {
    padding: 0.5rem 1rem;
    background-color: #333;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

button:hover:not(:disabled) {
    background-color: #555;
}

button:disabled {
    background-color: #999;
    cursor: not-allowed;
    opacity: 0.7;
}

.message {
    padding: 0.75rem;
    margin-top: 1rem;
    border-radius: 4px;
    font-size: 0.95rem;
}

.message.success {
    background-color: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
}

.message.error {
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
}
</style>
