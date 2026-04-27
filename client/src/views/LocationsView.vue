<script setup lang="ts">
import AddLocationForm from '@/components/AddLocationForm.vue'
import LocationsList from '@/components/LocationsList.vue'
</script>


<template>
    <div class="location">
        <LocationsList />
        <AddLocationForm />
    </div>
</template>

<style>
@media (min-width: 1024px) {
    .about {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }
}
</style>
