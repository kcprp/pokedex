import { createInterface } from "node:readline";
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
    rl.prompt();
    rl.on("line", (input) => {
        const cleanedInput = cleanInput(input);
        if (cleanedInput.length === 0) {
            rl.prompt();
        }
        else {
            console.log("Your command was:", cleanedInput[0]);
            rl.prompt();
        }
    });
}
