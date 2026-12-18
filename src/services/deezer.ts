import type { Track } from '../types/music';

const BASE = 'https://striveschool-api.herokuapp.com/api/deezer';

export async function deezerFetch<T>(path: string, signal?: AbortSignal): Promise<T> {
  const key = import.meta.env.VITE_RAPIDAPI_KEY as string | undefined;
  let res = await fetch(`${BASE}/${path}`, { signal });

  if ((res.status === 401 || res.status === 403) && key) {
    res = await fetch(`${BASE}/${path}`, {
      signal,
      headers: {
        'X-RapidAPI-Host': 'deezerdevs-deezer.p.rapidapi.com',
        'X-RapidAPI-Key': key,
      },
    });
  }

  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<T>;
}

export async function searchTracks(q: string, signal?: AbortSignal): Promise<Track[]> {
  const data = await deezerFetch<{ data?: Track[] }>(
    `search?q=${encodeURIComponent(q)}`,
    signal
  );
  return data.data ?? [];
}
