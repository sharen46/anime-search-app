export interface AnimeItem {
  mal_id: number;
  title: string;
  images?: { jpg?: { image_url?: string; large_image_url?: string } };
  score?: number;
  episodes?: number;
  type?: string;
}

export interface AnimeDetail extends AnimeItem {
  synopsis?: string;
  year?: number;
  rank?: number;
  rating?: string;
  status?: string;
  trailer?: { url?: string };
  genres?: { name: string }[];
}
