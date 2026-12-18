export interface ArtistRef {
  id: number;
  name: string;
  picture_medium?: string;
}

export interface AlbumRef {
  id: number;
  title: string;
  cover_medium?: string;
}

export interface Track {
  id: number;
  title: string;
  duration: number;
  preview: string;
  rank?: number;
  artist: ArtistRef;
  album: AlbumRef;
}

export interface ArtistDetail {
  id: number;
  name: string;
  picture_xl?: string;
  picture_medium?: string;
  nb_fan?: number;
}

export interface AlbumDetail {
  id: number;
  title: string;
  cover_xl?: string;
  cover_medium?: string;
  release_date?: string;
  artist: ArtistRef;
  tracks?: { data: Track[] };
}
