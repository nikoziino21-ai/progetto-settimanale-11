import { useEffect, useRef, useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  nextTrack,
  prevTrack,
  selectCurrentTrack,
  setPlaying,
  setVolume,
  togglePlay,
  toggleRepeat,
  toggleShuffle,
} from '../features/player/playerSlice';
import { fmtTime } from '../utils/format';

export default function PlayerBar() {
  const dispatch = useAppDispatch();
  const track = useAppSelector(selectCurrentTrack);
  const { playing, repeat, shuffle, volume } = useAppSelector((s) => s.player);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [cur, setCur] = useState(0);
  const [dur, setDur] = useState(0);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = volume;
  }, [volume]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a || !track?.preview) return;
    if (playing) a.play().catch(() => dispatch(setPlaying(false)));
    else a.pause();
  }, [playing, track, dispatch]);

  useEffect(() => {
    setCur(0);
  }, [track?.id]);

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const a = audioRef.current;
    if (!a || !dur) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    a.currentTime = ratio * dur;
    setCur(a.currentTime);
  };

  return (
    <footer className="player-bar">
      <audio
        ref={audioRef}
        src={track?.preview || ''}
        onTimeUpdate={(e) => setCur(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 0)}
        onEnded={() => dispatch(nextTrack())}
      />
      <div className="d-flex align-items-center gap-2" style={{ minWidth: 180, maxWidth: 260 }}>
        {track && (
          <>
            <img
              src={track.album.cover_medium}
              alt={track.title}
              style={{ width: 48, height: 48, borderRadius: 4, objectFit: 'cover' }}
            />
            <div className="text-truncate">
              <div className="fw-semibold small text-truncate">{track.title}</div>
              <div className="small text-truncate" style={{ color: 'var(--txt-muted)' }}>
                {track.artist.name}
              </div>
            </div>
          </>
        )}
        {!track && <span className="small" style={{ color: 'var(--txt-muted)' }}>Nessun brano</span>}
      </div>

      <div className="flex-grow-1 d-flex flex-column align-items-center gap-1" style={{ maxWidth: 520 }}>
        <div className="d-flex align-items-center gap-2">
          <Button
            size="sm"
            variant={shuffle ? 'success' : 'outline-secondary'}
            onClick={() => dispatch(toggleShuffle())}
            title="Casuale"
          >
            ⇄
          </Button>
          <Button size="sm" variant="outline-secondary" onClick={() => dispatch(prevTrack())}>
            ⏮
          </Button>
          <Button size="sm" variant="light" onClick={() => dispatch(togglePlay())} disabled={!track}>
            {playing ? '⏸' : '▶'}
          </Button>
          <Button size="sm" variant="outline-secondary" onClick={() => dispatch(nextTrack())}>
            ⏭
          </Button>
          <Button
            size="sm"
            variant={repeat ? 'success' : 'outline-secondary'}
            onClick={() => dispatch(toggleRepeat())}
            title="Ripeti"
          >
            ↻
          </Button>
        </div>
        <div className="d-flex align-items-center gap-2 w-100">
          <span className="small" style={{ color: 'var(--txt-muted)', minWidth: 32 }}>
            {fmtTime(cur)}
          </span>
          <div className="prog-wrap" onClick={seek} role="progressbar">
            <div className="prog-fill" style={{ width: `${dur ? (cur / dur) * 100 : 0}%` }} />
          </div>
          <span className="small" style={{ color: 'var(--txt-muted)', minWidth: 32 }}>
            {fmtTime(dur || track?.duration || 0)}
          </span>
        </div>
      </div>

      <div className="d-none d-sm-flex align-items-center gap-2" style={{ width: 130 }}>
        <span className="small">🔊</span>
        <Form.Range
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => dispatch(setVolume(Number(e.target.value)))}
        />
      </div>
    </footer>
  );
}
