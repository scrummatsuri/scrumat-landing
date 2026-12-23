import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const DIST_DIR = path.resolve("dist");
const errors = [];

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error("ERROR: dist/ directory not found. Run `pnpm build` first.");
  process.exit(1);
}

const files = walk(DIST_DIR);

// 1. Ensure no source maps are emitted in production output
const mapFiles = files.filter((f) => f.endsWith(".map"));
if (mapFiles.length > 0) {
  errors.push(`Source map files found in dist/: ${mapFiles.join(", ")}`);
}

// 2. Verify _headers exists and extract CSP
const headersPath = path.join(DIST_DIR, "_headers");
if (!fs.existsSync(headersPath)) {
  errors.push("dist/_headers is missing.");
} else {
  const headersContent = fs.readFileSync(headersPath, "utf8");
  const requiredHeaders = [
    "X-Content-Type-Options:",
    "X-Frame-Options:",
    "Referrer-Policy:",
    "Permissions-Policy:",
    "Strict-Transport-Security:",
    "Content-Security-Policy:",
  ];
  for (const h of requiredHeaders) {
    if (!headersContent.includes(h)) {
      errors.push(`Missing required header in dist/_headers: ${h}`);
    }
  }

  const cspLine = headersContent
    .split(/\r?\n/)
    .find((line) => line.trim().startsWith("Content-Security-Policy:"));

  if (cspLine) {
    // 3. Verify every inline <script> hash in dist/**/*.html is permitted by CSP
    const htmlFiles = files.filter((f) => f.endsWith(".html"));
    for (const htmlFile of htmlFiles) {
      const html = fs.readFileSync(htmlFile, "utf8");
      const rel = path.relative(DIST_DIR, htmlFile);

      if (/href=["']mailto:/i.test(html)) {
        errors.push(`Unobfuscated mailto: link found in dist/${rel}`);
      }

      for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
        const attrs = match[1] || "";
        const body = match[2] || "";
        if (/\bsrc=/i.test(attrs) && body.trim() === "") continue;
        const hash =
          "sha256-" + crypto.createHash("sha256").update(body, "utf8").digest("base64");
        if (!cspLine.includes(`'${hash}'`) && !cspLine.includes("'unsafe-inline'")) {
          errors.push(
            `Inline <script> in dist/${rel} is not allowed by CSP in public/_headers (expected '${hash}').`
          );
        }
      }
    }
  }
}

// 4. Verify robots.txt does not reference legacy template domain
const robotsPath = path.join(DIST_DIR, "robots.txt");
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, "utf8");
  if (robots.includes("astroship.web3templates.com") || /Sitemap:\s*http:\/\//i.test(robots)) {
    errors.push("dist/robots.txt still references an insecure or template Sitemap URL.");
  }
}

if (errors.length > 0) {
  console.error("Build security verification FAILED:");
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(`Build security verification PASSED (${files.length} files checked).`);
