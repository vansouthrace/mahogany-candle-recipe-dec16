import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Amounts sum to a pourable 200 g candle: 184 g wax + 16 g fragrance
// at a standard 8% load, dark woods first and lavender as the accent.
const entry = `Inspired by Mahogany Teakwood, not its proprietary formula. Makes one 200 g candle:
Soy wax 184 g; fragrance oil 16 g (8% load): rich mahogany 6 g, black teakwood 5 g, dark oak 3 g, frosted lavender 2 g. Wick: CD-16 or similar for a 75 mm jar.
1. Stick the wick centered in a heatproof 75 mm jar; warm the jar slightly.
2. Melt the wax in a double boiler to 75 C, then remove from heat.
3. Cool to 65 C, add the fragrance, and stir slowly for 2 minutes.
4. Pour at about 60 C, keep the wick centered, and leave undisturbed.
5. Cure 7 days before the first burn; trim the wick to 5 mm.
Safety: burn on a heatproof surface, never leave unattended, and stop when 10 mm of wax remains.`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  const dir = join(process.cwd(), "output");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), entry, "utf8");
}

console.log(entry);
