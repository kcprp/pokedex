import { initState } from "./state.js";
import { startREPL } from "./repl.js";
async function main() {
    try {
        const state = await initState();
        startREPL(state);
    }
    catch (err) {
        console.error(err);
    }
}
main();
