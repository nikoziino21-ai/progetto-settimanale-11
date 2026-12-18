import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { searchTracks } from '../../services/deezer';
import type { Track } from '../../types/music';

export const searchSongs = createAsyncThunk(
  'search/songs',
  async (q: string, { signal }) => searchTracks(q, signal)
);

interface SearchState {
  items: Track[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const init: SearchState = { items: [], status: 'idle', error: null };

const slice = createSlice({
  name: 'search',
  initialState: init,
  reducers: {
    clearSearch(s) {
      s.items = [];
      s.status = 'idle';
      s.error = null;
    },
  },
  extraReducers: (b) => {
    b.addCase(searchSongs.pending, (s) => {
      s.status = 'loading';
      s.error = null;
    })
      .addCase(searchSongs.fulfilled, (s, a) => {
        s.status = 'succeeded';
        s.items = a.payload;
      })
      .addCase(searchSongs.rejected, (s, a) => {
        if (a.meta.aborted) return;
        s.status = 'failed';
        s.error = a.error.message ?? 'Errore caricamento';
      });
  },
});

export const { clearSearch } = slice.actions;
export default slice.reducer;
