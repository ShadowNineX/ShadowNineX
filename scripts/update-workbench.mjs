import { mkdir, readFile, writeFile, rename, readdir, unlink } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { checkImage, checkReadme, site } from './check-journal.mjs';

async function download(url, request) {
  const response = await request(url, {
    headers: { 'Cache-Control': 'no-cache' }, redirect: 'error', signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error('Journal returned HTTP ' + response.status);
  return response;
}

async function snapshot(request) {
  const next = await (await download(site + '/github/README.md', request)).text();
  const images = checkReadme(next);
  const prints = await Promise.all([...images.values()].map(async ({ url, version }) => {
    const response = await download(url, request);
    if (response.headers.get('content-type')?.split(';')[0] !== 'image/svg+xml') {
      throw new Error('Unexpected image type');
    }
    const svg = await response.text();
    checkImage(svg, version);
    return [url.split('/').pop(), svg];
  }));
  return { next, prints: new Map(prints) };
}

export async function publishedReadme(request = fetch) {
  return (await snapshot(request)).next;
}

export async function update(target, request = fetch, directory = new URL('./assets/journal/', target)) {
  const { next, prints } = await snapshot(request);
  const old = await readFile(target, 'utf8');
  // Keep the active versions in the same commit as the README. A fresh website
  // container can serve a missing print from this repository during a cutover.
  await mkdir(directory, { recursive: true });
  let changed = false;
  for (const [file, svg] of prints) {
    const dest = new URL(file,directory);
    const prior = await readFile(dest,'utf8').catch(error => {
      if (error.code !== 'ENOENT') throw error;
    });
    if (prior === svg) continue;
    const temp = new URL(file + '.tmp', directory);
    await writeFile(temp, svg, 'utf8');
    await rename(temp, dest);
    changed = true;
  }
  if (next !== old.replaceAll('\r\n', '\n')) {
    const temp = new URL('./README.md.tmp', target);
    await writeFile(temp, next, 'utf8');
    await rename(temp, target);
    changed = true;
  }
  for (const file of await readdir(directory)) {
    if (!/^(?:(?:shadow|ledger)(?:-compact)?|closing)\.[a-f0-9]{20}\.svg$/.test(file) || prints.has(file)) continue;
    await unlink(new URL(file, directory));
    changed = true;
  }
  return changed;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const changed = await update(new URL('../README.md', import.meta.url));
    console.log(changed ? 'Updated the profile from the website.' : 'The published profile is current.');
  } catch (error) {
    console.error('Kept the previous README.', error.message);
    process.exitCode = 1;
  }
}
