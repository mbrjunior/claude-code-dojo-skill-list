export interface Bookmark {
  id: string;
  url: string;
  title: string;
  description?: string;
  tags: string[];
  createdAt: number;
}

export type BookmarkInput = Omit<Bookmark, 'id' | 'createdAt'>;
