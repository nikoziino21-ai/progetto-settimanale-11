import { Link, useParams } from 'react-router-dom';
import { Alert, Button, ListGroup, Spinner } from 'react-bootstrap';
import { useAlbumByIdQuery } from '../services/deezerApi';
import { useAppDispatch } from '../app/hooks';
import { playFromQueue } from '../features/player/playerSlice';
import { fmtTime } from '../utils/format';

export default function Album() {
  const { id = '' } = useParams();
  const dispatch = useAppDispatch();
  const { data: album, isLoading, error } = useAlbumByIdQuery(id, { skip: !id });

  if (isLoading) return <Spinner animation="border" variant="success" />;
  if (error || !album) return <Alert variant="secondary">Album non trovato.</Alert>;

  const tracks = album.tracks?.data ?? [];

  return (
    <div>
      <div className="d-flex align-items-center gap-3 mb-4">
        {album.cover_medium && (
          <img
            src={album.cover_medium}
            alt={album.title}
            style={{ width: 120, height: 120, borderRadius: 8, objectFit: 'cover' }}
          />
        )}
        <div>
          <h2 className="m-0">{album.title}</h2>
          <div className="small" style={{ color: 'var(--txt-muted)' }}>
            <Link to={`/artista/${album.artist.id}`} className="text-reset">
              {album.artist.name}
            </Link>
            {album.release_date ? ` · ${album.release_date}` : ''}
          </div>
        </div>
      </div>

      <ListGroup variant="flush">
        {tracks.map((t, i) => (
          <ListGroup.Item
            key={t.id}
            className="d-flex align-items-center justify-content-between"
            style={{ background: 'transparent', color: 'var(--txt)', borderColor: 'var(--border-col)' }}
          >
            <div>
              <span className="me-2" style={{ color: 'var(--txt-muted)' }}>{i + 1}.</span>
              {t.title}
            </div>
            <div className="d-flex align-items-center gap-3">
              <span className="small" style={{ color: 'var(--txt-muted)' }}>{fmtTime(t.duration)}</span>
              <Button
                size="sm"
                variant="success"
                onClick={() => dispatch(playFromQueue({ queue: tracks, index: i }))}
              >
                ▶
              </Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}
