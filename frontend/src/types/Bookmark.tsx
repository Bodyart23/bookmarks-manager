export type Bookmark = {
  id: number;
  title: string;
  url: string;
  description: string;
  tags: string[];
  views: number;
  time: string;
  date: string;
  timestamp: number;
  pinned: boolean;
  archived: boolean;
};
