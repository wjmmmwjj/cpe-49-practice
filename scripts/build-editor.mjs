import {build} from "esbuild";
import {readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync} from "node:fs";
import {resolve, join} from "node:path";

const result = await build({
  entryPoints: ["src/editor.js"], bundle: true, minify: true, format: "iife",
  globalName: "CPEEditor", target: ["es2020"], outfile: "dist/editor.js",
  metafile: true, legalComments: "eof", sourcemap: false
});
const packages = new Set();
for (const input of Object.keys(result.metafile.inputs)) {
  const match = input.match(/node_modules\/((?:@[^/]+\/)?[^/]+)\//);
  if (match) packages.add(match[1]);
}
const notices = ["Bundled C++ editor: CodeMirror 6\nhttps://codemirror.net/\n"];
for (const name of [...packages].sort()) {
  const folder = resolve("node_modules", name);
  const metadata = JSON.parse(readFileSync(join(folder,"package.json"),"utf8"));
  const licenseFile = readdirSync(folder).find(file => /^(LICENSE|COPYING)(\.|$)/i.test(file));
  notices.push("\n--- "+name+" "+metadata.version+" ---\n"+(licenseFile?readFileSync(join(folder,licenseFile),"utf8"):"License: "+metadata.license));
}
mkdirSync("dist/licenses",{recursive:true});
writeFileSync("dist/licenses/CodeMirror-NOTICES.txt",notices.join("\n"),"utf8");
console.log("Bundled editor packages:",packages.size);

