declare module '@libs/fetch' {
  export function fetchApi(input: string): Promise<Response>;
}

declare module '@libs/novelStatus' {
  export const NovelStatus: { Ongoing: unknown; Completed: unknown; Hiatus: unknown; Cancelled: unknown };
}

declare module '@/types/plugin' {
  export namespace Plugin {
    interface NovelItem { name: string; path: string; cover?: string }
    interface ChapterItem { name: string; path: string; chapterNumber?: number; releaseTime?: string }
    interface SourceNovel { path: string; name: string; author?: string; artist?: string; cover?: string; status?: unknown; summary?: string; chapters?: ChapterItem[] }
    interface PopularNovelsOptions<T> { showLatestNovels: boolean; filters: T }
    interface PluginBase {
      id: string; name: string; icon: string; site: string; version: string;
      popularNovels(pageNo: number, options?: PopularNovelsOptions<unknown>): Promise<NovelItem[]>;
      searchNovels(searchTerm: string, pageNo: number): Promise<NovelItem[]>;
      parseNovel(novelPath: string): Promise<SourceNovel>;
      parseChapter(chapterPath: string): Promise<string>;
    }
  }
}
