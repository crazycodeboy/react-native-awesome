import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const html = read('../tools/rn-check.html');
const code = html.match(/<script id="rules">([\s\S]+?)<\/script>/)[1];
const { inspectManifest, markdown, examples, picks } = vm.runInNewContext(
  code + '\n;({inspectManifest, markdown, examples, picks})', {}, { timeout: 1000 },
);
const generate = deps => inspectManifest(JSON.stringify({ dependencies: deps }));
const has = (result, source) => result.rows.some(x => x.source === source);

test('GitHubPopular provides a source review task, not an inferred storage dependency', () => {
  const result = generate(examples.popular.dependencies);
  assert.equal(result.rows.length, 8);
  assert.ok(has(result, 'RN < 0.60'));
  assert.ok(has(result, 'react-native-tab-navigator'));
  assert.ok(!has(result, '@react-native-async-storage/async-storage'));
});

test('Expo example identifies runtime and gesture checks', () => {
  const result = generate(examples.expo.dependencies);
  assert.equal(result.rows.length, 4);
  for (const name of ['expo','expo-updates','react-native-swipeout']) assert.ok(has(result,name));
});

test('version boundaries use exact React Native declarations only', () => {
  for (const [v, legacy, architecture] of [
    ['0.59.10', true, true], ['0.60.0', false, true], ['0.81.5', false, true],
    ['0.82.0', false, false], ['0.90.0', false, false], ['^0.32.0', false, false],
    ['workspace:*', false, false], ['0.82.0-rc.1', false, false],
  ]) {
    const result = generate({'react-native':v});
    assert.equal(has(result, 'RN < 0.60'), legacy, v);
    assert.equal(has(result, 'RN < 0.82'), architecture, v);
  }
});

test('BOM, peer, development, optional and direct declarations', () => {
  const result = inspectManifest('\uFEFF'+JSON.stringify({
    peerDependencies:{'react-native':'*',teaset:'*'},
    devDependencies:{'react-native':'0.70.0','react-navigation':'3'},
    optionalDependencies:{'react-native':'0.72.0','react-native-code-push':'1'},
    dependencies:{'react-native':'0.83.0',teaset:'1'},
  }));
  assert.equal(result.versions[0], 'RN 0.83.0');
  assert.equal(result.rows.filter(x=>x.source==='teaset').length,1);
  assert.ok(has(result,'react-navigation') && has(result,'react-native-code-push'));
});

test('invalid projects and oversized inputs do not produce a checklist', () => {
  for (const value of ['{','{}','null','[]','{"dependencies":[]}','{"dependencies":null}',
    '{"dependencies":{"react-native":true}}','{"dependencies":{"react-native":" "}}',
    '{"dependencies":{"react":"19.0.0"}}', ' '.repeat(524289)]) {
    assert.throws(() => inspectManifest(value));
  }
});

test('the report does not echo custom paths, scripts, registry URLs or private package names', () => {
  const result = inspectManifest('{"name":"PRIVATE","scripts":{"prepare":"PRIVATE"},"dependencies":{"react-native":"file:PRIVATE","expo":"https://PRIVATE","__proto__":"PRIVATE","PRIVATE":"*"}}');
  const report = markdown(result,new Set([0]));
  assert.ok(!report.includes('PRIVATE'));
  assert.ok(report.includes('- [x]') && report.includes('- [ ]'));
  assert.ok(!report.includes('0.82.0'));
  assert.match(report,/版本待确认/);
});

test('every named rule can be exercised independently and has one HTTPS reference', () => {
  assert.equal(new Set(picks.map(rule=>rule[0])).size, picks.length);
  for (const [name, title, detail, link] of picks) {
    const result = generate({'react-native':'0.82.0',[name]:'1.0.0'});
    assert.equal(result.rows.filter(x=>x.source===name).length, 1);
    assert.ok(title && detail);
    assert.equal(new URL(link).protocol, 'https:');
  }
});

test('the offline page has no remote scripts, frames or uploads', () => {
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(html, /<(script|link|img|iframe)[^>]+\b(src|href)=|\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage)\b|\.innerHTML\s*=/i);
});

test('relative documentation links, anchors and the sample data are usable', () => {
  const docs = ['../README.md','../CONTRIBUTING.md','../tools/README.md','../docs/github-popular.md'];
  for (const doc of docs) {
    const source = read(doc);
    for (const [, href] of source.matchAll(/\]\(([^)]+)\)/g)) {
      if (href.startsWith('https://')) continue;
      const target = new URL(href, new URL(doc, import.meta.url));
      assert.equal(target.protocol,'file:',href);
      assert.ok(existsSync(target),href);
      if (target.hash) {
        const ids = Array.from(readFileSync(target,'utf8').matchAll(/^#{1,6} (.+)$/gm), m =>
          m[1].toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/ /g,'-'));
        assert.ok(ids.includes(decodeURIComponent(target.hash.slice(1))),href);
      }
    }
  }
  const sample = JSON.parse(read('../docs/github-popular.md').match(/```json\s*([\s\S]+?)```/)[1]);
  const items = JSON.parse(sample.favorite_popular).map(key => JSON.parse(sample[key]).id);
  assert.deepEqual(items,[42,7]);
});
