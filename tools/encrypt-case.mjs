// Encrypts private/<name>.html into pages/<name>.enc.json, which is the only
// version of the case study that gets published.
//
// Usage: node tools/encrypt-case.mjs pay-ready
//
// The password comes from CASE_PASSWORD in .env. Images referenced relative to
// the private folder (src="./screen.png") are embedded so they're encrypted too.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { webcrypto as crypto } from 'node:crypto';

const ITERATIONS = 600000;
const MIME = {
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp4': 'video/mp4',
};

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const privateDir = join(root, 'private');
const name = process.argv[2];

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!/^[a-z0-9-]+$/.test(name || '')) fail('Usage: node tools/encrypt-case.mjs <case-study-name>');

try {
  process.loadEnvFile(join(root, '.env'));
} catch {
  // No .env file: fall through to the check below.
}
const password = process.env.CASE_PASSWORD?.trim();
if (!password || password.length < 12) fail('Set CASE_PASSWORD in .env (at least 12 characters).');

const html = readFileSync(join(privateDir, `${name}.html`), 'utf8')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/\b(src|poster)="(\.\/[^"]+)"/g, (_, attr, ref) => {
    const file = resolve(privateDir, ref);
    const mime = MIME[extname(file).toLowerCase()];
    if (!file.startsWith(privateDir + sep) || !mime) fail(`Can't embed ${ref}`);
    if (!existsSync(file)) fail(`Image not found: private/${ref.slice(2)}`);
    return `${attr}="data:${mime};base64,${readFileSync(file).toString('base64')}"`;
  });

const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITERATIONS },
  material, { name: 'AES-GCM', length: 256 }, false, ['encrypt'],
);
const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(html));

const b64 = bytes => Buffer.from(bytes).toString('base64');
const out = join(root, 'pages', `${name}.enc.json`);
writeFileSync(out, JSON.stringify({ iterations: ITERATIONS, salt: b64(salt), iv: b64(iv), data: b64(data) }) + '\n');
console.log(`Encrypted private/${name}.html -> pages/${name}.enc.json`);
