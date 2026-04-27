<script setup lang="ts">
import { updateUserPreferences } from '@/clients/user';
import { useUserStore } from '@/stores/user';
import { ref } from 'vue'
import { useDebounceFn } from '@vueuse/core';

const userStore = useUserStore();
const isCelsius = ref(userStore.user?.is_celsius)

const handleSubmit = async (e: Event) => {
    e.preventDefault()
    try {
        await updateUserPreferences(userStore.user?.user_id!, isCelsius.value!, userStore.token);
        await userStore.getUserData(userStore.user?.email!, userStore.token);
        alert('Settings saved successfully!')
    } catch (error) {
        console.error('Error saving settings:', error)
        alert('Failed to save settings')
    }
}

const debouncedHandleSubmit = useDebounceFn(handleSubmit, 500);

</script>

<template>
    <div class="settings">
        <h1>Settings</h1>
        <form @submit.prevent="debouncedHandleSubmit">
            <fieldset>
                <legend>Temperature Unit</legend>
                <div class="radio-group">
                    <div>
                        <input id="celsius" v-model="isCelsius" type="radio" :value="true" name="temperature" />
                        <label for="celsius">Celsius</label>
                    </div>
                    <div>
                        <input id="fahrenheit" v-model="isCelsius" type="radio" :value="false" name="temperature" />
                        <label for="fahrenheit">Fahrenheit</label>
                    </div>
                </div>
            </fieldset>
            <button type="submit">Save Settings</button>
        </form>
    </div>
</template>

<style scoped>
.settings {
    padding: 2rem;
}

h1 {
    margin-bottom: 2rem;
}

form {
    max-width: 400px;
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

.radio-group {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 1rem;
}

.radio-group div {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

input[type="radio"] {
    cursor: pointer;
}

label {
    cursor: pointer;
}

input[type="text"] {
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    width: 100%;
}

button {
    padding: 0.5rem 1rem;
    background-color: #333;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

button:hover {
    background-color: #555;
}

@media (min-width: 1024px) {
    .settings {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }
}
</style>
