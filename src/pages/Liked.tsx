import { Alert, Button, Col, Row } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { clearLiked, selectTotalDuration } from '../features/liked/likedSlice';
import { playFromQueue } from '../features/player/playerSlice';
import { fmtTime } from '../utils/format';
import TrackCard from '../components/TrackCard';

export default function Liked() {
  const dispatch = useAppDispatch();
  const liked = useAppSelector((s) => s.liked);
  const totalSec = useAppSelector(selectTotalDuration);

  return (
    <div>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div>
          <h3 className="m-0">Preferiti</h3>
          <div className="small" style={{ color: 'var(--txt-muted)' }}>
            {liked.length} brani · Durata totale {fmtTime(totalSec)}
          </div>
        </div>
        <div className="d-flex gap-2">
          <Button
            size="sm"
            variant="success"
            disabled={!liked.length}
            onClick={() => dispatch(playFromQueue({ queue: liked, index: 0 }))}
          >
            Riproduci tutti
          </Button>
          <Button
            size="sm"
            variant="outline-danger"
            disabled={!liked.length}
            onClick={() => dispatch(clearLiked())}
          >
            Svuota
          </Button>
        </div>
      </div>

      {!liked.length ? (
        <Alert variant="secondary">Non hai ancora aggiunto brani ai preferiti.</Alert>
      ) : (
        <Row xs={2} md={3} xl={5} className="g-3">
          {liked.map((t, i) => (
            <Col key={t.id}>
              <TrackCard track={t} queue={liked} index={i} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}
