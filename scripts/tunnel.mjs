#!/usr/bin/env node
import { spawn } from "child_process";

const cf = spawn(
  "npx",
  ["cloudflared", "tunnel", "--url", "http://localhost:8080"],
  { shell: true, stdio: ["ignore", "pipe", "pipe"] }
);

let printed = false;

function checkForUrl(data) {
  const text = data.toString();
  if (!printed) {
    const match = text.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
    if (match) {
      printed = true;
      console.log("\n================================================");
      console.log("  LIVE URL (copy the line below):");
      console.log("");
      console.log("  " + match[0]);
      console.log("");
      console.log("  Share this link - anyone can open it");
      console.log("================================================\n");
    }
  }
}

cf.stdout.on("data", checkForUrl);
cf.stderr.on("data", checkForUrl);

cf.on("exit", (code) => process.exit(code ?? 0));
process.on("SIGINT", () => cf.kill("SIGINT"));
process.on("SIGTERM", () => cf.kill("SIGTERM"));
