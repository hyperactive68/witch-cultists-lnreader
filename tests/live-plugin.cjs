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
  const found = await plugin.popularNovels(1);
  const novel = await plugin.parseNovel(found[0].path);
  const perArc = {};
  for (const item of novel.chapters) {
    const arc = item.path.match(/^\/arc\/arc-(\d+)\//)?.[1] || 'unknown';
    perArc[arc] = (perArc[arc] || 0) + 1;
  }
  const samplePath = novel.chapters[1].path;
  const body = await plugin.parseChapter(samplePath);
  const extras = [];
  let extraChapterResponses = 0;
  for (const item of found.slice(1)) {
    const extraNovel = await plugin.parseNovel(item.path);
    for (const extraChapter of extraNovel.chapters) {
      const markup = await plugin.parseChapter(extraChapter.path);
      if (markup.length > 100 && /<p\b/i.test(markup)) extraChapterResponses += 1;
    }
    extras.push({ name: item.name, chapterCount: extraNovel.chapters.length, uniquePaths: new Set(extraNovel.chapters.map(chapter => chapter.path)).size });
  }
  console.log(JSON.stringify({ books: found.length, chapterCount: novel.chapters.length, perArc, extras, extraChapterResponses, first: novel.chapters[0]?.path, middle: novel.chapters[Math.floor(novel.chapters.length / 2)]?.path, last: novel.chapters.at(-1)?.path, samplePath, sampleMarkupLength: body.length, hasNavigation: /<nav\b/i.test(body), distinctPaths: new Set(novel.chapters.map(item => item.path)).size }));
})().catch(error => { console.error(error.message); process.exitCode = 1; });
