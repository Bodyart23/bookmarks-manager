import { Bookmark } from "./Bookmark";

export type BookmarksPaginationResp = {
    page: number,
    limit: number,
    total: number,
    totalPages: number,
    data: Bookmark[],
}