import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { checkImage, checkReadme, marker, site } from './check-journal.mjs';
import { createHash } from 'node:crypto';

const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8').then(s => s.replaceAll('\r\n','\n'));
test('the checked-in profile names both sizes of each print and the framed footer', () => {
  const images = checkReadme(readme);
  assert.equal(images.size, 5);
  assert.ok(images.get('ledger-compact.svg').url.startsWith(site + '/github/'));
  assert.ok(readme.includes('Shadorux'));
  assert.ok(readme.includes('Chaos Ledger'));
});
test('incomplete profiles, foreign images, unsafe links and extra markup are rejected', () => {
  for (const bad of [readme.slice(0, readme.indexOf('</details>')), readme.replace(marker,''),
    readme.replace('/ledger.','/fake.'), readme.replace('/shadow-compact.','/shadow.'),
    readme.replace('href="https://','href="http://'), readme.replace('<br>','<video>'),
    readme.replace('<li>','<li><script>doSomething()</script>')]) {
    assert.throws(() => checkReadme(bad));
  }
});
test('the cache key must match the exact SVG', () => {
  const svg = '<svg width="240"></svg>';
  const hash = createHash('sha256').update(svg).digest('hex').slice(0,20);
  checkImage(svg,hash);
  assert.throws(() => checkImage(svg + ' ',hash));
  assert.throws(() => checkImage('<html></html>',hash));
});
test('rejects a partial sync even when all five prints are available', () => {
  for (const bad of [readme.replace(/<p align="center">.*?<\/p>/, ''),
    readme.replace(/<p align="center">.*?Shadorux.*?<\/p>/,''),
    readme.replace(/<details>/, ''), readme.replaceAll(/<\/?picture>/g,''),
    readme.replace(/<li>.*?<\/li>/, ''), readme.replace(/Text version \(\d+ projects?\)/, 'Text version (0 projects)'),
    readme.replace(/href="[^"]+">Latest note/, 'href="https://shadownine.dev/">Latest note'),
    readme.replace(/(https:\/\/github\.com\/ShadowNineX\/[\w.-]+">)[^<]+/g,'$1'),
    readme.replace(/(<li><a href="[^"]+">)[^<]+/,'$1wrong'),
    readme.replace(/(<p align="center"><a href="[^"]+">)[^<]+/,'$1wrong'),
    readme.replace(/github\.com\/ShadowNineX\/[\w.-]+/, 'github.com/ShadowNineX/other-repo')]) {
    assert.throws(() => checkReadme(bad));
  }
});
