import type { State } from "./state";

export async function commandPokedex(state: State, ...args: string[]) {
  if (Object.keys(state.pokeDex).length === 0) {
    console.log("Your pokedex is empty");
    return;
  }

  console.log("Your pokedex:");
  for (const pokemon of Object.keys(state.pokeDex)) {
    console.log(`  - ${pokemon}`);
  }
}