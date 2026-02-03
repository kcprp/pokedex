export function cleanInput(input) {
    const trimmedLower = input.trim().toLowerCase();
    if (trimmedLower === "") {
        return [];
    }
    return trimmedLower.split(/\s+/);
}
export async function startREPL(state) {
    const { rl, commands } = state;
    rl.prompt();
    rl.on("line", async (input) => {
        const cleanedInput = cleanInput(input);
        if (cleanedInput.length === 0) {
            rl.prompt();
            return;
        }
        const command = cleanedInput[0];
        const args = cleanedInput.slice(1);
        if (!(command in commands)) {
            console.log("Unknown command");
            rl.prompt();
            return;
        }
        try {
            await commands[command].callback(state, ...args);
            rl.prompt();
        }
        catch (error) {
            console.error(error);
            rl.prompt();
        }
    });
}
