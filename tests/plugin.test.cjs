const assert = require('node:assert/strict');
const fs = require('node:fs');
const cheerio = require('cheerio');

let mainListing = '<main><h1>Re:Zero web novel chapter index</h1><h2>Arc 1</h2><ul><li><a href="/arc/arc-1/prologue">Prologue – Waste Heat</a></li><li><a href="/arc/arc-1/chapter-1">Chapter 1 – Start</a></li></ul></main>';
const extraListings = {
  '/arc/ex': '<main><a href="/arc/ex/pride-if-supplementary-info">Side story – Pride IF Supplementary Info</a><a href="/arc/ex/rezero-ex-drowning-life-in-another-world-from-zero">Side story – Re:Zero EX: Drowning Life in Another World from Zero</a><a href="/arc/ex/wrath-if-supplementary-info">Side story – Wrath IF Supplementary Info</a><a href="/arc/ex/pride-if-supplementary-info">duplicate</a><a href="/arc/arc-1/not-extra">Wrong category</a></main>',
  '/arc/blu-ray': '<main><a href="/arc/blu-ray/scorpion-tale-prologue">Scorpion Tale, Prologue – The Days Spent Waiting For You</a><a href="/arc/blu-ray/scorpion-tale-chapter-1">Scorpion Tale, Chapter 1 – Memories of the Red-Haired</a></main>',
};
const chapter = '<main><article><h1>Chapter – Test</h1><p>' + 'This is a fictional test paragraph. '.repeat(5) + '</p><p><em>Preserved formatting.</em></p><nav>Next</nav></article></main>';
let requested = '';
const fetchApi = async url => {
  requested = url;
  const path = new URL(url).pathname;
  const body = extraListings[path] || (path === '/arcs' ? mainListing : chapter);
  return { ok: true, status: 200, text: async () => body };
};
const source = fs.readFileSync('dist/plugins/english/witchCultists.js', 'utf8');
const pluginModule = { exports: {} };
const customRequire = name => {
  if (name === '@libs/fetch') return { fetchApi };
  if (name === '@/types/plugin') return {};
  if (name === '@libs/novelStatus') return { NovelStatus: { Ongoing: 'ongoing' } };
  if (name === 'cheerio') return cheerio;
  throw new Error(`Unexpected dependency ${name}`);
};
new Function('require', 'pluginModule', `const module = pluginModule; const exports = module.exports; ${source}`)(customRequire, pluginModule);
const plugin = pluginModule.exports.default;

(async () => {
  assert.equal(plugin.id, 'witchCultists');
  const popular = await plugin.popularNovels(1);
  assert.deepEqual(popular.map(item => item.path), ['/arcs', '/arc/ex', '/arc/blu-ray']);
  for (const term of ['Rezero', 'Re: Zero', 'Re Zero', 'EX IF', 'blu-ray']) assert.ok((await plugin.searchNovels(term, 1)).length > 0);
  assert.equal((await plugin.searchNovels('unrelated', 1)).length, 0);
  assert.equal((await plugin.searchNovels('Re:Zero', 2)).length, 0);

  const mainNovel = await plugin.parseNovel('/arcs');
  assert.equal(mainNovel.chapters.length, 2);
  assert.deepEqual(mainNovel.chapters.map(item => item.path), ['/arc/arc-1/prologue', '/arc/arc-1/chapter-1']);
  assert.deepEqual(mainNovel.chapters.map(item => item.chapterNumber), [0, 1]);

  const exNovel = await plugin.parseNovel('/arc/ex');
  assert.deepEqual(exNovel.chapters.map(item => item.path), [
    '/arc/ex/pride-if-supplementary-info',
    '/arc/ex/rezero-ex-drowning-life-in-another-world-from-zero',
    '/arc/ex/wrath-if-supplementary-info',
  ]);
  assert.deepEqual(exNovel.chapters.map(item => item.chapterNumber), [0, 1, 2]);
  const bluRayNovel = await plugin.parseNovel('/arc/blu-ray');
  assert.deepEqual(bluRayNovel.chapters.map(item => item.path), [
    '/arc/blu-ray/scorpion-tale-prologue', '/arc/blu-ray/scorpion-tale-chapter-1',
  ]);
  assert.notEqual(exNovel.chapters[0].path, bluRayNovel.chapters[0].path);
  await assert.rejects(plugin.parseNovel('/side-stories'), /Unknown Witch Cultists series path/);

  const result = await plugin.parseChapter('/arc/ex/pride-if-supplementary-info');
  assert.match(result, /<em>Preserved formatting\.<\/em>/);
  assert.doesNotMatch(result, /<nav/);
  assert.match(requested, /\/arc\/ex\/pride-if-supplementary-info$/);
  for (const invalid of [
    '/library/side-content-compilation/123',
    '/arc/unrelated/story',
    'https://evil.example/arc/ex/story',
    'https://www.witchcult.cc/library/side-content-compilation/123',
    '//evil.example/arc/ex/story',
  ]) await assert.rejects(plugin.parseChapter(invalid), /Invalid Witch Cultists chapter path/);
  console.log('PASS: separate extras, search, IDs, ordering, path validation and main-series isolation');
})().catch(error => { console.error(error); process.exitCode = 1; });
