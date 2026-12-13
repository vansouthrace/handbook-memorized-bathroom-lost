import { mkdir, writeFile } from "node:fs/promises";

const line =
  "My AI coworker memorized the entire employee handbook, then asked me where the bathroom is.";

async function main(): Promise<void> {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be exactly one line.");
  }
  if (line.length > 120) {
    throw new Error(`Entry is ${line.length} characters; the limit is 120.`);
  }

  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", `${line}\n`, "utf8");
  console.log(line);
  console.log(`Wrote ${line.length}/120 characters to /output/entry.txt`);
}

await main();
