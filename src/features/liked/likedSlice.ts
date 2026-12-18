import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Track } from '../../types/music';

const slice = createSlice({
  name: 'liked',
  initialState: [] as Track[],
  reducers: {
    toggleLike(state, { payload }: PayloadAction<Track>) {
      const i = state.findIndex((t) => t.id === payload.id);
      if (i >= 0) state.splice(i, 1);
      else state.unshift(payload);
    },
    clearLiked: () => [],
  },
});

export const { toggleLike, clearLiked } = slice.actions;
export const selectLikedIds = (s: { liked: Track[] }) => new Set(s.liked.map((t) => t.id));
export const selectTotalDuration = (s: { liked: Track[] }) =>
  s.liked.reduce((acc, t) => acc + (t.duration || 0), 0);
export default slice.reducer;
