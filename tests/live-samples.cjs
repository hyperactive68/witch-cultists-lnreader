const fs = require('node:fs');
const cheerio = require('cheerio');
const fetchApi = async url => fetch(url);
const pluginModule = { exports: {} };
const customRequire = name => {
  if (name === '@libs/fetch') return { fetchApi };
  if (name === '@/types/plugin') return {};
  if (name === '@libs/novelStatus') return { NovelStatus: { Ongoing: 'ongoing' } };
  if (name === 'cheerio') return cheerio;
  throw new Error(`Unexpected dependency ${name}`);
};
const source = fs.readFileSync('dist/plugins/english/witchCultists.js', 'utf8');
new Function('require', 'pluginModule', `const module = pluginModule; const exports = module.exports; ${source}`)(customRequire, pluginModule);
const plugin = pluginModule.exports.default;

(async () => {
  const novel = await plugin.parseNovel('/arcs');
  const samples = [
    '/arc/arc-1/prologue', '/arc/arc-1/chapter-1', '/arc/arc-1/chapter-22', '/arc/arc-1/interlude',
    '/arc/arc-2/chapter-1', '/arc/arc-2/chapter-25', '/arc/arc-2/interlude-a-secret-talk-under-the-moonlight',
    '/arc/arc-5/chapter-1', '/arc/arc-5/chapter-42', '/arc/arc-10/chapter-1', '/arc/arc-10/chapter-25', '/arc/arc-10/chapter-50',
  ];
  const results = [];
  for (const path of samples) {
    if (!novel.chapters.some(item => item.path === path)) {
      results.push({ path, inIndex: false });
      continue;
    }
    const html = await plugin.parseChapter(path);
    results.push({ path, inIndex: true, markupLength: html.length, hasNavigation: /<nav\b/i.test(html), hasImage: /<img\b/i.test(html) });
  }
  console.log(JSON.stringify({ samples: results, arcCount: Object.keys(Object.groupBy(novel.chapters, item => item.path.match(/^\/arc\/arc-(\d+)/)?.[1])).length }));
})().catch(error => { console.error(error.message); process.exitCode = 1; });
