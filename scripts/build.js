import { rm, mkdir, cp, readFile, writeFile } from 'node:fs/promises';

const out = 'dist';
await rm(out, { recursive: true, force: true });
await mkdir(out);
await cp('src', out, { recursive: true });

// GITHUB_SHA is injected by GitHub Actions; locally it falls back to "local".
const buildInfo = `${(process.env.GITHUB_SHA ?? 'local').slice(0, 7)} @ ${new Date().toISOString()}`;
const html = await readFile('public/index.html', 'utf8');
await writeFile(`${out}/index.html`, html.replace('__BUILD_INFO__', buildInfo));

console.log(`Built ${out}/ (${buildInfo})`);
