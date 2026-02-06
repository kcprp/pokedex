import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMapForward, commandMapBack } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp
    },
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit
    },
    map: {
      name: "map",
      description: "Displays the next 20 locations from the Pokemon world",
      callback: commandMapForward
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 locations from the Pokemon world",
      callback: commandMapBack
    },
    explore: {
      name: "explore <location_name>",
      description: "Displays a list of pokemons in the requested area.",
      callback: commandExplore
    },
    catch: {
      name: "catch <pokemon_name>",
      description: "Attempts to catch a pokemon",
      callback: commandCatch
    },
    inspect: {
      name: "inspect <pokemon_name>",
      description: "Inspects statistics of caught pokemons",
      callback: commandInspect
    },
    pokedex: {
      name: "pokedex",
      description: "Displays the list of caught pokemon",
      callback: commandPokedex
    }
  }
}