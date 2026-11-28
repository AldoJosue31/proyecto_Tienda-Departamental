import { commands, run } from "./pipeline";

const [argument, ...rest] = process.argv.slice(2);
const command = commands.find((value) => value === argument);

if (!command || rest.length) {
  console.error("cli - . / [invalid_argument] Usa validate, transform, generate o check con un solo argumento.");
  process.exitCode = 2;
} else {
  process.exitCode = run(process.cwd(), command, { out: console.log, error: console.error });
}
