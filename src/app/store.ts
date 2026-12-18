import { combineReducers, configureStore } from '@reduxjs/toolkit';
import player from '../features/player/playerSlice';
import recent from '../features/player/recentSlice';
import liked from '../features/liked/likedSlice';
import search from '../features/search/searchSlice';
import { deezerApi } from '../services/deezerApi';
import type { Track } from '../types/music';

const STORAGE_KEY = 'sp_redux_v1';

interface Persisted {
  liked?: Track[];
  recent?: Track[];
}

export function loadState(): Persisted | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Persisted) : undefined;
  } catch {
    return undefined;
  }
}

export function saveState(likedList: Track[], recentList: Track[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ liked: likedList, recent: recentList }));
  } catch (error) {
    console.warn('Impossibile salvare lo stato locale.', error);
  }
}

const rootReducer = combineReducers({
  player,
  recent,
  liked,
  search,
  [deezerApi.reducerPath]: deezerApi.reducer,
});

export function makeStore(preloaded?: Persisted) {
  const s = configureStore({
    reducer: rootReducer,
    preloadedState: preloaded as never,
    middleware: (gDM) => gDM().concat(deezerApi.middleware),
  });

  s.subscribe(() => {
    const st = s.getState();
    saveState(st.liked, st.recent);
  });

  return s;
}

export const store = makeStore(loadState());
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
