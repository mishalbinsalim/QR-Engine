
export interface ShortLink {
  id: string;
  class: string;
  subject: string;
  chapter: number;
  originalUrl: string;
  shortCode: string;
}

export interface LinkResult {
  shortUrl: string;
  originalUrl: string;
}
