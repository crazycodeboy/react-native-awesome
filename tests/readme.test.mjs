import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const text = name => fs.readFileSync(path.join(root,name), 'utf8');
const pages = ['README.md', 'README.en.md', 'CONTRIBUTING.md', 'tools/README.md',
  'docs/github-popular.md', 'docs/collection.md', 'docs/field-guide.md'];
const homepage = text('README.md');
const collection = text('docs/collection.md');
const stripComments = s => s.replace(/<!--[\s\S]*?-->/g, '').replace(/```[\s\S]*?```/g, '');
const references = s => [...stripComments(s).matchAll(/(?:\]\(|(?:href|src|srcset)=")([^)"\s]+)/g)].map(m=>m[1]);
const anchors = s => Array.from(s.matchAll(/^#{1,6} (.+)$/gm), m =>
  m[1].toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/ /g,'-'));

test('the author courses remain visible on the Chinese homepage, with working routes to original material', () => {
  const visible = stripComments(homepage).replace(/<details[\s\S]*?<\/details>/gi,'');
  const courses = visible.match(/^## 作者课程\r?\n([\s\S]*?)(?=^## )/m)?.[1] || '';
  for (const entry of ['https://www.imooc.com/learn/808','https://coding.imooc.com/class/304.html']) {
    assert.ok(references(courses).includes(entry), 'Missing original course on homepage: '+entry);
    assert.ok(references(text('README.en.md')).includes(entry));
    assert.ok(references(collection).includes(entry));
  }
  assert.ok(visible.indexOf('## 作者课程') < visible.indexOf('## 资源目录'));
  assert.match(courses, /CrazyCodeBoy/);
  for (const url of ['https://www.imooc.com/t/4951150','https://www.imooc.com/t/4951150/courses',
    'https://coding.imooc.com/class/chapter/304.html','https://www.imooc.com/note/808?sort=last&page=1']) {
    assert.ok(references(courses).includes(url),url);
  }
  for (const url of ['https://github.com/crazycodeboy/RNStudyNotes','https://github.com/crazycodeboy/GitHubPopular',
    'https://github.com/crazycodeboy/react-native-easy-toast','https://github.com/crazycodeboy/react-native-splash-screen',
    'https://github.com/crazycodeboy']) assert.ok(references(visible).includes(url),url);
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
  assert.ok(indexed.length >= 117, 'Review removed records against the original collection before revising this baseline');
  for (const name of ['网站与文档','项目实践与教程','React 与布局','开发调试与发布','ES6 与 ES7','系列教程',
    '开源 App','组件','框架与库','工具','视频与讨论','跨端开发','资源下载']) {
    assert.ok(collection.includes('## '+name),name);
  }
  const tasks = text('docs/field-guide.md').match(/^## .+$/gm) || [];
  assert.ok(tasks.length >= 10);
  const firstScreen = homepage.split('## 作者课程')[0];
  assert.ok(firstScreen.includes('href="docs/collection.md"><strong>'+indexed.length+' 条资源'));
  assert.ok(firstScreen.includes('href="docs/field-guide.md"><strong>'+tasks.length+' 个实战任务'));
  assert.ok(firstScreen.includes('href="#源码挑战"'));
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

test('course platform links are reviewed by URL, not approved by hostname alone', () => {
  const allowed = new Set(['https://www.imooc.com/t/4951150','https://www.imooc.com/t/4951150/courses','https://www.imooc.com/learn/808',
    'https://www.imooc.com/note/808?sort=last&page=1','https://coding.imooc.com/class/304.html',
    'https://coding.imooc.com/class/chapter/304.html', ...[281446,283337,283047,279228,273065,271652,
      269529,267857,268381].map(id=>'https://www.imooc.com/article/'+id)]);
  for (const page of pages) for (const ref of references(text(page))) {
    if(!ref.startsWith('https://')) continue;
    const url = new URL(ref);
    if (/(^|\.)imooc\.com$/.test(url.hostname)) assert.ok(allowed.has(url.href), 'Verify author and destination: '+ref);
    assert.doesNotMatch(url.hostname,/(^|\.)(bit\.ly|t\.cn|tinyurl\.com|udemy\.com)$/);
    assert.doesNotMatch(url.search, /(?:^|[?&])(utm_[^=]*|aff|affiliate|coupon|pass_ticket|key)=/i);
  }
});
