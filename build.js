// Reads ADMIN_PASSWORD from .env and writes config.js (only a salted SHA-256 hash, never the password).
// Run:  node build.js
const fs = require("fs");
const crypto = require("crypto");

let pw = process.env.ADMIN_PASSWORD;
if (!pw && fs.existsSync(".env")) {
  for (const line of fs.readFileSync(".env", "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*ADMIN_PASSWORD\s*=\s*(.*?)\s*$/);
    if (m) pw = m[1].replace(/^["']|["']$/g, "");
  }
}
if (!pw) { console.error("ADMIN_PASSWORD not found in .env"); process.exit(1); }

const salt = crypto.randomBytes(8).toString("hex");
const hash = crypto.createHash("sha256").update(salt + pw).digest("hex");
fs.writeFileSync("config.js", "window.APP_CONFIG=" + JSON.stringify({ salt, hash }) + ";\n");
console.log("config.js created");
