
import { randomBytes } from "node:crypto";
import { appendFile, readFile } from "node:fs/promises";

const file = ".env.local";
const existing = await readFile(file, "utf8").catch(error => {
  if (error.code !== "ENOENT") throw error;
  return "";
});
if (/^\s*(?:export\s+)?SITE_ADMIN_/m.test(existing)) {
  console.log("O painel já tem configuração no arquivo .env.local.");
} else {
  await appendFile(file, [
    "",
    "SITE_ADMIN_ENABLED=1",
    "SITE_ADMIN_ORIGIN=http://127.0.0.1:3000",
    "SITE_ADMIN_PASSWORD=" + randomBytes(24).toString("base64url"),
    "SITE_ADMIN_SECRET=" + randomBytes(32).toString("hex"),
    "",
  ].join("\n"), { mode: 0o600 });
  console.log("Painel configurado. Leia SITE_ADMIN_PASSWORD no arquivo .env.local para entrar.");
}
