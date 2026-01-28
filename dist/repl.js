import { createInterface } from "node:readline";
import { getCommands } from "./commands.js";
export function cleanInput(input) {
    const trimmedLower = input.trim().toLowerCase();
    if (trimmedLower === "") {
        return [];
    }
    return trimmedLower.split(/\s+/);
}
export function startREPL() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    });
    const commands = getCommands();
    rl.prompt();
    rl.on("line", (input) => {
        const cleanedInput = cleanInput(input);
        if (cleanedInput.length === 0) {
            rl.prompt();
        }
        else {
            rl.prompt();
            const command = cleanedInput[0];
            if (command in commands) {
                try {
                    commands[command].callback(commands);
                    rl.prompt();
                }
                catch (error) {
                    console.error(error);
                }
            }
            else {
                console.log("Unknown command");
                rl.prompt();
            }
        }
    });
}
