const cheerio = require('cheerio');

(async () => {
  const indexResponse = await fetch('https://www.witchcult.cc/arcs');
  const indexHtml = await indexResponse.text();
  const $ = cheerio.load(indexHtml);
  const heading = $('h1').filter((_, element) => $(element).text().includes('Re:Zero web novel chapter index')).length;
  const links = $('a[href]').map((_, element) => $(element).attr('href')).get().filter(path => /^\/arc\/arc-\d+\/.+/.test(path));
  const arcNumbers = [...new Set(links.map(path => path.match(/^\/arc\/arc-(\d+)\//)?.[1]).filter(Boolean))];
  const chapterResponse = await fetch('https://www.witchcult.cc/arc/arc-1/chapter-1');
  const chapterHtml = await chapterResponse.text();
  const chapterPage = cheerio.load(chapterHtml);
  console.log(JSON.stringify({ indexStatus: indexResponse.status, chapterHeadingFound: Boolean(heading), arcNumbers, arcLinks: links.length, uniquePaths: new Set(links).size, chapterStatus: chapterResponse.status, articleCount: chapterPage('article').length, articleParagraphs: chapterPage('article p').length, mainParagraphs: chapterPage('main p').length, images: chapterPage('article img').length }));
})().catch(error => { console.error(error.message); process.exitCode = 1; });
