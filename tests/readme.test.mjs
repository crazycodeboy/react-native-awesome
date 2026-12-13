import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const text = name => fs.readFileSync(path.join(root,name), 'utf8');
const pages = ['README.md', 'README.en.md', 'CONTRIBUTING.md', 'tools/README.md',
  'docs/github-popular.md', 'docs/collection.md', 'docs/field-guide.md', '.github/pull_request_template.md'];
const homepage = text('README.md');
const collection = text('docs/collection.md');
const stripComments = s => s.replace(/<!--[\s\S]*?-->/g, '').replace(/```[\s\S]*?```/g, '');
const references = s => [...stripComments(s).matchAll(/(?:\]\(|(?:href|src|srcset)=")([^)"\s]+)/g)].map(m=>m[1]);
const anchors = s => Array.from(s.matchAll(/^#{1,6} (.+)$/gm), m =>
  m[1].toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/ /g,'-'));

test('navigation images have a text alternative and a destination', () => {
  for (const page of ['README.md','README.en.md']) {
    const body = stripComments(text(page));
    const buttons = [...body.matchAll(/<a\s+href="([^"]+)"[^>]*>(?:<picture>.*?)?<img\b([^>]+)>/gi)];
    assert.ok(buttons.length >= 3, page);
    for (const [, link, attrs] of buttons) {
      assert.ok(link.trim(), page);
      assert.match(attrs, /\balt="[^"]*\S[^"]*"/, page+' '+link);
    }
  }
});

test('each badge leads to the intended language or contents page', () => {
  for (const page of ['README.md','README.en.md']) {
    const body = stripComments(text(page)).replace(/<details[\s\S]*?<\/details>/gi,'');
    for (const [key,url] of [['awesome',page==='README.md'?'#资源目录':'#start-here'],['chinese','README.md'],['english','README.en.md']]) {
      assert.ok(body.includes('<a href="'+url+'"><img src="docs/art/badges/'+key+'.svg"'),page+' '+key);
    }
  }
});

test('all published sections and downloads remain reachable from the homepage', () => {
  const urls = references(homepage);
  for (const page of ['docs/collection.md','docs/field-guide.md','docs/github-popular.md','tools/README.md','CONTRIBUTING.md']) {
    assert.ok(urls.includes(page),page);
  }
  for (const file of fs.readdirSync(path.join(root,'resource/download'))) {
    assert.ok(urls.map(decodeURIComponent).includes('resource/download/'+file),file);
  }
  assert.match(homepage,/releases\/download\/[^/]+\/rn-check\.html/);
  const indexed = collection.match(/^- .+$/gm) || [];
  const sections = collection.split(/^## .+$/gm).slice(1);
  assert.ok(sections.length > 0);
  for (const body of sections) assert.match(body, /^- .+$/m);
  const tasks = text('docs/field-guide.md').match(/^## .+$/gm) || [];
  assert.ok(tasks.length > 0);
  const firstScreen = homepage.split(/^## /m)[0];
  assert.ok(firstScreen.includes('href="docs/collection.md"><strong>'+indexed.length+' 条资源'));
  assert.ok(firstScreen.includes('href="docs/field-guide.md"><strong>'+tasks.length+' 个练习'));
  assert.ok(firstScreen.includes('href="#源码挑战"'));
  const english = text('README.en.md');
  assert.ok(english.includes(indexed.length+' resources](docs/collection.md)'));
  assert.ok(english.includes(tasks.length+' exercises](docs/field-guide.md)'));
  assert.ok(collection.includes(sections.length+' 个主题整理了 '+indexed.length+' 条资料'));
});

test('internal links, headings and illustrations resolve on a case-sensitive checkout', () => {
  for(const page of pages) {
    for(const ref of references(text(page))) {
      if(ref.startsWith('https://')) continue;
      const [relative,anchor] = ref.split('#');
      const dest = relative ? path.resolve(root,path.dirname(page),decodeURIComponent(relative)) : path.join(root,page);
      assert.ok(dest.startsWith(root),page+' '+ref);
      assert.ok(fs.existsSync(dest),page+' '+ref);
      if(anchor) assert.ok(anchors(fs.readFileSync(dest,'utf8')).includes(decodeURIComponent(anchor)),page+' '+ref);
    }
  }
});

test('external references use HTTPS without credentials or tracking parameters', () => {
  for (const page of pages) {
    for (const link of references(text(page))) {
      if (!/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(link)) continue;
      const url = new URL(link);
      assert.equal(url.protocol, 'https:', page);
      assert.equal(url.username + url.password, '', page);
      for (const key of url.searchParams.keys()) {
        assert.doesNotMatch(key, /^(utm_.*|aff|affiliate|coupon|pass_ticket|key)$/i, page);
      }
    }
  }
});
