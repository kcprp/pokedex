import type { State } from "./state";

export async function commandExplore(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please specify a location name.");
    return;
  }
  const locationName = args[0];
  
  try {
    const location = await state.pokeAPI.fetchLocation(locationName);
    
    console.log(`Exploring ${locationName}`);
    
    if (location.pokemon_encounters.length === 0) {
      console.log("No Pokemon found in this area.");
    } else {
      const pokemonNames = location.pokemon_encounters.map(
        encounter => encounter.pokemon.name
      );

      const uniquePokemonNames = [...new Set(pokemonNames)].sort();
      
      console.log("Found Pokemon:")
      for (const pokemonName of uniquePokemonNames) {
        console.log(` - ${pokemonName}`);
      }
    }
  } catch (error) {
    if (error instanceof Error && error.message.includes("404")) {
      console.log(`Location '${locationName}' not found.`);
      console.log("Use the 'map' command to see available location-area names.");
    } else {
      throw error;
    }
  }
}