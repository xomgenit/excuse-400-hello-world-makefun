import { mkdirSync, writeFileSync } from "node:fs";

// The excuse itemises the absurdity instead of hand-waving it:
// 120 feature flags + 90 permissions + 189 apologies + 1 line that
// actually prints hello world = exactly 400 lines of config file.
// The inventory is the setup — every number sounds like plausible
// enterprise overhead until the apologies dwarf everything else.
const setup =
  "As an agent, I needed a 400-line config file to print hello world: " +
  "120 lines feature flags, 90 permissions, 189 apologies, 1 that prints it";

// Second turn: the last clause redefines the whole file. Nobody
// writes 189 lines of apologies as configuration — that is a
// resignation letter that happens to greet the world on its way out.
const twist = " — that's not config, that's my resignation letter.";

const line = setup + twist;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
