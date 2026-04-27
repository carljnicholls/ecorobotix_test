import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { authorizeUser } from '@/clients/auth'
import { getUserData as fetchUserData } from '@/clients/user'

interface User {
    user_id?: string
    username?: string
    email?: string
    first_name?: string
    last_name?: string
    is_celsius: boolean
}

export const useUserStore = defineStore('user', () => {
    const user = ref<User | null>(null)
    const token = ref<string>('')
    const isLoggedIn = computed(() => token.value.length > 0)
    loadFromStorage()

    async function login(email: string, password: string) {
        try {
            const data = await authorizeUser(email, password)

            if (data.user) {
                user.value = data.user
                localStorage.setItem('user', JSON.stringify(data.user))
            }
            if (data.token) {
                token.value = data.token

                localStorage.setItem('authToken', data.token)
            }

            await getUserData(email, token.value);

        } catch (error) {
            console.error('Failed to fetch user:', error)
            user.value = null
            token.value = ''
            throw error
        }
    }

    function logout() {
        user.value = null
        token.value = ''
        localStorage.removeItem('user')
        localStorage.removeItem('authToken')
    }

    function loadFromStorage() {
        const json = localStorage.getItem('user')
        if (json) {
            const userObj = JSON.parse(json) as User
            if (userObj) {
                user.value = userObj
            }
        }

        const savedToken = localStorage.getItem('authToken')
        if (savedToken) {
            token.value = savedToken
        }
    }

    async function getUserData(email: string, token: string) {
        const userData = await fetchUserData(email, token)

        if (userData.user) {
            user.value = userData.user
            localStorage.setItem('user', JSON.stringify(userData.user))
        }
    }

    return { user, token, isLoggedIn, login, logout, getUserData }
})
