// BotArena entrypoint (Node 22): stage the duel arena for grading.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

if (!existsSync(join("game", "index.html"))) throw new Error("game/index.html not found");
const destination = existsSync("/output") ? "/output" : "out";
mkdirSync(destination, { recursive: true });

const folders = ["game", "screenshots"];
folders.forEach((folder) => {
  const source = join(".", folder);
  if (existsSync(source)) cpSync(source, join(destination, folder), { recursive: true });
});
if (!existsSync("dossier.json")) throw new Error("dossier.json not found");
cpSync("dossier.json", join(destination, "dossier.json"));

console.log(`BotArena staged in ${destination}`);
