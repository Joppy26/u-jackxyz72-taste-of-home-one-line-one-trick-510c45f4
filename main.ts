import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The kecap goes on the bare hot rim, not the rice, so it scorches into a dark smoky glaze before it ever coats a grain.
const ENTRY =
  "Dad's nasi goreng: yesterday's cold rice in a smoking wok, kecap manis swirled round the hot rim till it turns dark, sticky and smoky, crowned with a runny egg, eaten barefoot by the stove.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
