import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const nextPath = fileURLToPath(
  new URL("../node_modules/next/dist/bin/next", import.meta.url)
);

console.log("Starting Next.js development server...");

const server = spawn(process.execPath, [nextPath, "dev"], {
  stdio: "inherit",
});

let browserOpened = false;

async function openBrowser() {
  while (!browserOpened) {
    if (server.exitCode !== null || server.signalCode !== null) return;

    try {
      const response = await fetch("http://127.0.0.1:3000", {
        signal: AbortSignal.timeout(1000),
      });

      if (response.status < 500) {
        browserOpened = true;

        console.log("Opening portfolio in Chrome...");

        const chrome = spawn(
          "cmd.exe",
          ["/c", "start", "", "chrome", "http://localhost:3000"],
          { detached: true, stdio: "ignore" }
        );

        chrome.unref();
        return;
      }
    } catch {
      // Keep waiting for Next.js.
    }

    await delay(1000);
  }
}

server.on("exit", (code) => {
  process.exitCode = code ?? 0;
});

openBrowser();