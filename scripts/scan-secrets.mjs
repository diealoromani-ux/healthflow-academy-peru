import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const skipDirs = new Set([".git", "node_modules", ".next", "out", "dist", "coverage"]);

const rules = [
  { name: "private-key-block", pattern: /-----BEGIN (?:RSA |OPENSSH |EC |DSA |PGP )?PRIVATE KEY-----/ },
  { name: "aws-access-key-id", pattern: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "github-token", pattern: /\bghp_[A-Za-z0-9]{20,}\b/ },
  { name: "slack-token", pattern: /\bxox[baprs]-[A-Za-z0-9-]{10,}/ },
  { name: "google-api-key", pattern: /\bAIza[0-9A-Za-z\-_]{20,}\b/ },
  { name: "openai-style-key", pattern: /\bsk-[A-Za-z0-9]{20,}\b/ },
  { name: "database-url-with-credentials", pattern: /\b(?:postgres|postgresql|mysql|mongodb(?:\+srv)?):\/\/[^\s'"]+:[^\s'"]+@/i },
  { name: "assigned-secret", pattern: /\b(?:api[_-]?key|secret|password|token)\b\s*[:=]\s*['"][^'"]{8,}['"]/i },
];

async function walk(dir, files) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (skipDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full, files);
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
}

const files = [];
await walk(root, files);

const findings = [];
for (const file of files) {
  const relative = path.relative(root, file);
  if (relative === ".env" || (relative.startsWith(".env.") && relative !== ".env.example")) {
    findings.push({ file: relative, rule: "env-file" });
    continue;
  }
  const info = await stat(file);
  if (info.size > 1_000_000) continue;
  let text;
  try {
    text = await readFile(file, "utf8");
  } catch {
    continue;
  }
  if (text.includes("\u0000")) continue;
  for (const rule of rules) {
    if (rule.pattern.test(text)) {
      findings.push({ file: relative, rule: rule.name });
    }
  }
}

if (findings.length > 0) {
  console.error(JSON.stringify({ ok: false, findings }, null, 2));
  process.exit(1);
}

console.log(JSON.stringify({ ok: true, filesScanned: files.length }));
