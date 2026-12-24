// Copies the shared header and footer (partials/*.html) into every page in the
// site root, so they are edited in one place. Run after changing a partial:
//   npm run pages
// In each page the shared block sits between two markers, for example:
//   <!-- include:header --> ... <!-- /include:header -->
// Everything between the markers is replaced; the pages stay plain HTML.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const partial = (name) => readFileSync(`partials/${name}.html`, "utf8").trimEnd();
const block = /<!-- include:([\w-]+) -->[\s\S]*?<!-- \/include:\1 -->/g;

for (const file of readdirSync(".").filter((f) => f.endsWith(".html"))) {
  const before = readFileSync(file, "utf8");
  const after = before.replace(block, (_, name) =>
    `<!-- include:${name} -->\n${partial(name)}\n<!-- /include:${name} -->`);
  if (after !== before) {
    writeFileSync(file, after);
    console.log("updated", file);
  }
}
