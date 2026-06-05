import { BookmarksContextType } from "@/types/BookmarksContextType";
import { createContext } from "react";

export const BookmarkContext = createContext<BookmarksContextType | null>(null);