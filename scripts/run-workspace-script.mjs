import { spawnSync } from "node:child_process";

const [scriptName, ...args] = process.argv.slice(2);

if (!scriptName) {
  throw new Error("Expected a workspace script name.");
}

const filterIndex = args.indexOf("--filter");
const filter = filterIndex >= 0 ? args[filterIndex + 1] : undefined;
const commandArgs = filter ? ["--filter", filter, scriptName] : ["-r", scriptName];

const result = spawnSync("pnpm", commandArgs, {
  stdio: "inherit"
});

process.exit(result.status ?? 1);
