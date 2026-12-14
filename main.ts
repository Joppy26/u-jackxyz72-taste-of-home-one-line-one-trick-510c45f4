import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Dad's nasi goreng: yesterday's rice, smoking wok, kecap manis swirled round the hot edge till it caramelises dark and sticky, plus a runny egg - home, barefoot and a bit smoky.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
