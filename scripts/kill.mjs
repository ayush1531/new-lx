#!/usr/bin/env node
import { execSync } from "child_process";

const ports = [3001, 8080, 8081];

for (const port of ports) {
  try {
    const result = execSync(
      `powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort ${port} -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }"`,
      { stdio: "pipe" }
    );
  } catch {
    // port not in use — fine
  }
}

console.log("✓ All servers stopped (ports 3001, 8080, 8081).");
