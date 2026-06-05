import { ReactNode } from "react";
import { BookmarkActionType } from "./BookmarkActionType";

export type DropdownAction = {
  action: BookmarkActionType;
  name: string;
  icon: ReactNode;
  archived?: boolean;
  description?: string;
};