const User = require("../model/user.model"); 

const POKE_API_BASE_URL = "https://pokeapi.co/api/v2/pokemon";
const MAX_POKEMON_ID = 1020;

class PokemonApiError extends Error {
  constructor(status) {
    super(`PokéAPI request failed with status ${status}`);
    this.name = "PokemonApiError";
  }
}

class NoAvailablePokemonError extends Error {
  constructor() {
    super("No unowned Pokémon with a back shiny sprite is available");
    this.name = "NoAvailablePokemonError";
  }
}

const getUserPokemons = async (userId) => {
  const user = await User.findById(userId).select("myPokemons").lean();
  return user ? user.myPokemons : [];
};

const fetchPokemonById = async (id) => {
  const response = await fetch(`${POKE_API_BASE_URL}/${id}`);
  if (!response.ok) throw new PokemonApiError(response.status);
  return response.json();
};

const catchPokemon = async (userId, pokemon) => {
  const entry = {
    id: pokemon.id,
    name: pokemon.name,
    sprite: pokemon.sprites.back_shiny,
  };
  const result = await User.updateOne(
    { _id: userId, "myPokemons.id": { $ne: entry.id } },
    { $push: { myPokemons: entry } },
  );
  return result.modifiedCount === 1;
};


const fetchRandomUnownedPokemon = async (myPokemons = []) => {
  const ownedIds = new Set(
    myPokemons.map(getPokemonId).filter((id) => id !== null),
  );
  const availableIds = Array.from(
    { length: MAX_POKEMON_ID },
    (_, index) => index + 1,
  ).filter((id) => !ownedIds.has(id));

  while (availableIds.length > 0) {
    const randomIndex = Math.floor(Math.random() * availableIds.length);
    const [id] = availableIds.splice(randomIndex, 1);
    const response = await fetch(`${POKE_API_BASE_URL}/${id}`);

    if (!response.ok) {
      throw new PokemonApiError(response.status);
    }

    const pokemon = await response.json();
    const pokemonId = getPokemonId(pokemon);

    if (ownedIds.has(pokemonId) || !pokemon?.sprites?.back_shiny) {
      continue;
    }

    return pokemon;
  }

  throw new NoAvailablePokemonError();
}

module.exports = {
  getUserPokemons,
  fetchRandomUnownedPokemon,
  fetchPokemonById,
  catchPokemon,
  NoAvailablePokemonError,
  PokemonApiError,
};