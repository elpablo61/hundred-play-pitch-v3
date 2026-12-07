import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Tidekeeper's Light
At 3:12 a.m. the tide slides one lost thing onto Mara's shore — a child's shoe, a wedding ring, a letter never sent — and the lamp only stays lit while every lost thing finds its owner before dawn.
In the first thirty seconds you lift the offering from the wet sand, turn it over in the lamplight, and match its scratches and salt-stains against the logbook of everyone who ever washed up here.
Every night the tide brings a different object from a different wreck, the logbook's names shuffle with the moon, and one wrong match dims the light further, so no two dawns are ever kept the same way.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
