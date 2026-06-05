import { BookmarkContext } from "@/context/BookmarkContext";
import { useContext } from "react";

export function useBookmarks() {
    const context = useContext(BookmarkContext);

    if (!context) {
        throw new Error("useBookmarks must be used inside BookmarksProvider");
    }
    return context;
}