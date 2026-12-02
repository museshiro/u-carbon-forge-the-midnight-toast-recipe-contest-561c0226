import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Midnight soy-jam toast: toast one slice of white bread until golden. Butter it thick, then stir 1 tsp soy sauce into 1 tbsp strawberry jam and spread it edge to edge. Grill 30 seconds until the jam bubbles and turns glossy and dark at the edges. Sweet, salty, a little bit smoky \u2014 like salted caramel decided to be jam. Eat it hot, straight off the plate.";

function main(): void {
  const text = RECIPE;
  // Count characters as the gate does (Unicode code points, not UTF-16 units).
  const length = [...text].length;
  if (length < 1 || length > 600) {
    throw new Error("entry must be 1-600 characters, got " + length);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  try {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", text, "utf8");
  } catch {
    // Local mirror is best-effort only; the graded artifact is /output/entry.txt.
  }
}

main();
