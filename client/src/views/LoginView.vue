<script setup lang="ts">
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const userStore = useUserStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const handleSubmit = async () => {
    error.value = ''
    loading.value = true
    
    try {
        await userStore.login(email.value, password.value)

        if (userStore.isLoggedIn) {
            email.value = ''
            password.value = ''
            await router.push('/')
        } else {
            error.value = 'Invalid email or password'
        }
    } catch (err) {
        error.value = 'Login failed. Please try again.'
        console.error('Login error:', err)
    } finally {
        loading.value = false
    }
}
</script>

<template>
    <main>
        <form @submit.prevent="handleSubmit" class="login-form">
            <h1>Login</h1>
            
            <div v-if="error" class="error-message">
                {{ error }}
            </div>
            
            <div class="form-group">
                <label for="email">Email</label>
                <input 
                    type="email" 
                    id="email" 
                    v-model="email" 
                    :disabled="loading"
                    required 
                />
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input 
                    type="password" 
                    id="password" 
                    v-model="password" 
                    :disabled="loading"
                    required 
                />
            </div>
            <button type="submit" :disabled="loading">
                {{ loading ? 'Signing In...' : 'Sign In' }}
            </button>
        </form>
    </main>
</template>

<style scoped>
.login-form {
    max-width: 400px;
    margin: 2rem auto;
    padding: 2rem;
    border: 1px solid var(--color-border);
    border-radius: 8px;
}

.form-group {
    margin-bottom: 1rem;
}

label {
    display: block;
    margin-bottom: 0.5rem;
}

input {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid var(--color-border);
    border-radius: 4px;
}

input:disabled {
    background-color: var(--color-background-soft);
    cursor: not-allowed;
    opacity: 0.6;
}

button {
    width: 100%;
    padding: 0.75rem;
    background-color: var(--color-border);
    color: var(--color-text);
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
    transition: background-color 0.2s;
}

button:hover:not(:disabled) {
    background-color: var(--color-border-hover, var(--color-border));
    opacity: 0.8;
}

button:disabled {
    cursor: not-allowed;
    opacity: 0.6;
}

.error-message {
    color: #ef4444;
    background-color: #fee2e2;
    padding: 0.75rem;
    border-radius: 4px;
    margin-bottom: 1rem;
    border-left: 4px solid #ef4444;
    border-radius: 4px;
    background: transparent;
    color: var(--color-text);
}

button {
    width: 100%;
    padding: 0.75rem;
    background-color: #42b883;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
}

button:hover {
    opacity: 0.9;
}
</style>
