import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMapForward, commandMapBack } from "./command_map.js";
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
    }
  }
}