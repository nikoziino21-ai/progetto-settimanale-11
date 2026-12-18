import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { deezerFetch } from './deezer';
import type { AlbumDetail, ArtistDetail, Track } from '../types/music';

export const deezerApi = createApi({
  reducerPath: 'deezerApi',
  baseQuery: fakeBaseQuery(),
  endpoints: (b) => ({
    artistById: b.query<ArtistDetail, string>({
      queryFn: async (id) => {
        try {
          return { data: await deezerFetch<ArtistDetail>(`artist/${id}`) };
        } catch (e) {
          return { error: { status: 500, data: String(e) } };
        }
      },
    }),
    artistTracks: b.query<Track[], string>({
      queryFn: async (id) => {
        try {
          const res = await deezerFetch<{ data?: Track[] }>(`artist/${id}/top?limit=30`);
          return { data: res.data ?? [] };
        } catch (e) {
          return { error: { status: 500, data: String(e) } };
        }
      },
    }),
    albumById: b.query<AlbumDetail, string>({
      queryFn: async (id) => {
        try {
          return { data: await deezerFetch<AlbumDetail>(`album/${id}`) };
        } catch (e) {
          return { error: { status: 500, data: String(e) } };
        }
      },
    }),
  }),
});

export const { useArtistByIdQuery, useArtistTracksQuery, useAlbumByIdQuery } = deezerApi;
