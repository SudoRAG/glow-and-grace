const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { existsSync, readFileSync, readdirSync } = require('node:fs');
const { extname, join, resolve } = require('node:path');

const root = resolve(__dirname, '..');
const version = readFileSync(join(root, 'VERSION'), 'utf8').trim();
const metadata = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const home = readFileSync(join(root, 'index.html'), 'utf8');
const changelog = readFileSync(join(root, 'CHANGELOG.md'), 'utf8');
assert.equal(metadata.version, version, 'package.json and VERSION differ');
assert(home.includes(`<meta name="application-version" content="${version}">`), 'HTML version differs');
assert(changelog.includes(`## ${version} (`), 'Changelog version is missing');

const scripts = [];
const pages = [];
function collect(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'images') continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) collect(path);
    else if (entry.isFile() && ['.js', '.cjs'].includes(extname(path))) scripts.push(path);
    else if (entry.isFile() && extname(path) === '.html') pages.push(path);
  }
}
collect(root);
for (const path of scripts) {
  const check = spawnSync(process.execPath, ['--check', path], { encoding: 'utf8' });
  assert.equal(check.status, 0, `JavaScript syntax failed: ${path}\n${check.stderr}`);
}
const extensions = new Set(['.html', '.css', '.js', '.svg']);
for (const path of pages) {
  const html = readFileSync(path, 'utf8');
  for (const match of html.matchAll(/(?:href|src)=["']([^"']+)["']/g)) {
    const reference = match[1].split(/[?#]/)[0];
    if (!reference || /^(?:[a-z]+:|\/\/)/i.test(reference)) continue;
    if (!extensions.has(extname(reference))) continue;
    assert(existsSync(resolve(root, reference)), `Missing local link in ${path}: ${reference}`);
  }
}
console.log(`Source check passed: ${scripts.length} JavaScript files, ${pages.length} HTML pages, version ${version}.`);
