<script setup>
defineProps({ pokemon: Object });
</script>

<template>
  <div class="card" @click="$emit('open-details', pokemon)">
    <h3>{{ pokemon.name }}</h3>
    <button>Ver Detalhes</button>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #ddd; padding: 1rem; margin: 0.5rem;
  cursor: pointer; text-transform: capitalize; border-radius: 8px; text-align: center;
  transition: transform 0.2s;
}
.card:hover { background-color: #f0f0f0; transform: scale(1.02); }
button { margin-top: 10px; cursor: pointer; }
</style>