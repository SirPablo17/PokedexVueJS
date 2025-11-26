<script setup>
defineProps({ isOpen: Boolean, pokemon: Object });
</script>

<template>
  <div v-if="isOpen" class="modal-overlay" @click="$emit('close')">
    <div class="modal-content" @click.stop>
      <div v-if="pokemon">
        <h2>{{ pokemon.name }}</h2>
        <img :src="pokemon.image" :alt="pokemon.name" width="150" />
        <p><strong>Tipos:</strong> {{ pokemon.types }}</p>
        <p><strong>Altura:</strong> {{ pokemon.height / 10 }} m</p>
        <p><strong>Peso:</strong> {{ pokemon.weight / 10 }} kg</p>
      </div>
      <button @click="$emit('close')">Fechar</button>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.6); display: flex;
  justify-content: center; align-items: center;
}
.modal-content {
  background: white; padding: 2rem; border-radius: 10px;
  text-align: center; text-transform: capitalize; min-width: 300px;
}
</style>