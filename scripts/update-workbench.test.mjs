import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, unlink, readdir, mkdir, rmdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { update, publishedReadme } from './update-workbench.mjs';

const original = await readFile(new URL('../README.md',import.meta.url), 'utf8');
const svg = '<svg width="240"></svg>';
const hash = createHash('sha256').update(svg).digest('hex').slice(0,20);
const body = original.replaceAll('\r\n','\n').replace(/\.[a-f0-9]{20}\.svg/g, '.' + hash + '.svg');
const good = async url => url.endsWith('README.md') ? new Response(body)
  : new Response(svg, {headers:{'content-type':'image/svg+xml; charset=utf-8'}});

test('the updater verifies all images before replacing the README, skips identical content and keeps it through an outage', async t => {
  const target = new URL('./README-test-'+process.pid+'.md',import.meta.url);
  const directory = new URL('./test-prints-'+process.pid+'/', import.meta.url);
  await mkdir(directory);
  t.after(async () => {
    for (const file of await readdir(directory)) await unlink(new URL(file,directory));
    await rmdir(directory);
  });
  const sync = request => update(target,request,directory);
  await writeFile(target, 'previous', {flag:'wx'});
  t.after(() => unlink(target));
  await assert.rejects(sync(async url => url.includes('ledger.')
    ? new Response('',{status:404}) : good(url)), /404/);
  assert.equal(await readFile(target,'utf8'),'previous');
  assert.deepEqual(await readdir(directory),[]);
  assert.equal(await sync(good),true);
  assert.equal(await readFile(target,'utf8'),body);
  assert.equal(await sync(good),false);
  await assert.rejects(sync(async () => new Response('',{status:503})), /503/);
  assert.equal(await readFile(target,'utf8'),body);
  const backup = url => readFile(new URL(url.split('/').pop(), directory));
  assert.equal((await readdir(directory)).length,5);
  assert.equal(await publishedReadme(async url => url.endsWith('README.md') ? good(url) :
    new Response(await backup(url),{headers:{'content-type':'image/svg+xml'}})),body);
  const revised = svg.replace('240','242');
  const changed = body.replaceAll(hash,createHash('sha256').update(revised).digest('hex').slice(0,20));
  assert.equal(await sync(async url => url.endsWith('README.md') ? new Response(changed) :
    new Response(revised,{headers:{'content-type':'image/svg+xml'}})),true);
  assert.equal((await readdir(directory)).length,5);
  assert.equal(await readFile(target,'utf8'),changed);
  for (const file of await readdir(directory)) assert.equal(await readFile(new URL(file,directory),'utf8'),revised);
});
test('a stale response or a HTML error page in place of a print fails the refresh', async () => {
  await assert.rejects(publishedReadme(async url => url.includes('shadow.') ?
    new Response('<svg width="1"></svg>',{headers:{'content-type':'image/svg+xml'}}) : good(url)),/match/);
  await assert.rejects(publishedReadme(async url => url.includes('closing.') ?
    new Response('<html>Missing</html>') : good(url)),/type/);
});
