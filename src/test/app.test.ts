import { beforeEach, describe, expect, it, vi } from 'vitest';
import likedReducer, {
  clearLiked,
  selectTotalDuration,
  toggleLike,
} from '../features/liked/likedSlice';
import playerReducer, {
  nextTrack,
  playFromQueue,
  prevTrack,
  setVolume,
  togglePlay,
  toggleRepeat,
} from '../features/player/playerSlice';
import recentReducer from '../features/player/recentSlice';
import searchReducer, { clearSearch, searchSongs } from '../features/search/searchSlice';
import { loadState, makeStore } from '../app/store';
import type { Track } from '../types/music';

const t1: Track = {
  id: 1,
  title: 'Song One',
  duration: 180,
  preview: 'https://example.com/1.mp3',
  artist: { id: 10, name: 'Artist A' },
  album: { id: 100, title: 'Album A', cover_medium: 'https://example.com/a.jpg' },
};

const t2: Track = {
  id: 2,
  title: 'Song Two',
  duration: 210,
  preview: 'https://example.com/2.mp3',
  artist: { id: 20, name: 'Artist B' },
  album: { id: 200, title: 'Album B', cover_medium: 'https://example.com/b.jpg' },
};

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('likedSlice', () => {
  it('aggiunge un brano ai preferiti', () => {
    const res = likedReducer([], toggleLike(t1));
    expect(res).toHaveLength(1);
    expect(res[0].id).toBe(1);
  });

  it('rimuove un brano se già presente', () => {
    const res = likedReducer([t1], toggleLike(t1));
    expect(res).toHaveLength(0);
  });

  it('svuota i preferiti', () => {
    expect(likedReducer([t1, t2], clearLiked())).toHaveLength(0);
  });

  it('calcola la durata totale', () => {
    expect(selectTotalDuration({ liked: [t1, t2] })).toBe(390);
  });
});

describe('playerSlice & recentSlice', () => {
  it('playFromQueue aggiorna sia player che recent', () => {
    const st = makeStore();
    st.dispatch(playFromQueue({ queue: [t1, t2], index: 0 }));
    expect(st.getState().player.idx).toBe(0);
    expect(st.getState().player.playing).toBe(true);
    expect(st.getState().recent[0].id).toBe(1);
  });

  it('nextTrack e prevTrack rispettano repeat', () => {
    let p = playerReducer(undefined, playFromQueue({ queue: [t1, t2], index: 1 }));
    p = playerReducer(p, toggleRepeat());
    p = playerReducer(p, nextTrack());
    expect(p.idx).toBe(0);
    p = playerReducer(p, prevTrack());
    expect(p.idx).toBe(1);
  });

  it('togglePlay alterna play/pausa', () => {
    let p = playerReducer(undefined, playFromQueue({ queue: [t1], index: 0 }));
    p = playerReducer(p, togglePlay());
    expect(p.playing).toBe(false);
  });

  it('setVolume resta nel range 0..1', () => {
    const p = playerReducer(undefined, setVolume(2));
    expect(p.volume).toBe(1);
  });

  it('recentSlice evita duplicati in testa', () => {
    let r = recentReducer([], playFromQueue({ queue: [t1, t2], index: 0 }));
    r = recentReducer(r, playFromQueue({ queue: [t1, t2], index: 1 }));
    r = recentReducer(r, playFromQueue({ queue: [t1, t2], index: 0 }));
    expect(r.map((x) => x.id)).toEqual([1, 2]);
  });
});

describe('persistenza localStorage', () => {
  it('salva e ricarica liked e recent', () => {
    const st = makeStore();
    st.dispatch(toggleLike(t1));
    st.dispatch(playFromQueue({ queue: [t2], index: 0 }));
    const loaded = loadState();
    expect(loaded?.liked?.[0].id).toBe(1);
    expect(loaded?.recent?.[0].id).toBe(2);
  });
});

describe('searchSongs thunk', () => {
  it('resetta i risultati quando cambia una ricerca vuota', () => {
    const state = searchReducer(
      { items: [t1], status: 'succeeded', error: null },
      clearSearch()
    );
    expect(state.items).toHaveLength(0);
    expect(state.status).toBe('idle');
  });

  it('chiama fetch e popola i risultati', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({ data: [t1] }),
    } as Response);

    const st = makeStore();
    await st.dispatch(searchSongs('song'));
    expect(st.getState().search.items).toHaveLength(1);
    expect(st.getState().search.items[0].title).toBe('Song One');
  });
});
