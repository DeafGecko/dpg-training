#!/usr/bin/env node
// Post-export cleanup. Run automatically via "export:web" after `expo export`.
// 1. Replaces index.html with a redirect to /login so the root URL lands on login.
// 2. Adds the Deaf Pathway favicon / app icon tags to every HTML page. The icon
//    files themselves live in public/, which expo export copies into dist/.

const fs = require("fs");
const path = require("path");

const DIST = path.join(__dirname, "../dist");

const ICON_TAGS = [
  '<link rel="icon" href="/favicon.ico" sizes="48x48" />',
  '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />',
  '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />',
  '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />',
  '<link rel="manifest" href="/site.webmanifest" />',
  '<meta name="theme-color" content="#4a6b7c" />',
].join("\n  ");

const INDEX_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="refresh" content="0;url=/login" />
  <title>Deaf Pathway Training</title>
</head>
<body></body>
</html>`;

fs.writeFileSync(path.join(DIST, "index.html"), INDEX_HTML, "utf8");
console.log("clean-dist: index.html replaced with redirect to /login.");

// Expo adds its own <link rel="icon" href="/favicon.ico" />; drop it so the
// full icon set below is the only one.
const EXPO_FAVICON = /<link rel="icon" href="\/favicon\.ico"\s*\/?>/g;

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "_expo" ? [] : htmlFiles(full);
    return entry.name.endsWith(".html") ? [full] : [];
  });
}

let tagged = 0;
for (const file of htmlFiles(DIST)) {
  const html = fs.readFileSync(file, "utf8");
  if (html.includes('rel="apple-touch-icon"')) continue;
  const next = html
    .replace(EXPO_FAVICON, "")
    .replace(/<\/head>/i, `  ${ICON_TAGS}\n</head>`);
  if (next !== html) {
    fs.writeFileSync(file, next, "utf8");
    tagged++;
  }
}
console.log(`clean-dist: added favicon tags to ${tagged} HTML file(s).`);
