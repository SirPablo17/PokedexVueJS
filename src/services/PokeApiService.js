const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

export default {
  async getPokemons(limit = 20, offset = 0) {
    const response = await fetch(`${BASE_URL}?limit=${limit}&offset=${offset}`);
    return await response.json();
  },

  async getPokemonDetails(url) {
    const response = await fetch(url);
    return await response.json();
  }
};