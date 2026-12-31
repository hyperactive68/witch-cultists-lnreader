"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fetch_1 = require("@libs/fetch");
const cheerio_1 = require("cheerio");
const novelStatus_1 = require("@libs/novelStatus");
const baseUrl = 'https://www.witchcult.cc';
const chapterHrefPattern = /^\/arc\/(?:arc-\d+|ex|blu-ray)\/[^/?#]+\/?$/;
const extraNovels = [
    { path: '/arc/ex', category: 'ex', name: 'Re:Zero EX & IF Stories' },
    { path: '/arc/blu-ray', category: 'blu-ray', name: 'Re:Zero Blu-ray Extras' },
];
const mainNovelName = 'Re:Zero − Starting Life in Another World (Web Novel)';
const cover = 'https://gospel.witchcult.cc/books/rezero-fan-translation-omnibus/Images/cover.webp';
const normalized = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, '');
const supportsSearch = (value) => {
    const term = normalized(value);
    return term.includes('rezero') || term.includes('exif') || term.includes('bluray');
};
const isAllowedChapterPath = (value) => {
    try {
        const parsed = new URL(value, baseUrl);
        return parsed.origin === baseUrl && chapterHrefPattern.test(parsed.pathname);
    }
    catch {
        return false;
    }
};
const extraNovelItems = extraNovels.map(novel => ({ name: novel.name, path: novel.path, cover }));
const mainNovelItem = { name: mainNovelName, path: '/arcs', cover };
class WitchCultistsPlugin {
    constructor() {
        this.id = 'witchCultists';
        this.name = 'Witch Cultists';
        this.icon = 'siteNotAvailable.png';
        this.site = `${baseUrl}/`;
        this.version = '1.1.0';
    }
    async getHtml(path) {
        const response = await (0, fetch_1.fetchApi)(new URL(path, baseUrl).toString());
        if (!response.ok) {
            throw new Error(`Witch Cultists request failed (${response.status}). Check the connection or open the source website in a browser.`);
        }
        const html = await response.text();
        if (!html || /<title>Just a moment/i.test(html)) {
            throw new Error('Witch Cultists returned an empty page or an access challenge. Try again later.');
        }
        return html;
    }
    readMainSeries(html) {
        const $ = (0, cheerio_1.load)(html);
        const heading = $('h1').filter((_, element) => $(element).text().includes('Re:Zero web novel chapter index')).first();
        if (!heading.length)
            throw new Error('Witch Cultists chapter index was not found; the site layout may have changed.');
        return [mainNovelItem, ...extraNovelItems];
    }
    async popularNovels(pageNo) {
        if (pageNo > 1)
            return [];
        return this.readMainSeries(await this.getHtml('/arcs'));
    }
    async searchNovels(searchTerm, pageNo) {
        if (pageNo > 1 || !supportsSearch(searchTerm))
            return [];
        return this.readMainSeries(await this.getHtml('/arcs'));
    }
    async parseNovel(novelPath) {
        if (novelPath === '/arcs')
            return this.parseMainNovel(novelPath);
        const extra = extraNovels.find(novel => novel.path === novelPath);
        if (!extra)
            throw new Error('Unknown Witch Cultists series path.');
        return this.parseExtraNovel(extra);
    }
    async parseExtraNovel(extra) {
        const $ = (0, cheerio_1.load)(await this.getHtml(extra.path));
        const chapters = [];
        $('a[href]').each((_, anchor) => {
            const href = $(anchor).attr('href') || '';
            if (!isAllowedChapterPath(href))
                return;
            const path = new URL(href, baseUrl).pathname;
            if (!path.startsWith(`${extra.path}/`))
                return;
            const name = $(anchor).text().replace(/\s+\d+\s*min\s*$/i, '').trim();
            if (!name || /^start reading/i.test(name))
                return;
            if (chapters.some(chapter => chapter.path === path))
                return;
            chapters.push({ name, path, chapterNumber: chapters.length, releaseTime: '' });
        });
        if (!chapters.length)
            throw new Error(`No chapters were found on the Witch Cultists ${extra.category} index.`);
        return {
            path: extra.path,
            name: extra.name,
            author: 'Tappei Nagatsuki',
            artist: 'Shinichirou Otsuka',
            cover,
            status: novelStatus_1.NovelStatus.Ongoing,
            summary: 'Verified Witch Cultists extras listed in their own index. Chapter listings and reading text are fetched from the source site; chapter text is not stored by this plugin.',
            chapters,
        };
    }
    async parseMainNovel(novelPath) {
        const $ = (0, cheerio_1.load)(await this.getHtml('/arcs'));
        const heading = $('h1').filter((_, element) => $(element).text().includes('Re:Zero web novel chapter index')).first();
        if (!heading.length)
            throw new Error('Witch Cultists chapter index was not found; no chapter list was returned.');
        const chapters = [];
        let index = 0;
        $('main h2').each((_, arcHeading) => {
            var _a;
            const arcTitle = $(arcHeading).text().trim();
            if (!/^Arc\s+\d+$/i.test(arcTitle))
                return;
            const currentArc = Number(((_a = arcTitle.match(/\d+/)) === null || _a === void 0 ? void 0 : _a[0]) || 0);
            $(arcHeading).nextAll('ul').first().find('a[href]').each((__, anchor) => {
                var _a, _b;
                const href = $(anchor).attr('href') || '';
                if (!chapterHrefPattern.test(href))
                    return;
                const path = new URL(href, baseUrl).pathname;
                const label = $(anchor).text().replace(/\s+\d+\s*min\s*$/i, '').trim();
                const match = label.match(/^(Prologue|Chapter\s+[^–—-]+|Interlude(?:\s+[^–—-]+)?|Epilogue(?:\s+[^–—-]+)?|Side story(?:\s+[^–—-]+)?|Extra(?:\s+[^–—-]+)?)(?:\s*[–—-]\s*(.*))?$/i);
                const kind = ((_a = match === null || match === void 0 ? void 0 : match[1]) === null || _a === void 0 ? void 0 : _a.trim()) || 'Special';
                const title = (_b = match === null || match === void 0 ? void 0 : match[2]) === null || _b === void 0 ? void 0 : _b.trim();
                const name = `Arc ${currentArc} – ${kind}${title ? ` – ${title}` : ''}`;
                chapters.push({ name, path, chapterNumber: index, releaseTime: '' });
                index += 1;
            });
        });
        if (!chapters.length)
            throw new Error('No chapters were found on the Witch Cultists index; refusing to return an empty series.');
        return {
            path: novelPath,
            name: mainNovelName,
            author: 'Tappei Nagatsuki',
            artist: 'Shinichirou Otsuka',
            cover,
            status: novelStatus_1.NovelStatus.Ongoing,
            summary: 'The complete English fan-translated Re:Zero web novel chapter index, presented in the reading order published by Witch Cultists. Chapter listings and reading text are fetched from the source site; chapter text is not stored by this plugin.',
            chapters,
        };
    }
    async parseChapter(chapterPath) {
        var _a;
        if (!isAllowedChapterPath(chapterPath))
            throw new Error('Invalid Witch Cultists chapter path.');
        const $ = (0, cheerio_1.load)(await this.getHtml(chapterPath));
        const candidates = ['article .chapter-content', 'article .chapter-body', 'main article', 'article'];
        let content = null;
        for (const selector of candidates) {
            const candidate = $(selector).first();
            if (candidate.length && candidate.find('p').length > 0) {
                content = candidate;
                break;
            }
        }
        if (!content)
            throw new Error('Chapter text was not found; the Witch Cultists page layout may have changed.');
        content.find('script, style, nav, form, button, .chapter-nav, .translation-switcher, .comments, .share, .breadcrumb').remove();
        content.find('h1, h2').filter((_, element) => /Arc\s+\d+.*Chapter|Chapter\s+\d+/i.test($(element).text())).remove();
        content.find('img').each((_, image) => {
            const source = $(image).attr('src') || $(image).attr('data-src');
            if (source)
                $(image).attr('src', new URL(source, baseUrl).toString());
        });
        const result = (_a = content.html()) === null || _a === void 0 ? void 0 : _a.trim();
        if (!result || content.text().trim().length < 100)
            throw new Error('The chapter body is unexpectedly empty; refusing to treat this as a valid chapter.');
        return result;
    }
}
exports.default = new WitchCultistsPlugin();
