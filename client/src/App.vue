<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useUserStore } from './stores/user';
import { useLocationStore } from './stores/location';

const userStore = useUserStore();
const locationStore = useLocationStore();

const logout = async () => {
    userStore.logout(); 
    locationStore.clearLocations();
}
</script>

<template>
    <header>
        <nav>
            <span class="navgroup-left">
                <RouterLink to="/">Home</RouterLink>
                <RouterLink to="/locations">Locations</RouterLink>
                <RouterLink to="/settings">Settings</RouterLink>
            </span>
            <span class="navgroup-right">
                <RouterLink v-if="!userStore.isLoggedIn" to="/login">Login</RouterLink>
                <RouterLink v-if="userStore.isLoggedIn" to="/" @click.prevent="logout">Logout</RouterLink>
            </span>
        </nav>
    </header>
    <RouterView />
</template>

<style scoped>
nav {
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background-color: var(--color-background-soft);
}

.navgroup-left {
    display: flex;
    gap: 1rem;
}

.navgroup-right {
    display: flex;
    gap: 1rem;
}

a {
    text-decoration: none;
    color: var(--color-text)
}

a:hover {
    color: var(--color-text-hover)
}

@media (min-width: 1024px) {}
</style>
