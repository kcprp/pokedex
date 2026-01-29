import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const trimmedLower = input.trim().toLowerCase();
  if (trimmedLower === "") {
    return [];
  }
  return trimmedLower.split(/\s+/);
}

export function startREPL(state: State) {
  const { rl, commands } = state 

  rl.prompt()

  rl.on("line", (input: string) => {
    const cleanedInput = cleanInput(input);

    if (cleanedInput.length === 0) {
      rl.prompt();
      return;
    }

    rl.prompt();

    const command = cleanedInput[0];

    if (!(command in commands)) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
      commands[command].callback(state);
      rl.prompt();
    } catch (error) {
      console.error(error);
    }
  });
}