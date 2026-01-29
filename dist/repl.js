export function cleanInput(input) {
    const trimmedLower = input.trim().toLowerCase();
    if (trimmedLower === "") {
        return [];
    }
    return trimmedLower.split(/\s+/);
}
export function startREPL(state) {
    const { rl, commands } = state;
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
                    commands[command].callback(state);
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
