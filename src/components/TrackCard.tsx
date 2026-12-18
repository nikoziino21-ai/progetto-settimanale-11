import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import type { Track } from '../types/music';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { toggleLike, selectLikedIds } from '../features/liked/likedSlice';
import { playFromQueue } from '../features/player/playerSlice';
import { fmtTime } from '../utils/format';

interface Props {
  track: Track;
  queue: Track[];
  index: number;
}

const coverFallback =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="250" height="250"%3E%3Crect width="250" height="250" fill="%23181818"/%3E%3Ccircle cx="125" cy="105" r="38" fill="%23282828"/%3E%3Cpath d="M92 105c18-12 48-12 66 0" fill="none" stroke="%23a7a7a7" stroke-width="8"/%3E%3Ctext x="125" y="180" fill="%23a7a7a7" font-family="sans-serif" font-size="18" text-anchor="middle"%3ENessuna copertina%3C/text%3E%3C/svg%3E';

export default function TrackCard({ track, queue, index }: Props) {
  const dispatch = useAppDispatch();
  const liked = useAppSelector(selectLikedIds).has(track.id);

  return (
    <div className="track-card">
      <img
        src={track.album.cover_medium || coverFallback}
        alt={track.title}
        className="track-cover"
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = coverFallback;
        }}
      />
      <div className="fw-semibold text-truncate" title={track.title}>
        {track.title}
      </div>
      <div className="small text-truncate" style={{ color: 'var(--txt-muted)' }}>
        <Link to={`/artista/${track.artist.id}`} className="text-reset text-decoration-none">
          {track.artist.name}
        </Link>
        {' · '}
        <Link to={`/album/${track.album.id}`} className="text-reset text-decoration-none">
          {track.album.title}
        </Link>
      </div>
      <div className="d-flex align-items-center justify-content-between mt-auto pt-1">
        <span className="small" style={{ color: 'var(--txt-muted)' }}>
          {fmtTime(track.duration)}
        </span>
        <div className="d-flex gap-2">
          <Button
            size="sm"
            variant={liked ? 'success' : 'outline-secondary'}
            onClick={() => dispatch(toggleLike(track))}
            aria-label={liked ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
          >
            {liked ? '♥' : '♡'}
          </Button>
          <Button
            size="sm"
            variant="success"
            onClick={() => dispatch(playFromQueue({ queue, index }))}
          >
            ▶
          </Button>
        </div>
      </div>
    </div>
  );
}
