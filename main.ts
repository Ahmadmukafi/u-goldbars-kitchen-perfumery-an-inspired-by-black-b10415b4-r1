import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Midnight Espresso: bitter coffee held against vanilla, macerated dark and cool.
const entry = `Midnight Espresso, inspired by Black Opium's public notes (30 g batch): perfumer's alcohol 24.0 g; black coffee absolute 1.8 g; vanilla absolute 1.5 g; jasmine absolute 0.7 g; orange blossom absolute 0.5 g; pear accord 0.6 g; pink pepper oil 0.3 g; patchouli oil 0.4 g; cedarwood oil 0.2 g. Method: dissolve patchouli and cedar in the alcohol, stir in coffee and vanilla until fully dark, then add jasmine, orange blossom and pear; finish with pink pepper last so its sparkle survives. Rest sealed, dark and cool for 4 weeks, shaking gently every few days; cure 1 more week, then filter through a coffee filter into a glass atomiser. The coffee stays bitter and unsweetened against the vanilla, so it reads deep and gourmand, never like a cafe drink. Safety: patch-test on the inner elbow for 24 hours, avoid broken skin and sunlight on sprayed skin, keep away from flames; homemade, not a proprietary formula.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
