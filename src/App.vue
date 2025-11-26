<script setup>
import { ref, onMounted } from 'vue';
import PokeApiService from './services/PokeApiService.js';
import { Pokemon } from './models/Pokemon';
import PokemonCard from './components/PokemonCard.vue';
import PokemonModal from './components/PokemonModal.vue';

const pokemons = ref([]);
const loading = ref(false);
const offset = ref(0);
const limit = 20;
const showModal = ref(false);
const selectedPokemon = ref(null);

const loadPokemons = async () => {
  loading.value = true;
  try {
    const data = await PokeApiService.getPokemons(limit, offset.value);
    pokemons.value = data.results.map(p => new Pokemon(p));
  } catch (error) {
    alert('Erro ao carregar pokémons');
  } finally {
    loading.value = false;
  }
};

const next = () => { offset.value += limit; loadPokemons(); };
const prev = () => { if (offset.value > 0) { offset.value -= limit; loadPokemons(); }};

const openDetails = async (pokemonBase) => {
  const details = await PokeApiService.getPokemonDetails(pokemonBase.url);
  selectedPokemon.value = new Pokemon(pokemonBase, details);
  showModal.value = true;
};

onMounted(() => { loadPokemons(); });
</script>

<template>
  <div class="container">
    <h1>Pokédex Vue.js</h1>
    <div class="grid">
      <PokemonCard 
        v-for="poke in pokemons" :key="poke.name" 
        :pokemon="poke" @open-details="openDetails"
      />
    </div>
    <div class="pagination">
      <button @click="prev" :disabled="offset === 0">Anterior</button>
      <span>Página: {{ (offset / limit) + 1 }}</span>
      <button @click="next">Próximo</button>
    </div>
    <PokemonModal :isOpen="showModal" :pokemon="selectedPokemon" @close="showModal = false"/>
  </div>
</template>

<style>
.container { max-width: 900px; margin: 0 auto; padding: 20px; font-family: sans-serif; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 1rem; }
.pagination { display: flex; justify-content: center; gap: 1rem; margin-top: 2rem; align-items: center; }
button { padding: 10px 20px; cursor: pointer; background: #ffcb05; border: none; border-radius: 5px; font-weight: bold; color: #3b4cca; }
button:disabled { opacity: 0.5; cursor: not-allowed; }
h1 { text-align: center; color: #3b4cca; margin-bottom: 30px; }
</style>