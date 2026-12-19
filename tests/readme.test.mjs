import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { anchors } from './doc-anchors.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const text = name => fs.readFileSync(path.join(root,name), 'utf8');
const pages = ['README.md', 'README.en.md', 'CONTRIBUTING.md', 'tools/README.md',
  'examples/trail-motion/README.md', 'examples/android-launch/README.md',
  'docs/github-popular.md', 'docs/collection.md', 'docs/field-guide.md', 'examples/first-list/README.md',
  'examples/component-gallery/README.md', 'docs/topic-stars.md', '.github/pull_request_template.md'];
const homepage = text('README.md');
const collection = text('docs/collection.md');
const stripComments = s => s.replace(/<!--[\s\S]*?-->/g, '').replace(/```[\s\S]*?```/g, '');
const references = s => [...stripComments(s).matchAll(/(?:\]\(|(?:href|src|srcset)=")([^)"\s]+)/g)].map(m=>m[1]);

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

test('each gallery scene has two distinct, equally sized previews in both languages', () => {
  const gallery = 'examples/component-gallery/';
  const scenes = [['pine','bay'], ['flat','grouped'], ['all','filtered'], ['bars','line']];
  const guide = text(gallery+'README.md');
  for (const pair of scenes) {
    const paths = pair.map(name => gallery + name + '.png');
    const [before, after] = paths.map(name => fs.readFileSync(path.join(root, name)));
    for (const png of [before, after]) {
      assert.equal(png.subarray(0,8).toString('hex'), '89504e470d0a1a0a');
      assert.ok(png.readUInt32BE(16) >= 304 && png.readUInt32BE(20) > 0);
    }
    assert.ok(before.subarray(16,24).equals(after.subarray(16,24)), pair.join(' / '));
    assert.ok(!before.equals(after));
    for (const page of ['README.md','README.en.md']) {
      const sections = text(page).split(/^### /m);
      const scene = sections.find(section => section.includes(paths[0]));
      assert.ok(scene?.includes(paths[1]), page+' '+pair[1]);
      for (const source of paths) {
        const img = [...scene.matchAll(/<img\s+src="([^"]+)"[^>]+>/g)].find(m => m[1] === source);
        assert.match(img?.[0] ?? '', /alt="[^"]*\S[^"]*"/, source);
        assert.ok(references(guide).includes(path.basename(source)), source);
      }
      assert.ok(references(scene).includes(gallery+'Scenes.js'));
      assert.ok(references(scene).some(ref => ref.split('#')[0] === gallery+'README.md'));
    }
  }
});

test('component previews stay visible and the two languages pair each GIF with its source', () => {
  const directory = 'docs/art/motion/';
  const sources = {
    'launch.gif': 'android-launch/README.md',
    'timing.gif': 'trail-motion/Motion.js',
    'drag.gif': 'trail-motion/Motion.js',
    'swipe.gif': 'trail-motion/Actions.js',
    'alert.gif': 'trail-motion/Actions.js',
    'modal.gif': 'trail-motion/Actions.js',
  };
  const demos = fs.readdirSync(path.join(root, directory)).filter(name => name.endsWith('.gif')).sort();
  assert.ok(demos.length >= 13);
  for (const file of demos) {
    const gif = fs.readFileSync(path.join(root, directory, file));
    assert.equal(gif.toString('ascii', 0, 6), 'GIF89a', file);
    assert.ok(gif.readUInt16LE(6) >= 304, file);
    assert.ok(gif.includes('NETSCAPE2.0'), file);
    // Each frame in the exported recordings has its own graphic control extension.
    assert.ok(gif.toString('latin1').split('\x21\xf9\x04').length > 2, file);
  }
  for (const page of ['README.md', 'README.en.md']) {
    const components = stripComments(text(page)).split(/^## (?:组件|Components)\r?\n/m)[1].split(/^## /m)[0];
    const found = [];
    for (const section of components.split(/^### /m).slice(1)) {
      const label = page+' '+section.split(/\r?\n/)[0];
      const previews = [...section.matchAll(/<img\b[^>]*src="docs\/art\/motion\/([^"]+\.gif)"[^>]*>/g)];
      assert.ok(previews.length || section.includes('src="examples/component-gallery/'), label);
      for (const [image, file] of previews) {
        assert.match(image, /alt="[^"]*\S[^"]*"/, label);
        const source = sources[file] ?? 'trail-motion/Explore.js';
        assert.ok(references(section).some(ref => ref.split('#')[0] === 'examples/'+source), label);
        found.push(file);
      }
    }
    assert.deepEqual(found.sort(), demos, page);
  }
});

test('the slider step in the guides matches the running example', () => {
  const source = text('examples/component-gallery/Scenes.js');
  const step = source.match(/<Slider\b[^>]*?\b(step=\{\d+\})/)?.[1];
  assert.ok(step);
  for (const page of ['README.md','README.en.md']) {
    assert.ok(text(page).includes('`'+step+'`'), page);
  }
});

test('intro badges link to the ranking method, contents and language pages', () => {
  for (const page of ['README.md','README.en.md']) {
    const intro = stripComments(text(page)).split(/^## /m)[0];
    const zh = page === 'README.md';
    for (const [key,url] of [
      zh ? ['topic-stars-2026-12', 'docs/topic-stars.md'] : ['topic-stars-2026-12.en', 'docs/topic-stars.md#english'],
      ['awesome', zh ? '#资源目录' : '#start-here'],
      ['chinese', 'README.md'],
      ['english', 'README.en.md'],
    ]) {
      assert.ok(intro.includes('<a href="'+url+'"><img src="docs/art/badges/'+key+'.svg"'),page+' '+key);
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
  const firstScreen = homepage.split(/^## /m)[0];
  assert.ok(firstScreen.includes('[历年资料 '+indexed.length+' 条](docs/collection.md)'));
  assert.ok(references(firstScreen).includes('docs/field-guide.md'));
  const english = text('README.en.md');
  assert.ok(english.includes(indexed.length+' resources in Chinese](docs/collection.md)'));
  assert.ok(collection.includes(sections.length+' 个主题整理了 '+indexed.length+' 条资料'));
});

test('both introductions link to the advertised number of categories and exercises', () => {
  const tasks = text('docs/field-guide.md').match(/^## .+$/gm) || [];
  assert.ok(tasks.length > 0);
  for (const [file, heading, exercises] of [
    ['README.md', '组件', '#实战练习'],
    ['README.en.md', 'Components', 'docs/field-guide.md'],
  ]) {
    const [intro, ...sections] = stripComments(text(file)).split(/^## /m);
    const components = sections.find(s => s.split(/\r?\n/)[0] === heading);
    const categories = components?.match(/^### .+$/gm) || [];
    assert.ok(categories.length > 0, file);
    const links = new Map([...intro.matchAll(/<a href="([^"]+)"[^>]*>(.*?)<\/a>/g)]
      .map(([,href,label]) => [href, label.replace(/<[^>]+>/g, '').trim()]));
    assert.equal(parseInt(links.get('#'+heading.toLowerCase()), 10), categories.length, file);
    assert.equal(parseInt(links.get(exercises), 10), tasks.length, file);
  }
});

test('resource lists and exercises are visible without opening disclosure panels', () => {
  for (const name of ['README.md', 'README.en.md']) {
    assert.doesNotMatch(stripComments(text(name)), /<(?:details|summary)\b/i, name);
  }
  const links = new Set(references(homepage));
  for (const ref of references(collection)) {
    if (ref.startsWith('https://')) assert.ok(links.has(ref), ref);
    if (ref.startsWith('../resource/')) assert.ok(links.has(ref.slice(3)), ref);
  }
  for (const [, heading] of text('docs/field-guide.md').matchAll(/^## (.+)$/gm)) {
    const slug = anchors('## '+heading)[0];
    assert.ok(links.has('docs/field-guide.md#'+slug), heading);
  }
});

test('the contents lead to distinct, populated resource categories', () => {
  const body = stripComments(homepage);
  const [top,...sections] = body.split(/^## /m);
  const navigation = references(top);
  for (const name of ['组件','框架','库','工具','开源 App','资源网站','教程','视频','新闻与讨论','跨端开发','资源下载']) {
    const section = sections.find(s => s.split(/\r?\n/)[0] === name);
    assert.ok(section, name);
    assert.ok(navigation.includes('#'+anchors('## '+name)[0]), name);
    assert.match(section, /^- .+\]\(/m, name);
  }
});

test('common tasks lead straight to visible instructions and the runnable example', () => {
  const visible = homepage.replace(/<details[\s\S]*?<\/details>/gi, '');
  const first = references(visible.split(/^## /m)[0]);
  for (const section of ['组件选型','新建应用','升级旧项目','底部导航','长列表','侧滑删除','照片与相机','本地存储']) {
    assert.ok(first.includes('#'+section), section);
    assert.ok(anchors(visible).includes(section), section);
  }
  const navigation = visible.split('### 底部导航')[1].split('### 长列表')[0];
  assert.match(navigation, /docs\.expo\.dev\/router\/advanced\/tabs\//);
  assert.match(navigation, /reactnavigation\.org\/docs\/bottom-tab-navigator\//);
  for (const guide of [visible, text('README.en.md')]) {
    const refs = references(guide);
    for (const file of ['App.js','before.png','after.png']) {
      assert.ok(refs.includes('examples/first-list/'+file), file);
    }
    assert.ok(refs.some(ref => ref.split('#')[0] === 'examples/first-list/README.md'));
    const preview = refs.indexOf('tools/README.md');
    assert.ok(preview >= 0 && preview < refs.findIndex(url=>url.endsWith('/rn-check.html')));
  }
});

test('bookmarked sections still have a unique destination', () => {
  const current = anchors(homepage);
  const legacy = [
    '目录','资源网站','reactjs','react-native','教程','reactjs-1','react-native-1','文档手册',
    '布局相关','开发调试','发布部署','es6es7','项目实践教程','系列教程','开源app','组件',
    'ui','navigation','viewpager','listviewscrollview','text-rich-content','弹框','material-design',
    'tablayout','框架','库','工具','视频','新闻讨论','一次学习随处可写','资源下载','旧教程里的关键词',
  ];
  for (const slug of legacy) assert.equal(current.filter(name=>name===slug).length, 1, slug);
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
