import { createAction, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Track } from '../../types/music';

export const playFromQueue = createAction<{ queue: Track[]; index: number }>('player/playFromQueue');

interface PlayerState {
  queue: Track[];
  idx: number;
  playing: boolean;
  repeat: boolean;
  shuffle: boolean;
  volume: number;
}

const init: PlayerState = {
  queue: [],
  idx: -1,
  playing: false,
  repeat: false,
  shuffle: false,
  volume: 0.8,
};

const slice = createSlice({
  name: 'player',
  initialState: init,
  reducers: {
    togglePlay(s) {
      if (s.idx >= 0) s.playing = !s.playing;
    },
    setPlaying(s, a: PayloadAction<boolean>) {
      s.playing = a.payload;
    },
    nextTrack(s) {
      if (!s.queue.length) return;
      if (s.shuffle) {
        s.idx = Math.floor(Math.random() * s.queue.length);
      } else {
        s.idx = s.idx + 1 < s.queue.length ? s.idx + 1 : s.repeat ? 0 : s.idx;
      }
      s.playing = true;
    },
    prevTrack(s) {
      if (!s.queue.length) return;
      s.idx = s.idx > 0 ? s.idx - 1 : s.repeat ? s.queue.length - 1 : 0;
      s.playing = true;
    },
    toggleRepeat(s) {
      s.repeat = !s.repeat;
    },
    toggleShuffle(s) {
      s.shuffle = !s.shuffle;
    },
    setVolume(s, a: PayloadAction<number>) {
      s.volume = Math.min(1, Math.max(0, a.payload));
    },
  },
  extraReducers: (b) => {
    b.addCase(playFromQueue, (s, { payload }) => {
      s.queue = payload.queue;
      s.idx = payload.index;
      s.playing = payload.queue.length > 0;
    });
  },
});

export const {
  togglePlay,
  setPlaying,
  nextTrack,
  prevTrack,
  toggleRepeat,
  toggleShuffle,
  setVolume,
} = slice.actions;

export const selectCurrentTrack = (s: { player: PlayerState }) =>
  s.player.idx >= 0 ? s.player.queue[s.player.idx] ?? null : null;

export default slice.reducer;
