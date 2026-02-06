import type { State } from "./state";

export async function commandInspect(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("you must provide a pokemon name");
  }

  const name = args[0];
  const pokemon = state.pokeDex[name];
  if (!pokemon) {
    console.log("you have not caught that pokemon");
    return
  }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);

  // Stats
  console.log("Stats:");
  for (const stat of pokemon.stats) {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  }

  // Types
  // const types = pokemon.types.map(t => t.type.name).join(", ");
  console.log(`Types:`);
  for (const t of pokemon.types) {
    console.log(`  - ${t.type.name}`)
  }
}