// Copies the Font Awesome files the site needs from node_modules into vendor/,
// so the site works without node_modules. Run: npm run vendor
import { cpSync, mkdirSync, rmSync } from "node:fs";

const src = "node_modules/@fortawesome/fontawesome-free";
const dest = "vendor/fontawesome";

rmSync(dest, { recursive: true, force: true });
mkdirSync(`${dest}/css`, { recursive: true });
cpSync(`${src}/css/all.min.css`, `${dest}/css/all.min.css`);
cpSync(`${src}/webfonts`, `${dest}/webfonts`, { recursive: true });
cpSync(`${src}/LICENSE.txt`, `${dest}/LICENSE.txt`);
console.log("Font Awesome copied to", dest);
