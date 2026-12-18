import { createSlice } from '@reduxjs/toolkit';
import { playFromQueue } from './playerSlice';
import type { Track } from '../../types/music';

const slice = createSlice({
  name: 'recent',
  initialState: [] as Track[],
  reducers: {
    clearRecent: () => [],
  },
  extraReducers: (b) => {
    b.addCase(playFromQueue, (state, { payload }) => {
      const t = payload.queue[payload.index];
      if (!t) return;
      return [t, ...state.filter((x) => x.id !== t.id)].slice(0, 20);
    });
  },
});

export const { clearRecent } = slice.actions;
export default slice.reducer;
